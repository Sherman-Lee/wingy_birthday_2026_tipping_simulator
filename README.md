# Wingy Birthday 2026 Tipping Screen Simulator

A mobile-first web application that simulates a restaurant tipping screen with interactive buttons and navigation between pages.

## Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js** (version >= 16.0.0)
- **pnpm** (version >= 7.0.0) - [Installation Guide](https://pnpm.io/installation)
- **dfx** (optional, only if using Internet Computer integration) - [Installation Guide](https://internetcomputer.org/docs/current/developer-docs/setup/install/)

## Project Structure

This project consists of:

- **frontend/**: React + TypeScript frontend application using Vite
- **backend/**: Motoko backend (optional Internet Computer integration)
- **build-template/**: Template structure with workspace configuration

## Installation

1. **Clone the repository** (if applicable):
   ```bash
   git clone <repository-url>
   cd wingy_birthday_2026_tipping_simulator
   ```

2. **Install dependencies**:

   From the project root, install all dependencies using pnpm:
   ```bash
   pnpm install
   ```

   Or navigate to the specific directory:
   ```bash
   cd build-template
   pnpm install
   ```

## Configuration

### Internet Computer (Optional)

If you plan to use Internet Computer features:

1. Make sure `dfx` is installed and running:
   ```bash
   dfx start
   ```

2. Create and configure canisters:
   ```bash
   dfx canister create backend
   dfx generate backend
   ```

3. Update the `build-template/src/frontend/env.json` file with your canister IDs after deployment:
   ```json
   {
     "backend_host": "http://127.0.0.1:4943",
     "backend_canister_id": "<your-canister-id>",
     "project_id": "<your-project-id>",
     "ii_derivation_origin": "<your-origin>"
   }
   ```

### Environment Variables

The application supports the following environment variables (set via `.env` file or environment):

- `DFX_NETWORK`: Set to `local` for local development, or leave unset for mainnet
- `II_URL`: Internet Identity URL (defaults based on network)
- `STORAGE_GATEWAY_URL`: Storage gateway URL (defaults to `https://blob.caffeine.ai`)

## Starting the Development Server

### Option 1: Using the Build Template (Recommended for IC Integration)

Navigate to the build-template directory:
```bash
cd build-template
```

Start the development server:
```bash
pnpm start
```

This will start the Vite development server on port 3000. Open your browser to `http://localhost:3000`.

### Option 2: Using the Setup Script (Full IC Setup)

For a complete setup with Internet Computer integration:
```bash
cd build-template/src/frontend
pnpm setup
```

This command will:
1. Install dependencies
2. Create the backend canister
3. Generate backend bindings
4. Deploy the canister

Then start the server:
```bash
pnpm start
```

### Option 3: Manual Frontend Start

If you prefer to work directly with the frontend:

1. Navigate to the frontend directory:
   ```bash
   cd build-template/src/frontend
   ```

2. Install dependencies (if not already done):
   ```bash
   pnpm install
   ```

3. Start the development server:
   ```bash
   pnpm start
   ```

The application will be available at `http://localhost:3000`.

## Development Commands

### Build Commands

- **Build for production**:
  ```bash
  cd build-template
  pnpm build
  ```

- **Build without backend bindings**:
  ```bash
  cd build-template/src/frontend
  pnpm build:skip-bindings
  ```

### Code Quality

- **Type checking**:
  ```bash
  cd build-template/src/frontend
  pnpm typescript-check
  ```

- **Linting**:
  ```bash
  cd build-template/src/frontend
  pnpm lint
  ```

- **Fix linting issues**:
  ```bash
  cd build-template/src/frontend
  pnpm lint:fix
  ```

- **Format code**:
  ```bash
  cd build-template/src/frontend
  pnpm format
  ```

## Features

- **Home Page**: Interactive tipping buttons (18%, 20%, 22%) with a hidden "Mystery %" button
- **Try Again Page**: Navigation option to return to the home page
- **YouTube Video Page**: Embedded video player for the mystery button
- **Mobile-First Design**: Optimized for touch devices with large, accessible buttons
- **Session State Management**: Button visibility persists during navigation within a session

## Technology Stack

- **Frontend Framework**: React 19 with TypeScript
- **Build Tool**: Vite 5
- **Routing**: TanStack Router
- **Styling**: Tailwind CSS
- **State Management**: Zustand, React Context
- **HTTP Client**: TanStack Query
- **Backend** (optional): Motoko on Internet Computer
- **Package Manager**: pnpm

## Troubleshooting

### Port Already in Use

If port 3000 is already in use, you can specify a different port:
```bash
cd build-template/src/frontend
pnpm start -- --port 3001
```

### dfx Command Not Found

If you encounter `dfx: command not found`, ensure you have the Internet Computer SDK installed:
- Visit [dfx installation guide](https://internetcomputer.org/docs/current/developer-docs/setup/install/)
- Or run without IC features if backend is not required

### Module Resolution Issues

If you encounter module resolution errors:
1. Clear node_modules and reinstall:
   ```bash
   rm -rf node_modules pnpm-lock.yaml
   pnpm install
   ```

2. Ensure you're using the correct Node.js version (>= 16.0.0)

## Browser Support

This application is designed to work on modern browsers with support for:
- ES6+ JavaScript features
- React 19
- CSS Grid and Flexbox

## License

## Contributing

