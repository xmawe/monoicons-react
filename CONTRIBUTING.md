# Monoicons React Package

This document contains instructions for building and publishing the monoicons-react package.

## Building the Package

1. Navigate to the package directory:

```bash
cd packages/monoicons-react
```

2. Install the dependencies:

```bash
npm install
```

3. Generate the icon components from the SVG files:

```bash
npm run generate
```

4. Build the package:

```bash
npm run build
```

The built package will be in the `dist` directory.

## Publishing to npm

1. Make sure you're logged in to npm:

```bash
npm login
```

2. Publish the package:

```bash
npm publish
```

If you want to test the package locally before publishing:

```bash
# Create a tarball
npm pack

# Install the tarball in another project
npm install /path/to/monoicons-react-0.1.0.tgz
```

## Development Workflow

1. Update the SVG files in the `icons` directory at the root of the repository.
2. Run `npm run generate` to convert the SVGs to React components.
3. Make any manual adjustments to the components if needed.
4. Build the package with `npm run build`.
5. Test the package locally.
6. Update the version in `package.json`.
7. Publish the package to npm.

## Package Structure

```
monoicons-react/
├── dist/            # Compiled output
├── src/
│   ├── icons/       # Generated icon components
│   ├── types.ts     # TypeScript types
│   └── index.ts     # Auto-generated exports
├── scripts/
│   └── generate-icons.js  # SVG to React component converter
├── package.json
├── tsconfig.json
├── rollup.config.js
└── README.md
```
