# What is GitSentry?

GitSentry is a lightweight, config-driven tool designed to manage and execute Git hooks across your projects. Inspired by tools like Husky, GitSentry aims to simplify hook management by moving hook logic into a central configuration file (`.gitsentryrc`).

## Why GitSentry?

Traditional Git hooks are scripts stored in the `.git/hooks` directory. These scripts are not committed to version control, making it difficult to share hook logic across a team.

GitSentry solves this by:

- **Centralizing Configuration**: Define all your hooks and commands in a single JSON file.
- **Simplifying Execution**: Use a single binary to run your hooks.
- **Providing Advanced Features**: Support for parallel execution, branch filtering, fail-fast mechanics, and verbose logging out of the box.

## How it Works

GitSentry operates on a **Delegation Model**. Instead of writing complex shell logic directly into Git hook files, GitSentry places a small "delegator" script in your `.git/hooks` directory.

### The Delegation Flow

1.  **Git Event**: A Git event occurs (e.g., you run `git commit`).
2.  **Hook Trigger**: Git looks for a corresponding script in `.git/hooks/pre-commit`.
3.  **Delegation**: The delegator script (installed by GitSentry) executes `npx git-sentry run pre-commit`.
4.  **Configuration Lookup**: GitSentry reads your `.gitsentryrc` file.
5.  **Execution**: GitSentry executes the commands defined for that hook, respecting your configured options (like `parallel` or `branches`).
6.  **Result**: If all commands succeed (or errors are ignored), Git proceeds. If a critical command fails, GitSentry exits with code `1`, and Git aborts the operation.

### Initialization (`init`)

When you run `npx git-sentry init`, the following occurs:

- GitSentry identifies the `.git` directory of your project.
- It iterates through all supported Git hooks and creates/updates the delegator scripts.
- It ensures these scripts are executable (`chmod +x`).
- It generates a starter `.gitsentryrc` if one is missing, so you can start adding commands immediately.

## Core Concepts

### Hooks

GitSentry supports all standard Git hooks (e.g., `pre-commit`, `pre-push`, `commit-msg`).

### Commands

In GitSentry, a hook is composed of one or more commands. These are standard shell commands that will be executed when the hook is triggered.

### Options

Each hook can have its own set of options to control how its commands are executed, such as whether they should run in parallel or if execution should stop on the first failure.
