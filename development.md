# ENIDE Language Extension — Development

## Commands

### Compile
Compiles the TypeScript source into JavaScript.
```bash
npm run compile
```

### Package
Bundles the extension into a `.vsix` file.
```bash
vsce package
```

### Install locally
Installs the packaged extension into VS Code.
```bash
code --install-extension enide-0.0.1.vsix
```

> After installing, restart VS Code and open any `.nd` file to test.