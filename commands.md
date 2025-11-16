# Commands Reference

This file contains all commands you need to work with the Traffic Light composition project.

## Table of Contents

- [Installation](#installation)
- [Development](#development)
- [Building](#building)
- [Testing](#testing)
- [Code Quality](#code-quality)
- [Git Workflow](#git-workflow)
- [Troubleshooting](#troubleshooting)

## Installation

Install all project dependencies:

```bash
npm install
```

This installs React, TypeScript, Vite, Jest, and all other required dependencies.

## Development

Start the development server:

```bash
npm run dev
```

This starts the Vite development server on `http://localhost:5173`. Open this URL in your browser to see the application.

The dev server supports:
- Hot Module Replacement (HMR) for instant updates
- TypeScript compilation
- Fast refresh for React components

## Building

Build the project for production:

```bash
npm run build
```

This command:
1. Runs TypeScript type checking (`tsc -b`)
2. Builds the production bundle with Vite (`vite build`)
3. Outputs optimized files to `client/dist/`

Preview the production build locally:

```bash
npm run preview
```

This serves the built files from `client/dist/` so you can test the production build.

## Testing

Run all tests:

```bash
npm run test
```

Run tests in watch mode (re-runs on file changes):

```bash
npm run test:watch
```

Tests are located in `client/src/__tests__/` and use Jest with React Testing Library. Tests use fake timers to avoid waiting for actual durations.

## Code Quality

### Type Checking

Check TypeScript types without building:

```bash
npm run typecheck
```

This runs `tsc --noEmit` to verify all types are correct without generating output files.

### Linting

Check code for linting errors:

```bash
npm run lint
```

This runs ESLint to check for code quality issues and potential bugs.

### Formatting

Format all code files:

```bash
npm run format
```

This runs Prettier to format all `.ts`, `.tsx`, `.js`, `.jsx`, `.json`, `.css`, and `.md` files.

Check if files are formatted correctly (without modifying them):

```bash
npm run format:check
```

This is useful in CI/CD pipelines to ensure code is properly formatted.

## Git Workflow

### Initial Setup

If this is a new repository:

```bash
git init
git add .
git commit -m "feat: initial traffic light composition setup"
```

### Feature Development

Create a feature branch:

```bash
git checkout -b feature/traffic-light-implementation
```

Make your changes, then commit:

```bash
git add .
git commit -m "feat: implement traffic light with useEffect and timers"
```

Push to remote:

```bash
git push origin feature/traffic-light-implementation
```

### Before Committing

Always run these commands before committing:

```bash
npm run format
npm run lint
npm run typecheck
npm run test
```

This ensures your code is properly formatted, passes linting, has no type errors, and all tests pass.

## Troubleshooting

### npm install fails

**Problem**: Installation fails with errors

**Solution**:
```bash
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

### Port 5173 already in use

**Problem**: `npm run dev` fails because port 5173 is already in use

**Solution**: 
- Stop the process using port 5173, or
- Change the port in `vite.config.ts`:
  ```ts
  server: {
    port: 5174, // or any other available port
  }
  ```

### TypeScript errors

**Problem**: `npm run typecheck` shows type errors

**Solution**:
- Ensure all props are properly typed
- Check that interfaces match the expected shape
- Verify imports are correct
- Run `npm run typecheck` to see detailed error messages

### Tests fail

**Problem**: `npm run test` shows failing tests

**Solution**:
- Run `npm run test:watch` to see which tests fail
- Check test expectations match your implementation
- Ensure `useEffect` cleanup is working
- Verify timer transitions are correct
- Make sure fake timers are set up in tests

### Linting errors

**Problem**: `npm run lint` shows errors

**Solution**:
- Run `npm run format` to auto-fix formatting issues
- Fix any remaining linting errors manually
- Check ESLint configuration in `eslint.config.js`

### Build fails

**Problem**: `npm run build` fails

**Solution**:
- First run `npm run typecheck` to identify type errors
- Fix all TypeScript errors
- Ensure all imports are correct
- Check that all required files exist

### Timer not working

**Problem**: Traffic light doesn't transition colors

**Solution**:
- Verify `useEffect` depends on `currentColor`
- Check that `setTimeout` is being called
- Ensure cleanup function isn't clearing timer too early
- Verify config object has correct structure

### Memory leak warnings

**Problem**: Console shows warnings about memory leaks

**Solution**:
- Ensure `useEffect` returns a cleanup function
- Make sure cleanup calls `clearTimeout(timerId)`
- Verify timer ID is stored in a variable before setTimeout

---

## Quick Reference

### Most Common Commands

```bash
# Start development
npm run dev

# Run tests
npm run test

# Check code quality
npm run lint
npm run typecheck
npm run format

# Build for production
npm run build
```

### Before Pushing Code

```bash
npm run format
npm run lint
npm run typecheck
npm run test
```

---

_For more details, see the README.md file._

