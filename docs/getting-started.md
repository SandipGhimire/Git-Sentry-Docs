# Getting Started

Getting started with GitSentry is quick and easy.

## Installation

GitSentry is typically used as a development dependency. Choose your preferred package manager:

````carousel
```bash
# Using npm
npm install --save-dev git-sentry
```
<!-- slide -->
```bash
# Using pnpm
pnpm add -D git-sentry
```
<!-- slide -->
```bash
# Using yarn
yarn add -D git-sentry
```
````

## Initialization

Once installed, you can initialize GitSentry in your project by running:

```bash
npx git-sentry init
```

This command does two things:

1. **Installs Hooks**: It adds a delegator script to your `.git/hooks` directory for all supported hooks. This script will call `git-sentry` whenever a hook is triggered.
2. **Creates Configuration**: It creates a default `.gitsentryrc` file in your root directory if one doesn't already exist.

## Automated Initialization

To ensure every developer on your team has the Git hooks installed after they clone the repository and run install, you should add the `init` command to your `package.json` scripts.

### Recommended: Using the `prepare` script

The `prepare` script runs after `npm install` (and `pnpm install`, `yarn install`). This is the standard way to set up Git hooks or other development tools.

```json
{
  "scripts": {
    "prepare": "git-sentry init"
  }
}
```

### Alternative: Using the `postinstall` script

You can also use `postinstall`, which runs after every installation.

```json
{
  "scripts": {
    "postinstall": "git-sentry init"
  }
}
```

## Basic Usage

After initialization, open your `.gitsentryrc` file. You'll see a structure like this:

```json
{
  "hooks": {
    "pre-commit": {
      "commands": ["npm run test", "npm run lint"],
      "options": {
        "parallel": true,
        "failFast": false,
        "verbose": true
      }
    }
  }
}
```

Now, every time you run `git commit`, GitSentry will automatically execute the commands defined in the `pre-commit` section.

## Troubleshooting

### Permissions Issues

If you encounter errors related to file permissions when running `init`, ensure you have write access to the `.git/hooks` directory. On Unix-based systems, you might need to run:

```bash
chmod -R +w .git/hooks
```

### Hook Not Triggering

- Check if the hook file exists in `.git/hooks/` (e.g., `.git/hooks/pre-commit`).
- Ensure the file contains the line `npx git-sentry run <hook-name>`.
- Ensure the file is executable (`chmod +x .git/hooks/<hook-name>`).

## Supported Hooks

GitSentry supports the following Git hooks:

- `applypatch-msg`
- `pre-applypatch`
- `post-applypatch`
- `pre-commit`
- `prepare-commit-msg`
- `commit-msg`
- `post-commit`
- `pre-rebase`
- `post-checkout`
- `post-merge`
- `pre-push`
- `pre-auto-gc`
- `post-rewrite`
- `sendemail-validate`
