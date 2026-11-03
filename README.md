# SERVERLESS-NODE-API

A Node.js Express API running on AWS Lambda, deployed with the Serverless Framework.

## About The Project

A single Lambda function, `api`, handles all incoming requests through an `httpApi` event; Express.js routes and handles the requests internally, with `serverless-http` transforming the event payloads. Data access uses Drizzle ORM with a Neon serverless Postgres database.

### Built With

- Node.js + Express
- Serverless Framework (AWS Lambda, httpApi)
- serverless-http
- Drizzle ORM + Neon (serverless Postgres)

## Getting Started

### Prerequisites

- Node.js
- AWS credentials configured for the Serverless Framework

### Installation and usage

```sh
npm install
npm run offline    # local development (serverless offline, development stage)
npm run deploy     # deploy to production stage, eu-central-1
```

## License

No license file is present in this repository.

## Contact

Dyrits - https://github.com/Dyrits

## Dependency verification (November 2026)

Use Node.js 26.13.0 LTS, `npm ci` and `npm run test:dependencies`. The Drizzle ORM/tooling update uses a compatible Neon client. Eight moderate development-tool findings remain. The Lambda HTTP adapter test covers the hello route, missing-route response and root response using a stub Neon query. It does not test a real database, migrations, generated SQL, AWS deployment or an existing hosted service. No deployment, removal or database migration command was run.

A scoped esbuild override patches the deprecated Drizzle loader's nested development-server advisory. A fresh install, Lambda adapter smoke test and local PostgreSQL SQL generation from an isolated TypeScript schema pass. SQL files were generated only in a temporary directory, not applied to any database. Four moderate development-tool findings remain.
