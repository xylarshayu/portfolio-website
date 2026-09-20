# Cloudflare operations

Verified on 2026-09-20 from this WSL user: Wrangler OAuth login works and can list both existing Pages projects and their production deployments.

| Site | Pages project | Production branch |
| --- | --- | --- |
| `xylar.space` | `portfolio-website` | `main` |
| `shayu.space` | `shayu-website` | `main` |

Both projects currently use direct uploads (no Git provider connection). A local merge or Git push does not itself publish the site under this configuration.

## Authentication

Run commands from the appropriate repository after `npm ci`. The repository-local Wrangler uses the shared WSL user's native credential store at `~/.config/.wrangler/config/default.toml`. Other tasks using the same WSL user can reuse it; a different laptop or user needs its own login. Never print, copy, commit, or pass the contents of that file to an agent. Do not copy authentication into project environment files.

```sh
npx wrangler whoami
npx wrangler pages project list
```

If authentication expires and automatic refresh fails, use `npx wrangler login` and complete the browser authorization. Check the identity and project list again. The September login includes Pages write and other Cloudflare service scopes; verify the required scope/resource before performing operations on other services. A successful read-only check is not a deployment test.

## Review and deploy

The owner reviews the consolidated site before publication. Do not deploy merely to test credentials. Confirm the intended project and whether the requested deployment is preview or production.

```sh
npm ci
npm run build
npx wrangler pages deployment list --project-name portfolio-website --environment production
```

Only after publication is authorized, deploy the reviewed output explicitly:

```sh
# Production for xylar.space
npx wrangler pages deploy dist --project-name portfolio-website --branch main

# Preview, only when requested
npx wrangler pages deploy dist --project-name portfolio-website --branch review
```

For Shayu, build inside its own repository and replace the project name with `shayu-website`. Never deploy this repository's `dist` to Shayu. After deployment, inspect the reported deployment status and verify the relevant site URL, page metadata, navigation, and asset loading. Retain the previous successful deployment identifier for recovery.

## Optional integrations

Cloudflare's [agent setup prompt](https://developers.cloudflare.com/agent-setup/prompt.md) suggests skills and MCP integrations. They are not required for this Wrangler workflow and were not installed as part of this setup. MCP authentication is separate from the verified Wrangler login.

Official references: [Wrangler authentication](https://developers.cloudflare.com/workers/wrangler/commands/general/), [Pages commands](https://developers.cloudflare.com/workers/wrangler/commands/pages/).
