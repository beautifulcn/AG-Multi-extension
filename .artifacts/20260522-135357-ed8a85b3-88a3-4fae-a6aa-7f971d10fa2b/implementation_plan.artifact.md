# Project Version Upgrade to 3.0.0

This plan outlines the steps to upgrade the project version to 3.0.0 and compile the plugin for the AG Multi extension project.

## User Review Required
- The version will be set to `3.0.0` following semantic versioning, based on the request to upgrade to "3.0".

## Proposed Changes

### Configuration and Documentation

#### [package.json](file:///E:/Users/freeking/source/repos/AG%20Multi-extension/package.json)
- Update `"version": "0.2.0"` to `"version": "3.0.0"`.

#### [README.md](file:///E:/Users/freeking/source/repos/AG%20Multi-extension/README.md)
- Update the installation instruction step 4 to refer to `antigravity-hub-3.0.0.vsix`.
- Add a new entry in the "版本记录" (Version History) section for `3.0.0`.

---

### Build and Packaging

#### Compile the project
- Run `npm run build` to generate the bundled JavaScript in `dist/`.

#### Package the extension
- Run `npm run package` to generate the `.vsix` file.

## Verification Plan

### Automated Tests
- N/A (The project lacks a test suite in the scripts).

### Manual Verification
- Check that the `dist/extension.js` file is updated.
- Verify the generation of `antigravity-hub-3.0.0.vsix` in the project root.
- Run `npm list --depth=0` to ensure no major issues with dependencies after potential `package-lock.json` update (if `npm install` is run).
