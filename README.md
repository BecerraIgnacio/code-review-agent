# Code Review Agent

An autonomous Claude Code agent that performs comprehensive code reviews on pull requests.

## Features

- Analyzes code quality, security vulnerabilities, and performance issues
- Suggests improvements with inline code snippets
- Checks for common anti-patterns and OWASP top 10 vulnerabilities
- Generates a structured review summary with severity ratings

## Installation

```bash
claude install nacho/code-review-agent
```

## Usage

```
/review-pr 123
```

The agent will:
1. Fetch the PR diff from GitHub
2. Analyze each changed file for issues
3. Post review comments directly on the PR
4. Generate a summary comment with overall assessment

## Configuration

Add to your `CLAUDE.md`:

```markdown
## Code Review Settings
- severity_threshold: warning
- auto_approve: false
- check_security: true
```

## Tags

`code-review`, `security`, `typescript`, `git`
