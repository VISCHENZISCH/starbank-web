#!/usr/bin/env bash
# Construit le site et le publie en Release GitHub (site.tar.gz), que le VPS
# récupère tout seul (deploy/starbank-sync). Remplace le workflow GitHub Actions
# tant que celui-ci ne peut pas tourner.
#
#   scripts/deploy-release.sh check             lint + typecheck + build du commit courant
#   scripts/deploy-release.sh publish <commit>  attend que <commit> soit sur GitHub puis crée la Release
#
# Lancé automatiquement par .githooks/pre-push (check, puis publish en arrière-plan).
# Les NEXT_PUBLIC_* de production viennent de .env.production.local (non versionné).
set -euo pipefail

cd "$(git rev-parse --show-toplevel)"
KEEP=10

check() {
  if [[ -n "$(git status --porcelain)" ]]; then
    echo "deploy : des fichiers ne sont pas commités, le site construit ne correspondrait pas au push." >&2
    echo "         Commitez-les (ou git stash), puis relancez git push." >&2
    git status --short >&2
    exit 1
  fi
  if [[ ! -f .env.production.local ]]; then
    echo "deploy : .env.production.local manquant (voir .env.example)." >&2
    exit 1
  fi
  echo "deploy : lint, typecheck et build de $(git rev-parse --short=7 HEAD)…"
  npm run -s lint
  npm run -s typecheck
  NEXT_TELEMETRY_DISABLED=1 npm run -s build >/dev/null
  [[ -f out/index.html ]] || { echo "deploy : build sans out/index.html" >&2; exit 1; }

  local tag="sha-$(git rev-parse --short=7 HEAD)"
  local dir=".git/starbank-deploy"
  rm -rf "$dir" && mkdir -p "$dir"
  echo "$tag" > out/version.txt
  tar -czf "$dir/site.tar.gz" -C out .
  (cd "$dir" && sha256sum site.tar.gz > site.tar.gz.sha256)
  git rev-parse HEAD > "$dir/commit"
  echo "deploy : $tag prêt."
}

publish() {
  local sha="$1" dir=".git/starbank-deploy"
  local tag="sha-${sha::7}"
  [[ "$(cat "$dir/commit" 2>/dev/null)" == "$sha" ]] || { echo "deploy : archive absente pour $sha" >&2; exit 1; }

  # Le hook tourne avant l'envoi : attendre que le commit soit arrivé sur GitHub.
  for _ in $(seq 1 60); do
    [[ "$(git ls-remote origin refs/heads/main | cut -f1)" == "$sha" ]] && break
    sleep 2
  done
  [[ "$(git ls-remote origin refs/heads/main | cut -f1)" == "$sha" ]] || {
    echo "deploy : $sha n'est pas arrivé sur GitHub, Release non créée." >&2; exit 1; }

  if gh release view "$tag" >/dev/null 2>&1; then
    echo "deploy : la Release $tag existe déjà."
  else
    gh release create "$tag" "$dir/site.tar.gz" "$dir/site.tar.gz.sha256" \
      --target "$sha" --latest --title "Site $tag" --notes "Build local du commit $sha"
  fi
  gh release list --limit 100 --json tagName --jq '.[].tagName' \
    | { grep '^sha-' || true; } | tail -n +$((KEEP + 1)) \
    | xargs -r -n1 gh release delete --yes --cleanup-tag
  echo "deploy : $tag publiée, le VPS la mettra en ligne dans les 2 minutes."
}

case "${1:-}" in
  check) check ;;
  publish) publish "${2:?commit manquant}" ;;
  *) echo "Usage : $0 check | publish <commit>" >&2; exit 1 ;;
esac
