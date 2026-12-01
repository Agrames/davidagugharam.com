#!/bin/zsh
# build the cv and copy it everywhere it lives
set -e

repo="$(cd "$(dirname "$0")/.." && pwd)"
xelatex="$HOME/Library/TinyTeX/bin/universal-darwin/xelatex"
docs="$HOME/Documents/David-Agugharam-CV.pdf"
tmp="$(mktemp -d)"

# fixed timestamp so the same cv.tex always gives the same pdf
export SOURCE_DATE_EPOCH=$(git -C "$repo" log -1 --format=%ct -- cv/cv.tex)
export FORCE_SOURCE_DATE=1

cp "$repo/cv/cv.tex" "$tmp/"
cd "$tmp"
"$xelatex" -interaction=nonstopmode cv.tex > build.log 2>&1 || { tail -20 build.log; echo "build failed"; exit 1; }

# one page is a hard rule
pages=$(grep -o "Output written on cv.pdf ([0-9]* page" build.log | grep -o "[0-9]* page" | cut -d' ' -f1)
if [ "$pages" != "1" ]; then
  echo "cv is $pages pages, not copying"
  exit 1
fi

cp cv.pdf "$repo/public/cv.pdf"
cp cv.pdf "$docs"
rm -rf "$tmp"
echo "cv built (1 page) and copied to public/cv.pdf and $docs"
