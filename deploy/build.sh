#!/usr/bin/env bash
# Build combinado para Vercel: sitio estático legado + comunidad-app (Vite/React)
# montada bajo /comunidad. outputDirectory de Vercel debe apuntar a ./dist.
set -euo pipefail
shopt -s dotglob nullglob

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

rm -rf dist
mkdir -p dist

# 1. Copiar el sitio estático tal cual (sin rsync: no está garantizado en el
#    entorno de build de Vercel), excluyendo este script, la app React fuente
#    (se copia aparte ya compilada), el respaldo del foro legado y .git.
for item in *; do
  case "$item" in
    dist|deploy|comunidad-app|web|_archive|.git) continue ;;
  esac
  cp -a "$item" dist/
done

# 2. Compilar comunidad-app y copiar su salida a dist/comunidad
npm --prefix comunidad-app ci
npm --prefix comunidad-app run build
mkdir -p dist/comunidad
cp -a comunidad-app/dist/. dist/comunidad/

# 3. Compilar web/ (páginas ya pasadas a React) y copiarla encima del sitio
#    legado. Cada página de React tiene la misma ruta que su versión vieja,
#    así que la reemplaza sin cambiar la dirección.
npm --prefix web ci
npm --prefix web test
npm --prefix web run build
reemplazadas=0
while IFS= read -r -d '' pagina; do
  relativa="${pagina#web/dist/}"
  if [ -e "dist/$relativa" ]; then
    echo "   React reemplaza: $relativa"
    reemplazadas=$((reemplazadas + 1))
  fi
done < <(find web/dist -name '*.html' -print0)
cp -a web/dist/. dist/
echo "   Páginas viejas reemplazadas por React: $reemplazadas"

echo "✅ Build combinado listo en ./dist (sitio legado + /comunidad + React)"
