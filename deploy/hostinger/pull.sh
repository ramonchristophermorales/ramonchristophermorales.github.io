#!/usr/bin/env bash
# Updates the live site on Hostinger to the latest `hostinger` branch.
#
# The GitHub Action runs it over SSH after every build:
#   ssh user@host 'bash -s' -- <site-dir> < deploy/hostinger/pull.sh
# You can also run it by hand on the server:
#   bash pull.sh ~/domains/moralesprojects.com/public_html/ramon
#
# If the folder is empty it clones the branch; if it is already a checkout it fetches and
# resets to the branch, so the folder always matches what was built. Files that aren't in
# the branch (like .well-known) are left alone.
set -euo pipefail

DIR="${1:-${SITE_DIR:-}}"
BRANCH="${BRANCH:-hostinger}"
REPO="${REPO:-https://github.com/ramonchristophermorales/ramonchristophermorales.github.io.git}"

if [ -z "$DIR" ]; then
  echo "Usage: pull.sh <site-dir>   (or set SITE_DIR)" >&2
  exit 1
fi

# Expand a leading ~ that arrived quoted.
case "$DIR" in "~/"*) DIR="$HOME/${DIR#\~/}" ;; esac

mkdir -p "$DIR"
cd "$DIR"

if [ ! -d .git ]; then
  if [ -n "$(ls -A)" ]; then
    echo "$DIR is not empty and is not a git checkout. Move its files out, then run this again." >&2
    exit 1
  fi
  echo "Cloning $BRANCH into $DIR"
  git clone --quiet --branch "$BRANCH" --single-branch "$REPO" .
else
  git fetch --quiet origin "$BRANCH"
  git reset --quiet --hard "origin/$BRANCH"
fi

echo "Live at $(git log -1 --format='%h %s')"
