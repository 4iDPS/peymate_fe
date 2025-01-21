# Peymate Frontend

## Pre requisit

- Node : 20.0
- React: 18.3.1
- pnpm : 9.15.4

## Quick Start

Follow the steps to start the project:

- `pnpm install` - Install dependencies
- `pnpm run dev` - Run frontend on local development
- `pnpm run build` - Build for production

## DFX Installation

Refer to the [DFX installation guide](https://internetcomputer.org/docs/current/developer-docs/getting-started/install).

1. Open a terminal.
2. Install IC SDK:
   ```sh
   ssh -ci "$(curl -fsSL https://internetcomputer.org/install.sh)"
   ```
3. Verify the installation:
   ```sh
   dfx --version
   ```

## Start DFX

    dfx start --clean --background

## Deployment

Run the following instruction and deploy resprecly ( defined in [Makefile](./Makefile)).

| Deploy to  | Command                          |
| ---------- | -------------------------------- |
| Local      | `make deploy network=local`      |
| Playground | `make deploy network=playground` |
| Mainet     | `make deploy network=ic`         |

## Useful Reference:

| Link                                                                                                    | Description                     |
| ------------------------------------------------------------------------------------------------------- | ------------------------------- |
| [Frontend Setup](https://peymate.atlassian.net/wiki/x/JAIM)                                             | How to start and deploy locally |
| [ENV Setup](https://peymate.atlassian.net/wiki/spaces/KB/pages/2162705/ENV+setup#Frontend---peymate_fe) | .env reference                  |
| [Miniapp Debug](https://docs.ton.org/v3/guidelines/dapps/tma/guidelines/testing-apps)                   | Testing Mini Apps               |
