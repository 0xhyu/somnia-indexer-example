# Somnia Indexer Example

An [Envio HyperIndex](https://docs.envio.dev/docs/HyperIndex/overview) indexer that saves every `Transfer` event of [USDC.e on Somnia Mainnet](https://explorer.somnia.network/address/0x28BEc7E30E6faee657a03e19Bf1128AaD7632A00) and serves it through a GraphQL API.

It is the finished project from the "Indexing Somnia with Envio" tutorial in the [Somnia docs](https://docs.somnia.network/developer/building-dapps/data-indexing-and-querying).

## Run

You need Node.js 22.15 or newer, pnpm, and Docker running.

```bash
pnpm install
cp .env.example .env # then add your ENVIO_API_TOKEN from envio.dev/app/api-tokens
pnpm codegen
pnpm dev
```

![The indexer syncing Somnia Mainnet and reaching the latest block](assets/envio-somnia-sync.gif)

<sub><i>The indexer backfilling USDC.e transfers on Somnia Mainnet and reaching the latest block in seconds.</i></sub>

Open the Hasura console at http://localhost:8080 and log in with the admin secret `testing`. The GraphQL endpoint is `http://localhost:8080/v1/graphql`.

```graphql
query {
  Transfer(limit: 10, order_by: { blockNumber: desc }) {
    from
    to
    value
    blockTimestamp
    transactionHash
  }
}
```

Stop the indexer with `Ctrl+C`. Run `pnpm envio stop` to remove the local Docker containers.

## Test

```bash
pnpm test
```

The tests process a real USDC.e transfer from Somnia Mainnet and a simulated one. The GitHub workflow in `.github/workflows/test.yaml` runs them on every push and pull request. Add `ENVIO_API_TOKEN` to the repository secrets for it to work.

## Files

- `config.yaml` sets the chain (`5031`, Somnia Mainnet), the USDC.e address, the start block and the `Transfer` event.
- `schema.graphql` defines the `Transfer` entity.
- `src/handlers/USDCe.ts` saves one `Transfer` row per event.

`start_block` is set to a recent block so the first sync finishes quickly. Set it to `83645688`, the block of the first USDC.e transfer on Somnia, to index the full history.

## Somnia Testnet

To index a contract on Somnia Testnet, use chain ID `50312` and set the HyperSync URL in `config.yaml`.

```yaml
chains:
  - id: 50312 # Somnia Testnet
    hypersync_config:
      url: https://50312.hypersync.xyz
    start_block: 0 # replace with your contract's deployment block
    contracts:
      - name: USDCe
        address: "0xYourTestnetContractAddress"
```

## Learn more

- [Envio docs](https://docs.envio.dev/docs/HyperIndex/overview)
- [Somnia on Envio](https://envio.dev/chains/somnia)
- [Deploy to Envio Cloud](https://docs.envio.dev/docs/HyperIndex/hosted-service)
- [Migrate from a subgraph](https://docs.envio.dev/docs/HyperIndex/migration-guide)
- [Envio Discord](https://discord.gg/envio)


<!-- envio-idor-audit-test-push -->
# Somnia Indexer Example

An [Envio HyperIndex](https://docs.envio.dev/docs/HyperIndex/overview) indexer that saves every `Transfer` event of [USDC.e on Somnia Mainnet](https://explorer.somnia.network/address/0x28BEc7E30E6faee657a03e19Bf1128AaD7632A00) and serves it through a GraphQL API.

It is the finished project from the "Indexing Somnia with Envio" tutorial in the [Somnia docs](https://docs.somnia.network/developer/building-dapps/data-indexing-and-querying).

## Run

You need Node.js 22.15 or newer, pnpm, and Docker running.

```bash
pnpm install
cp .env.example .env # then add your ENVIO_API_TOKEN from envio.dev/app/api-tokens
pnpm codegen
pnpm dev
```

![The indexer syncing Somnia Mainnet and reaching the latest block](assets/envio-somnia-sync.gif)

<sub><i>The indexer backfilling USDC.e transfers on Somnia Mainnet and reaching the latest block in seconds.</i></sub>

Open the Hasura console at http://localhost:8080 and log in with the admin secret `testing`. The GraphQL endpoint is `http://localhost:8080/v1/graphql`.

```graphql
query {
  Transfer(limit: 10, order_by: { blockNumber: desc }) {
    from
    to
    value
    blockTimestamp
    transactionHash
  }
}
```

Stop the indexer with `Ctrl+C`. Run `pnpm envio stop` to remove the local Docker containers.

## Test

```bash
pnpm test
```

The tests process a real USDC.e transfer from Somnia Mainnet and a simulated one. The GitHub workflow in `.github/workflows/test.yaml` runs them on every push and pull request. Add `ENVIO_API_TOKEN` to the repository secrets for it to work.

## Files

- `config.yaml` sets the chain (`5031`, Somnia Mainnet), the USDC.e address, the start block and the `Transfer` event.
- `schema.graphql` defines the `Transfer` entity.
- `src/handlers/USDCe.ts` saves one `Transfer` row per event.

`start_block` is set to a recent block so the first sync finishes quickly. Set it to `83645688`, the block of the first USDC.e transfer on Somnia, to index the full history.

## Somnia Testnet

To index a contract on Somnia Testnet, use chain ID `50312` and set the HyperSync URL in `config.yaml`.

```yaml
chains:
  - id: 50312 # Somnia Testnet
    hypersync_config:
      url: https://50312.hypersync.xyz
    start_block: 0 # replace with your contract's deployment block
    contracts:
      - name: USDCe
        address: "0xYourTestnetContractAddress"
```

## Learn more

- [Envio docs](https://docs.envio.dev/docs/HyperIndex/overview)
- [Somnia on Envio](https://envio.dev/chains/somnia)
- [Deploy to Envio Cloud](https://docs.envio.dev/docs/HyperIndex/hosted-service)
- [Migrate from a subgraph](https://docs.envio.dev/docs/HyperIndex/migration-guide)
- [Envio Discord](https://discord.gg/envio)


<!-- probe-run-1797395440235 -->
# Somnia Indexer Example

An [Envio HyperIndex](https://docs.envio.dev/docs/HyperIndex/overview) indexer that saves every `Transfer` event of [USDC.e on Somnia Mainnet](https://explorer.somnia.network/address/0x28BEc7E30E6faee657a03e19Bf1128AaD7632A00) and serves it through a GraphQL API.

It is the finished project from the "Indexing Somnia with Envio" tutorial in the [Somnia docs](https://docs.somnia.network/developer/building-dapps/data-indexing-and-querying).

## Run

You need Node.js 22.15 or newer, pnpm, and Docker running.

```bash
pnpm install
cp .env.example .env # then add your ENVIO_API_TOKEN from envio.dev/app/api-tokens
pnpm codegen
pnpm dev
```

![The indexer syncing Somnia Mainnet and reaching the latest block](assets/envio-somnia-sync.gif)

<sub><i>The indexer backfilling USDC.e transfers on Somnia Mainnet and reaching the latest block in seconds.</i></sub>

Open the Hasura console at http://localhost:8080 and log in with the admin secret `testing`. The GraphQL endpoint is `http://localhost:8080/v1/graphql`.

```graphql
query {
  Transfer(limit: 10, order_by: { blockNumber: desc }) {
    from
    to
    value
    blockTimestamp
    transactionHash
  }
}
```

Stop the indexer with `Ctrl+C`. Run `pnpm envio stop` to remove the local Docker containers.

## Test

```bash
pnpm test
```

The tests process a real USDC.e transfer from Somnia Mainnet and a simulated one. The GitHub workflow in `.github/workflows/test.yaml` runs them on every push and pull request. Add `ENVIO_API_TOKEN` to the repository secrets for it to work.

## Files

- `config.yaml` sets the chain (`5031`, Somnia Mainnet), the USDC.e address, the start block and the `Transfer` event.
- `schema.graphql` defines the `Transfer` entity.
- `src/handlers/USDCe.ts` saves one `Transfer` row per event.

`start_block` is set to a recent block so the first sync finishes quickly. Set it to `83645688`, the block of the first USDC.e transfer on Somnia, to index the full history.

## Somnia Testnet

To index a contract on Somnia Testnet, use chain ID `50312` and set the HyperSync URL in `config.yaml`.

```yaml
chains:
  - id: 50312 # Somnia Testnet
    hypersync_config:
      url: https://50312.hypersync.xyz
    start_block: 0 # replace with your contract's deployment block
    contracts:
      - name: USDCe
        address: "0xYourTestnetContractAddress"
```

## Learn more

- [Envio docs](https://docs.envio.dev/docs/HyperIndex/overview)
- [Somnia on Envio](https://envio.dev/chains/somnia)
- [Deploy to Envio Cloud](https://docs.envio.dev/docs/HyperIndex/hosted-service)
- [Migrate from a subgraph](https://docs.envio.dev/docs/HyperIndex/migration-guide)
- [Envio Discord](https://discord.gg/envio)


<!-- envio-idor-audit-test-push -->
# Somnia Indexer Example

An [Envio HyperIndex](https://docs.envio.dev/docs/HyperIndex/overview) indexer that saves every `Transfer` event of [USDC.e on Somnia Mainnet](https://explorer.somnia.network/address/0x28BEc7E30E6faee657a03e19Bf1128AaD7632A00) and serves it through a GraphQL API.

It is the finished project from the "Indexing Somnia with Envio" tutorial in the [Somnia docs](https://docs.somnia.network/developer/building-dapps/data-indexing-and-querying).

## Run

You need Node.js 22.15 or newer, pnpm, and Docker running.

```bash
pnpm install
cp .env.example .env # then add your ENVIO_API_TOKEN from envio.dev/app/api-tokens
pnpm codegen
pnpm dev
```

![The indexer syncing Somnia Mainnet and reaching the latest block](assets/envio-somnia-sync.gif)

<sub><i>The indexer backfilling USDC.e transfers on Somnia Mainnet and reaching the latest block in seconds.</i></sub>

Open the Hasura console at http://localhost:8080 and log in with the admin secret `testing`. The GraphQL endpoint is `http://localhost:8080/v1/graphql`.

```graphql
query {
  Transfer(limit: 10, order_by: { blockNumber: desc }) {
    from
    to
    value
    blockTimestamp
    transactionHash
  }
}
```

Stop the indexer with `Ctrl+C`. Run `pnpm envio stop` to remove the local Docker containers.

## Test

```bash
pnpm test
```

The tests process a real USDC.e transfer from Somnia Mainnet and a simulated one. The GitHub workflow in `.github/workflows/test.yaml` runs them on every push and pull request. Add `ENVIO_API_TOKEN` to the repository secrets for it to work.

## Files

- `config.yaml` sets the chain (`5031`, Somnia Mainnet), the USDC.e address, the start block and the `Transfer` event.
- `schema.graphql` defines the `Transfer` entity.
- `src/handlers/USDCe.ts` saves one `Transfer` row per event.

`start_block` is set to a recent block so the first sync finishes quickly. Set it to `83645688`, the block of the first USDC.e transfer on Somnia, to index the full history.

## Somnia Testnet

To index a contract on Somnia Testnet, use chain ID `50312` and set the HyperSync URL in `config.yaml`.

```yaml
chains:
  - id: 50312 # Somnia Testnet
    hypersync_config:
      url: https://50312.hypersync.xyz
    start_block: 0 # replace with your contract's deployment block
    contracts:
      - name: USDCe
        address: "0xYourTestnetContractAddress"
```

## Learn more

- [Envio docs](https://docs.envio.dev/docs/HyperIndex/overview)
- [Somnia on Envio](https://envio.dev/chains/somnia)
- [Deploy to Envio Cloud](https://docs.envio.dev/docs/HyperIndex/hosted-service)
- [Migrate from a subgraph](https://docs.envio.dev/docs/HyperIndex/migration-guide)
- [Envio Discord](https://discord.gg/envio)
