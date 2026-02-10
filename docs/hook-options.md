# Hook Options

Each hook in `.gitsentryrc` can be customized using the `options` object. This allows you to fine-tune how commands are executed based on your workflow.

## Summary Table

| Option                  | Type       | Default         | Description                                                             |
| :---------------------- | :--------- | :-------------- | :---------------------------------------------------------------------- |
| `parallel`              | `boolean`  | `false`         | Runs all commands simultaneously if `true`.                             |
| `failFast`              | `boolean`  | `false`         | Stops execution on the first command failure. (Sequential mode only).   |
| `verbose`               | `boolean`  | `false`         | Displays real-time output (stdout/stderr) for each command.             |
| `branches`              | `string[]` | `[]`            | Only runs the hook if the current branch matches an entry in this list. |
| `skipIfMessageContains` | `string`   | `undefined`     | Skips execution if the commit message contains this string.             |
| `timeout`               | `number`   | `undefined`     | Max time (ms) a single command can run before being killed.             |
| `ignoreErrors`          | `boolean`  | `false`         | Continues loop/exits with `0` even if a command fails.                  |
| `cwd`                   | `string`   | `process.cwd()` | Directory in which to execute the commands.                             |

---

## Detailed Breakdown

### `parallel`

When enabled, GitSentry uses `Promise.all` to trigger all commands at once. This is highly recommended for independent tasks like linting and unit tests to save time.

> [!WARNING]
> In parallel mode, `failFast` is ignored. If one command fails, others will continue to run until they finish or time out.

### `failFast`

By default, if you have multiple commands, GitSentry will run them one by one. If `failFast` is `true`, GitSentry will exit immediately after the first failure, skipping all subsequent commands.

### `branches`

This is useful for running specific hooks only on protected branches.

```json
"pre-push": {
  "commands": ["npm run integration-tests"],
  "options": {
    "branches": ["main", "release/*"]
  }
}
```

_Note: Supports simple glob-like patterns in some environments, but exact matching is standard._

### `skipIfMessageContains`

Allows you to bypass hooks by adding a keyword to your commit message. Useful for "WIP" commits or emergency hotfixes.

```json
"options": {
  "skipIfMessageContains": "[skip ci]"
}
```

### `timeout`

Guards against hanging processes. If a command takes longer than the specified milliseconds, it is killed with `SIGTERM`.

### `ignoreErrors`

Sometimes you want to run a command but don't want it to block your Git operation if it fails (e.g., a non-critical diagnostic tool).

### `verbose`

By default, GitSentry is "quiet" and only shows a summary table. Set `verbose: true` to see the full output of your build or test tools directly in the Git terminal.

## Usage Examples

### Parallel Execution

Run linting and testing at the same time to save time.

```json
"pre-commit": {
  "commands": ["npm run lint", "npm run test"],
  "options": { "parallel": true }
}
```

### Branch Restrictions

Only run expensive integration tests when pushing to the `production` branch.

```json
"pre-push": {
  "commands": ["npm run test:integration"],
  "options": { "branches": ["production"] }
}
```

### Timeout

Ensure a slow command doesn't hang your Git operation indefinitely.

```json
"commit-msg": {
  "commands": ["node scripts/validate-msg.js"],
  "options": { "timeout": 30000 }
}
```
