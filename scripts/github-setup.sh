#!/usr/bin/env bash
# Creates the GitHub repo, issues, pull requests and GitHub Pages site.
# Needs: gh logged in (gh auth login; the token needs the "repo" and "workflow" scopes).
set -euo pipefail
REPO="${1:-user-directory}"
OWNER="$(gh api user -q .login)"

gh repo create "$REPO" --public --source=. --remote=origin
issue() { gh issue create --title "$1" --body-file "$2" | grep -o '[0-9]*$'; }
issue "Story: search users by name" docs/issues/01-search.md >/dev/null
issue "Story: mark favorite users" docs/issues/02-favorites.md >/dev/null
SORT_ISSUE=$(issue "Story: sort users by name or city" docs/issues/03-sorting.md)

git push -u origin main feat/sorting chore/filter-tests-tooling

gh pr create --base main --head feat/sorting \
  --title "feat: sort users by name or city" --body "Closes #$SORT_ISSUE"
gh pr merge feat/sorting --merge
git checkout main && git pull

gh pr create --base main --head chore/filter-tests-tooling \
  --title "refactor: filter module, tests, lint and CI" \
  --body "Moves filter logic to js/filter.js, adds 4 node:test tests, ESLint, Prettier and a CI workflow."
gh pr merge chore/filter-tests-tooling --merge
git pull

gh api -X POST "repos/$OWNER/$REPO/pages" -f "source[branch]=main" -f "source[path]=/"
sed -i "s|YOUR-USERNAME|$OWNER|g; s|YOUR-REPO|$REPO|g" README.md
git add README.md && git commit -m "docs: add live GitHub Pages link"
git push
echo "Live soon at https://$OWNER.github.io/$REPO/"
