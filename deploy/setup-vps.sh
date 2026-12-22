#!/usr/bin/env bash
# Préparation unique du VPS (Debian/Ubuntu) pour le déploiement du site StarBank.
# À lancer en root, depuis le dossier deploy/ copié sur le VPS :
#   sudo ./setup-vps.sh <domaine> "<clé publique SSH de déploiement>"
# Exemple :
#   sudo ./setup-vps.sh starbank.example "ssh-ed25519 AAAA... github-actions-starbank"
set -euo pipefail

DOMAIN="${1:?Usage : $0 <domaine> \"<clé publique SSH>\"}"
PUBKEY="${2:?Usage : $0 <domaine> \"<clé publique SSH>\"}"
APP_DIR=/var/www/starbank
HERE="$(cd "$(dirname "$0")" && pwd)"

[[ $EUID -eq 0 ]] || { echo "À lancer en root (sudo)." >&2; exit 1; }
[[ $PUBKEY == ssh-* ]] || { echo "La clé publique doit commencer par ssh-..." >&2; exit 1; }

echo "== Paquets"
apt-get update -q
apt-get install -y -q nginx rsync certbot python3-certbot-nginx

echo "== Utilisateur deploy (sans mot de passe ni sudo)"
if ! id deploy &>/dev/null; then
  adduser --system --group --shell /bin/bash --home /home/deploy deploy
fi
install -d -m 700 -o deploy -g deploy /home/deploy/.ssh
# restrict : pas de redirection de port, d'agent ni de terminal ; rsync et les
# commandes du workflow fonctionnent quand même.
echo "restrict $PUBKEY" > /home/deploy/.ssh/authorized_keys
chown deploy:deploy /home/deploy/.ssh/authorized_keys
chmod 600 /home/deploy/.ssh/authorized_keys

echo "== Dossiers du site"
install -d -m 755 -o deploy -g deploy "$APP_DIR" "$APP_DIR/releases"
if [[ ! -e $APP_DIR/current ]]; then
  # Release vide pour que nginx démarre avant le premier déploiement.
  install -d -m 755 -o deploy -g deploy "$APP_DIR/releases/00000000000000-initial"
  echo '<!DOCTYPE html><title>StarBank</title><p>Déploiement en attente.</p>' \
    > "$APP_DIR/releases/00000000000000-initial/index.html"
  chown deploy:deploy "$APP_DIR/releases/00000000000000-initial/index.html"
  ln -sfn releases/00000000000000-initial "$APP_DIR/current"
  chown -h deploy:deploy "$APP_DIR/current"
fi

echo "== nginx"
install -m 644 "$HERE/nginx/starbank-headers.conf" /etc/nginx/snippets/starbank-headers.conf
sed "s/__DOMAIN__/$DOMAIN/g" "$HERE/nginx/starbank.conf" > /etc/nginx/sites-available/starbank.conf
ln -sfn /etc/nginx/sites-available/starbank.conf /etc/nginx/sites-enabled/starbank.conf
rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl reload nginx

echo "== Pare-feu"
if command -v ufw &>/dev/null && ufw status | grep -q "Status: active"; then
  ufw allow 'Nginx Full'
else
  echo "ufw inactif : vérifiez que les ports 80 et 443 sont ouverts."
fi

cat <<EOF

Terminé. Étapes suivantes :
 1. HTTPS (le DNS de $DOMAIN et www.$DOMAIN doit pointer vers ce VPS) :
      certbot --nginx -d $DOMAIN -d www.$DOMAIN --redirect
 2. Empreinte SSH à copier dans le secret GitHub DEPLOY_KNOWN_HOSTS :
EOF
port="$(sshd -T 2>/dev/null | awk '/^port /{print $2; exit}')"
host="$(hostname -I | awk '{print $1}')"
for f in /etc/ssh/ssh_host_*_key.pub; do
  if [[ ${port:-22} == 22 ]]; then
    echo "      $host $(cut -d' ' -f1,2 "$f")"
  else
    echo "      [$host]:$port $(cut -d' ' -f1,2 "$f")"
  fi
done
