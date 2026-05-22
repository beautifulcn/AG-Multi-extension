# Project Renaming to `ag-multi` and Version Upgrade to 3.0.0

This plan outlines the steps to rename the project from `antigravity-hub` to `ag-multi`, upgrade the version to 3.0.0, and compile the plugin.

## User Review Required
- The extension ID will change from `antigravity-hub` to `ag-multi`. This affects command IDs, view IDs, and setting keys.
- Existing settings or state stored under `antigravity-hub.*` might not be automatically migrated unless specifically handled (not requested, assuming clean break for 3.0).

## Proposed Changes

### Core Identity and Configuration

#### [package.json](file:///E:/Users/freeking/source/repos/AG%20Multi-extension/package.json)
- Update `"name": "antigravity-hub"` to `"name": "ag-multi"`.
- Update `"version": "0.2.0"` to `"version": "3.0.0"`.
- Update all `contributes` sections:
    - Commands: Rename `antigravity-hub.*` to `ag-multi.*`.
    - Views Containers: Rename activity bar ID `antigravity-hub` to `ag-multi`.
    - Views: Rename view ID `antigravity-hub.accountsView` to `ag-multi.accountsView`.
    - Configuration: Rename `antigravityHub.*` properties to `agMulti.*`.

#### [src/core/constants/app.constants.ts](file:///E:/Users/freeking/source/repos/AG%20Multi-extension/src/core/constants/app.constants.ts)
- Update `EXTENSION_ID` to `'ag-multi'`.
- Update `EXTENSION_PREFIX` to `'ag-multi'`.

---

### Source Code References
I will use `multi_replace_file_content` to update all occurrences of `antigravity-hub` (lowercase, kebab-case) to `ag-multi` in the following files:
- [src/extension.ts](file:///E:/Users/freeking/source/repos/AG%20Multi-extension/src/extension.ts)
- [src/presentation/providers/accounts-webview.provider.ts](file:///E:/Users/freeking/source/repos/AG%20Multi-extension/src/presentation/providers/accounts-webview.provider.ts)
- [src/presentation/providers/status-bar.provider.ts](file:///E:/Users/freeking/source/repos/AG%20Multi-extension/src/presentation/providers/status-bar.provider.ts)
- [package.nls.json](file:///E:/Users/freeking/source/repos/AG%20Multi-extension/package.nls.json)
- [package.nls.zh-cn.json](file:///E:/Users/freeking/source/repos/AG%20Multi-extension/package.nls.zh-cn.json)

---

### Documentation

#### [README.md](file:///E:/Users/freeking/source/repos/AG%20Multi-extension/README.md)
- Update the installation instruction step 4 to refer to `ag-multi-3.0.0.vsix`.
- Add a new entry in the "版本记录" (Version History) section for `3.0.0` with the renaming note.
- Replace any other occurrences of `antigravity-hub`.

---

### Build and Packaging
- Run `npm run build` to generate the updated `dist/`.
- Run `npm run package` to generate the `ag-multi-3.0.0.vsix` file.

## Verification Plan

### Automated Tests
- N/A (Project lacks test scripts).

### Manual Verification
- Verify that `package.json` has the new name and version.
- Verify `dist/extension.js` contains the new strings `ag-multi`.
- Verify the generation of `ag-multi-3.0.0.vsix`.
- Check that all command registrations in `src/extension.ts` match the new names in `package.json`.
