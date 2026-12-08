---
name: git-commit
description: Examine staged and unstaged changes, format a Conventional Commits message, and run git commit. Use when the user asks to commit changes or types /commit.
user-invocable: true
---

# Git Commit Workflow

When invoked, follow these steps to commit changes safely:

1. **Inspect Changes**: Run `git status` and `git diff` (both staged and unstaged) to understand what changed.
2. **Group Logical Changes**: If there are unrelated changes, ask the user whether to split them into separate commits or stage everything. Never stage `.env` files or secrets.
3. **Draft Commit Message**: Follow the **Conventional Commits** specification:
   - **Format**: `<type>(<optional-scope>): <subject>`
   - **Types**: `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`, `revert`
   - **Subject Rules**: Use imperative mood ("add feature", not "added"), keep under 50 characters, do not capitalize the first letter after the colon, and omit the trailing period.
   - **Breaking Changes**: Append `!` before the colon (e.g., `feat(api)!: change auth format`) and explain in the footer.
   - **Body**: Optional bullet points separated by a blank line explaining *what* and *why*.
4. **Execute**: Stage the relevant files with `git add` and run `git commit -m "..."`. Do not run `git push` unless explicitly asked.
