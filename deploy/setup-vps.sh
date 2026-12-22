#!/usr/bin/env bash
# Préparation unique du VPS (Debian ou Ubuntu) pour le site StarBank en Docker.
# À lancer en root, depuis le dossier deploy/ copié sur le VPS :
#   sudo ./setup-vps.sh "<clé publique SSH de déploiement>"
# Exemple :
#   sudo ./setup-vps.sh "ssh-ed25519 AAAA... github-actions-starbank"
# Le site est servi en HTTP sur l'IP du VPS. Quand un domaine existera,
# mettre SITE_ADDRESS=<domaine> dans /opt/starbank/.env (voir le Caddyfile).
set -euo pipefail

PUBKEY="${1:?Usage : $0 \"<clé publique SSH>\"}"
WEB_IMAGE="${WEB_IMAGE:-ghcr.io/vischenzisch/starbank-web}"
STACK_DIR=/opt/starbank
HERE="$(cd "$(dirname "$0")" && pwd)"

[[ $EUID -eq 0 ]] || { echo "À lancer en root (sudo)." >&2; exit 1; }
[[ $PUBKEY == ssh-* ]] || { echo "La clé publique doit commencer par ssh-..." >&2; exit 1; }

echo "== Docker"
if ! docker compose version &>/dev/null; then
  . /etc/os-release
  [[ $ID == debian || $ID == ubuntu ]] || { echo "Installez Docker à la main sur $ID." >&2; exit 1; }
  apt-get update -q
  apt-get install -y -q ca-certificates curl
  install -m 0755 -d /etc/apt/keyrings
  curl -fsSL "https://download.docker.com/linux/$ID/gpg" -o /etc/apt/keyrings/docker.asc
  chmod a+r /etc/apt/keyrings/docker.asc
  echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc] https://download.docker.com/linux/$ID $VERSION_CODENAME stable" \
    > /etc/apt/sources.list.d/docker.list
  apt-get update -q
  apt-get install -y -q docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
fi
systemctl enable --now docker

if ss -ltnpH '( sport = :80 or sport = :443 )' | grep -v docker-proxy | grep -q .; then
  echo "Attention : un autre programme écoute déjà sur le port 80 ou 443 :"
  ss -ltnpH '( sport = :80 or sport = :443 )'
  echo "Arrêtez-le (ex. systemctl disable --now nginx apache2) avant le premier déploiement."
fi

echo "== Utilisateur deploy"
if ! id deploy &>/dev/null; then
  adduser --system --group --shell /bin/bash --home /home/deploy deploy
fi
usermod -aG docker deploy
install -m 755 "$HERE/starbank-deploy" /usr/local/bin/starbank-deploy
install -d -m 700 -o deploy -g deploy /home/deploy/.ssh
# La clé ne peut lancer que starbank-deploy, sans terminal ni redirection.
echo "command=\"/usr/local/bin/starbank-deploy\",restrict $PUBKEY" > /home/deploy/.ssh/authorized_keys
chown deploy:deploy /home/deploy/.ssh/authorized_keys
chmod 600 /home/deploy/.ssh/authorized_keys

echo "== Pile Docker dans $STACK_DIR"
install -d -m 750 -o deploy -g deploy "$STACK_DIR"
install -m 644 -o deploy -g deploy "$HERE/compose.yaml" "$HERE/Caddyfile" "$STACK_DIR/"
if [[ ! -f $STACK_DIR/.env ]]; then
  # WEB_TAG=none jusqu'au premier déploiement.
  printf 'SITE_ADDRESS=:80\nWEB_IMAGE=%s\nWEB_TAG=none\n' "$WEB_IMAGE" > "$STACK_DIR/.env"
  chown deploy:deploy "$STACK_DIR/.env"
  chmod 640 "$STACK_DIR/.env"
fi

echo "== Pare-feu"
if command -v ufw &>/dev/null && ufw status | grep -q "Status: active"; then
  ufw allow 80/tcp
  ufw allow 443/tcp
  ufw allow 443/udp
else
  echo "ufw inactif : vérifiez que les ports 80 et 443 sont ouverts chez l'hébergeur."
fi

cat <<EOF

Terminé. Le site démarrera au premier push sur main, en HTTP sur l'IP du VPS.

Empreinte SSH à copier dans le secret GitHub DEPLOY_KNOWN_HOSTS
(remplacez l'adresse si GitHub doit joindre le VPS par une autre IP ou un nom) :
EOF
port="$(sshd -T 2>/dev/null | awk '/^port /{print $2; exit}')"
host="$(hostname -I | awk '{print $1}')"
for f in /etc/ssh/ssh_host_*_key.pub; do
  if [[ ${port:-22} == 22 ]]; then
    echo "  $host $(cut -d' ' -f1,2 "$f")"
  else
    echo "  [$host]:$port $(cut -d' ' -f1,2 "$f")"
  fi
done
