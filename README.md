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

   Navigate to the frontend directory and install dependencies:
   ```bash
   cd frontend
   pnpm install
   ```

## Starting the Development Server

1. Navigate to the frontend directory:
   ```bash
   cd frontend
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

**Note:** The root `frontend/` directory is a standalone setup that doesn't require Internet Computer dependencies. This is the recommended way to start developing the application.

### Option 2: Using the Build Template (For IC Integration)

If you need Internet Computer integration features:

Navigate to the build-template directory:
```bash
cd build-template
```

Start the development server:
```bash
pnpm start
```

This will start the Vite development server on port 3000. Open your browser to `http://localhost:3000`.

### Option 3: Using the Setup Script (Full IC Setup)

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

## Development Commands

### Build Commands

- **Build for production**:
  ```bash
  cd frontend
  pnpm build
  ```

### Code Quality

All code quality commands work from the `frontend/` directory:

- **Type checking**:
  ```bash
  cd frontend
  pnpm typescript-check
  ```

- **Linting**:
  ```bash
  cd frontend
  pnpm lint
  ```

- **Fix linting issues**:
  ```bash
  cd frontend
  pnpm lint:fix
  ```

- **Format code**:
  ```bash
  cd frontend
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
- **State Management**: React Context
- **HTTP Client**: TanStack Query
- **Package Manager**: pnpm

## Troubleshooting

### Port Already in Use

If port 3000 is already in use, you can specify a different port:
```bash
cd frontend
pnpm start -- --port 3001
```


### Module Resolution Issues

If you encounter module resolution errors:
1. Clear node_modules and reinstall:
   ```bash
   cd frontend
   rm -rf node_modules pnpm-lock.yaml
   pnpm install
   ```

2. Ensure you're using the correct Node.js version (>= 16.0.0)

3. If using the root `frontend/` directory, make sure you're in that directory when running commands, not in the project root

## Browser Support

This application is designed to work on modern browsers with support for:
- ES6+ JavaScript features
- React 19
- CSS Grid and Flexbox

## License

## Contributing

