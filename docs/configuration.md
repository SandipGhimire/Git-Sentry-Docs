# Configuration

GitSentry is configured using a `.gitsentryrc` file in the root of your project. This file is a JSON object that defines your hooks and their behavior.

## The `.gitsentryrc` Structure

The top-level property is `hooks`, which contains individual hook configurations.

```json
{
  "hooks": {
    "hook-name": {
      "commands": ["command1", "command2"],
      "options": { ... }
    }
  }
}
```

### The `hooks` Object

Each key in the `hooks` object should be a valid Git hook name (e.g., `pre-commit`, `pre-push`). Within each hook, you can define:

- **`commands`**: An array of strings. Each string is a standard shell command that will be executed.
- **`options`**: An optional object containing settings for that specific hook (see [Hook Options](./hook-options)).

## Execution Context

When GitSentry runs your commands, it does so in a specific environment:

### Working Directory

By default, all commands are executed in the **root directory** of your project (where `.gitsentryrc` is located). You can change this on a per-hook basis using the `cwd` option.

### Shell Environment

Commands are spawned using `node:child_process`'s `spawn` with `shell: true`. This means they have access to the same environment variables and shell aliases available to your Node.js process.

### Standard Output/Error

- **Verbose Mode (`verbose: true`)**: Both `stdout` and `stderr` are piped to your terminal in real-time, prefixed with the command name for clarity.
- **Normal Mode (`verbose: false`)**: GitSentry suppresses the output of individual commands but shows a summary of their success or failure at the end.

## Complex Configuration Example

You can define multiple hooks, each with its own set of rules.

```json
{
  "hooks": {
    "pre-commit": {
      "commands": ["npm run build", "npm run lint"],
      "options": {
        "parallel": true,
        "failFast": true,
        "verbose": true
      }
    },
    "pre-push": {
      "commands": ["npm test"],
      "options": {
        "branches": ["main", "develop"],
        "timeout": 300000
      }
    },
    "commit-msg": {
      "commands": ["node scripts/validate-commit-msg.js"],
      "options": {
        "skipIfMessageContains": "chore:"
      }
    }
  }
}
```

In this example:

- `pre-commit` runs build and lint in parallel. If any fails, the commit will be blocked (`failFast`).
- `pre-push` only runs tests if the current branch is `main` or `develop`.
