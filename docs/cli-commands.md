# CLI Reference

GitSentry provides a few simple commands to manage and run your hooks.

## `git-sentry init`

Initializes GitSentry in the current project.

- **Purpose**: Sets up the bridge between Git events and GitSentry configuration.
- **What it does**:
  - Scans for a `.git` directory to verify the repository.
  - Creates or updates scripts in `.git/hooks/` for all supported hooks.
  - Injects `npx git-sentry run <hook>` into those scripts.
  - Generates a default `.gitsentryrc` file if it doesn't already exist.
- **Example**:
  ```bash
  npx git-sentry init
  ```

## `git-sentry run <hook>`

Executes the commands configured for a specific hook. This is usually called automatically by the Git delegator scripts.

- **Arguments**:
  - `<hook>`: The name of the Git hook to run (e.g., `pre-commit`).
- **Exit Codes**:
  - `0`: All commands succeeded (or errors were ignored).
  - `1`: One or more commands failed (and `ignoreErrors` was false).
- **Execution Summary**:
  When a hook finishes, GitSentry displays a summary table:
  - **[✔]**: Command succeeded.
  - **[⚠︎]**: Command skipped (e.g., branch mismatch).
  - **[✗]**: Command failed.
  - It also shows the execution duration for each command and a total time report.

## `git-sentry --help`

Displays the help menu with a list of all available commands and options.

- **Example**:
  ```bash
  npx git-sentry --help
  ```

## Terminal Formatting

GitSentry uses the `chalk` library to provide a rich terminal experience:

- **Successes** are highlighted in green.
- **Warnings/Skips** are highlighted in yellow.
- **Failures** are highlighted in red.
- **Command labels** are highlighted in cyan.

In **Verbose Mode**, command output is indented and color-coded to differentiate between `stdout` (green) and `stderr` (red).
