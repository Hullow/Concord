# How to contribute to ft_transcendence

These are standards, part behavioral, part technical, that's we agreed to in the beginning. We can discuss them, etc. But let's do our best to adhere to them. If help is needed or we want to change them, please discuss as a comment under this file!

### Asynchronous work
- we work **asynchronous** => info should be available and well-organized on Gitlab so we can do work at different times, autonomously
- ask questions in Discord if needed

## General workflow: from idea to merge on main
- Idea: feature, problem, anything => create issue on Gitlab (add a label and assign yourself)
- Work: create new **merge request** for the issue, and then git pull that branch to work in it
- Discussion: on Gitlab issues (not the wiki)
- Finalisation: when the work is finished, go to the merge request and mark it as ready
- Review: assign a reviewer (the best person according to us)

## Issues
### Name
Follow the same format as conventional commits (see below), for example:
	- `feat(VOIP): add voice chat`
	- `fix(authentication): empty field bug`
	- `docs(backend): design services architecture with REST`
### Discussion
Comment on the issue to discuss anything related to advancing it :)

## Git
- commits follow the basic [conventional commit style](https://www.conventionalcommits.org/en/v1.0.0/) (see below)
- work in branches for each feature/fix then delete the branch when merged into main
- every merge request is linked to an issue
- when pull (merge) request, explain very clearly what we are adding/fixing/changing to main

### Conventional commit
- See [cheatsheet](https://kapeli.com/cheat_sheets/Conventional_Commits.docset/Contents/Resources/Documents/index)
#### Commit Message Structure:
```
<type>[optional scope]: <description>

[optional body]

[optional footer]
```
#### Types
- most common:
	- `feat:` new feature
	- `fix: ` bug fix
	- `docs: ` documentation only changes

- other:
	- `refactor: ` code change that neither fixes a bug nor adds a feature
	- `styles: ` formatting, whitespace (no change to meaning of the code)
	- `perf: ` performance improvements
	- `test: ` tests
	- `build: ` change build system or external dependencies
	- `ci: ` continuous integration
	- `chore: ` other changes that don't modify src or test files
	- `revert: ` reverts a previous commit

#### `!` for breaking changes
- **if breaking changes, add a `!`** after the type of commit and before the `:`

#### Examples
```
feat(lang): add Polish language
```

```
feat(api)!: send an email to the customer when a product is shipped
```

```
revert: revert the VOIP fixes that broke the backend

Refs: 676104e, a215868
```
(n.b.: refs can reference other commits using their hash)

## Documentation format
- Use Markdown format (see [cheatsheet](Markdown-cheatsheet.md))

## CI/CD
- Deux moments (lferro):
	- au moment du merge dans main (run tests)
	- au moment du deploy en prod
		=> veut-on un serveur qui run avec l'app ?

- Linter ? Refuse merge if not passing

## Coding style
### Conventions
#### Database
Based on [Database Naming Standards - Ovid](https://dev.to/ovid/database-naming-standards-2061)
- Table names must be in `snake_case` (especially because SQL is case-insensitive)
- Table names should be plural names (`users` rather than `user`) to reduce risk of conflicts with reserved words (like `user` in SQL)
- don't name the primary key column `id`; use full id names such as `user_id`, `email_id`

### Tools
- Clang-format for C++
- Prettier for Javascript
=> could be done in the CI/CD
- Black for Python formatting, and Ruff as linter

## AI use
- we may use AI but we must be able to go over the code and explain it. Know which part is where at the very least

## Documenting your code
- Document what is unclear (in comments, in the docs/)
- Comments should not be too long

## Wiki
- Documentation on how our project is built should go in `docs/`
- Anything else we find useful (notes we take on general concepts, links, etc.) should go in wiki
- if some resources are used often, and/or useful for others, share them there
- simple structure: frontend, backend, infra