# Ship — Commit & Push to GitHub

Commit all staged/unstaged changes and push to the remote.

## Steps

1. Run `git status` to see what has changed.
2. Run `git diff` to review the changes.
3. Run `git log -5 --oneline` to check the commit message style used in this repo.
4. Stage all modified tracked files with `git add -u`. Also stage any new relevant source files (never stage `.env`, secrets, or build artifacts).
5. Draft a concise commit message that describes *why* the change was made, following the repo's style (conventional commits: `feat:`, `fix:`, `refactor:`, etc.).
6. Commit with:
```
git commit -m "$(cat <<'EOF'
<message here>

Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>
EOF
)"
```
7. Push with `git push`.
8. Confirm success and report the commit hash.
