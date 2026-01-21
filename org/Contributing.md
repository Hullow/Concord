# How to contribute to ft_transcendence

These are standards, part behavioral, part technical, that we agreed to in the beginning. We can discuss them, etc. But let's do our best to adhere to them. If help needed or we want to change them, please discuss

### Asynchronous work
- we work asynchronous => info should be available and well-organized so we can do work without asking 
- ask questions if needed

## General workflow: from idea to merge on main
- Create issues, make commits, discuss on issue, merge, CI/CD, ...

## Git
- commits follow the basic [conventional commit style](https://www.conventionalcommits.org/en/v1.0.0/) (see below)
- make branches
- every merge request is linked to an issue
- when pull (merge) request, explain very clearly what we are adding/fixing/changing to main

### Conventional commit
- See [cheatsheet](https://kapeli.com/cheat_sheets/Conventional_Commits.docset/Contents/Resources/Documents/index)
- Commit Message Structure:
```
<type>[optional scope]: <description>

[optional body]

[optional footer]
```
- types:
	- `feat:` new feature
	- `fix: ` bug fix
	- `refactor: ` code change that neither fixes a bug nor adds a feature
	- `styles: ` formatting, whitespace (no change to meaning of the code)
	- `docs: ` documentation only changes
	- `perf: ` performance improvements
	- `test: ` tests
	- `build: ` change build system or external dependencies
	- `ci: ` continuous integration
	- `chore: ` other changes that don't modify src or test files
	- `revert: ` reverts a previous commit


- **if breaking changes, add a `!`** after the type of commit and before the `:`

- examples:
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

### Branching
- Make new branch to work
- CI/CD

## CI/CD
Deux moments (lferro):
- au moment du merge dans main (run tests)
- au moment du deploy en prod
	=> veut-on un serveur qui run avec l'app ?

- Linter ? Refuse merge if not passing

## Coding style
- Clang-format for C++
- Prettier for Javascript
=> could be done in the CI/CD
- Black for Python formatting, and Ruff as linter 

## AI use
- we may use AI but we must be able to go over the code and explain it. Know which part is where at the very least

## Documenting your code
?

## Wiki
? (collective or just individual notes ?)
- if some resources are used often, and/or useful for others, share them there
- simple structure: frontend, backend, infra