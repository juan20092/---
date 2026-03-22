# JUANCODE Pairing Code Patch

## ⚠️ SECURITY WARNING
**This patch sets a hardcoded pairing code which reduces security.** The original implementation generates a random code for each pairing request, which is more secure. This modification should only be used for:
- Development/testing purposes
- Demonstration environments
- Scenarios where you understand and accept the security implications

**For production use, it's strongly recommended to keep the random code generation or use unique custom codes per session.**

## Description
This patch changes the default pairing code from a random generated code to "JUANCODE" in the Baileys WhatsApp library.

## File Modified
`node_modules/@whiskeysockets/baileys/lib/Socket/socket.js`

## Changes Made

### Line 352
**Before:**
```javascript
const pairingCode = customPairingCode ?? bytesToCrockford(randomBytes(5));
```

**After:**
```javascript
const pairingCode = customPairingCode ?? 'JUANCODE';
```

## Impact
- When `requestPairingCode(phoneNumber)` is called without a custom pairing code parameter, it will now return "JUANCODE" instead of a random 8-character code
- The pairing code will be displayed to users as "JUAN-CODE" (formatted with dashes)
- Custom pairing codes can still be provided as the second parameter to override this default

## How to Apply (Recommended Methods)

### Method 1: Using patch-package (Recommended)
This method ensures the patch persists across `npm install`:

```bash
# Install patch-package
npm install -D patch-package postinstall-postinstall

# Make the change to the file as described above
# Edit: node_modules/@whiskeysockets/baileys/lib/Socket/socket.js
# (use your preferred text editor: nano, vim, code, notepad++, etc.)

# Create a patch
npx patch-package @whiskeysockets/baileys

# Add to package.json scripts
"scripts": {
  "postinstall": "patch-package"
}
```

### Method 2: Manual Application
After running `npm install`, make the following change:

```bash
# Edit the file using your preferred text editor
# File: node_modules/@whiskeysockets/baileys/lib/Socket/socket.js

# Find line 352 and change:
const pairingCode = customPairingCode ?? bytesToCrockford(randomBytes(5));

# To:
const pairingCode = customPairingCode ?? 'JUANCODE';
```

### Method 3: Fork the Library
For a more permanent solution, consider forking the @whiskeysockets/baileys repository and maintaining your own version.

## Note
Since this modifies a file in `node_modules`, the change will need to be reapplied after running `npm install` or `npm update`. Consider using patch-package (Method 1 above) to automate this.

## Alternative: Using Custom Pairing Code Per Request
Instead of modifying the library, you can pass a custom code when calling the function:

```javascript
// In your code (e.g., index.js)
let codeBot = await conn.requestPairingCode(addNumber, 'JUANCODE')
```

This approach:
- ✅ Doesn't require modifying node_modules
- ✅ Allows different codes for different sessions
- ✅ Is more maintainable
- ✅ Survives npm installs
