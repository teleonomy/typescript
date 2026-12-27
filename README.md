# Teleonomy JavaScript and TypeScript SDK

An ESM client for the public Teleonomy REST API. One npm package contains JavaScript, TypeScript declarations, the [method reference](REFERENCE.md) and a machine-readable operation index.

## Install

Add the [public npm package](https://www.npmjs.com/package/@teleonomy/sdk) with your package manager. Every one installs the same package.

```sh
npm install @teleonomy/sdk
# or: pnpm add @teleonomy/sdk
# or: bun add @teleonomy/sdk
```

CI installs the package with these three and runs it on Node.js 22 and Bun. It is ESM only and ships its own type declarations. A TypeScript project that reads `process.env` also needs `@types/node`, and `"types": ["node"]` in its `tsconfig.json` from TypeScript 6.

For complete applications, see [machine provisioning](https://github.com/teleonomy/teleonomy-examples/tree/main/machine-per-user) and [agent prompts](https://github.com/teleonomy/teleonomy-examples/tree/main/agent-prompts).

## List your machines

Set `TELEONOMY_TOKEN` to a project-scoped service token and `TELEONOMY_PROJECT` to the project's ID. Keep tokens out of source files and browser bundles.

```js
import { createTeleonomy } from '@teleonomy/sdk'

const tel = createTeleonomy({ token: process.env.TELEONOMY_TOKEN })
const machines = await tel.machines.listAll(process.env.TELEONOMY_PROJECT, {
  signal: AbortSignal.timeout(15000)
})
for (const machine of machines) console.log(machine.name, machine.state)
```

The default API origin is `https://api.teleonomy.com`. Set `baseUrl` only to an origin you trust with your token. Use `fetch` to supply a transport that accepts a Request. Redirects are disabled by default.

Pass path IDs in order, then a JSON body where required, then options. Use `machines.list(project, { pageSize: 10 })` for one page and pass `nextPageToken` back as `pageToken`. Methods ending in `All` collect the entire result in memory. They reject repeated page tokens.

Resource methods throw `TeleonomyError`. Inspect `status` and `code`. `metadata` has what some codes need: when `functions.call` ends with `RUN_NOT_FINISHED`, `metadata.run` names the run to wait for. A network error has status zero. Requests are never automatically retried. Check the resource after a write timeout. Cancellation propagates to the caller. The low-level `tel.http` interface uses openapi-fetch and returns its raw result.

## Build and test

To work on the SDK itself, use Node.js 22.18 or newer. The exported source includes the public OpenAPI snapshot. Run `npm ci`, `npm test`, then `npm pack`. The generator writes the schema, resource methods, reference and operation index from the same document. The reference records the SHA-256 digest. `http-fixtures.json` holds the HTTP cases that every language's SDK passes against a local server. To update the client, replace the snapshot with a reviewed public contract and rerun the tests. Review exported method names and schema changes before publishing.

## Contract updates

The public contract comes from [teleonomy/openapi](https://github.com/teleonomy/openapi). Verify the pinned copy with `shasum -a 256 -c openapi.yaml.sha256`. The sync workflow checks for changes daily and on demand. Set the repository variable `SDK_APP_CLIENT_ID` to the private GitHub App client ID. Configure workload federation for `teleonomy/typescript`, workflow `sync.yml`, branch `main`. The App needs Contents and Pull requests write access. Manual dispatch checks token scope even when the contract is unchanged. The generation job has no write credentials. A maintainer can also copy both contract files from the same reviewed revision, run `npm ci && npm test` and submit the updated contract, checksum, reference and operation index together.

## Read large collections

Use `for await (const machine of tel.machines.listItems(project))` to iterate over machines one page at a time. Breaking out of the loop avoids fetching further pages. Methods ending in `Items` accept the same filters and abort signal as the corresponding `All` helper.

## Choose an environment

The API origin selects the environment. A token authenticates requests to that origin. The SDK never infers the environment from a token. When `baseUrl` is omitted or undefined the client connects to production. For tests against another deployment, require its URL, project and token together. Compare the URL with an independently configured trusted origin before constructing the client.

```ts
function testClient(trustedOrigin: string) {
  const { TELEONOMY_API_URL: baseUrl, TELEONOMY_PROJECT: project, TELEONOMY_TOKEN: token } = process.env
  if (!baseUrl || baseUrl !== trustedOrigin || new URL(baseUrl).origin === 'https://api.teleonomy.com' || !project || !token) {
    throw new Error('Expected a configured test environment')
  }
  return { tel: createTeleonomy({ baseUrl, token }), project }
}
```

## Publishing

Configure the npm trusted publisher for `@teleonomy/sdk` with GitHub owner `teleonomy`, repository `typescript`, workflow `publish.yml` and environment `npm`. Restrict that environment to the main branch. Run Publish SDK on main with the exact version from package.json. The default run verifies the tested archive and performs an npm dry run. Enable Publish only for a reviewed, unreleased stable version. The publishing job uses OIDC and runs no package scripts.

## Functions, skills and agent configuration

Use `tel.functions`, `tel.skills` and `tel.agentConfig` with an explicit API origin that serves these alpha operations.
See [the generated reference](REFERENCE.md) for methods and parameters.
