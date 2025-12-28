# JUANCODE Pairing Code Patch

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

## How to Apply
After running `npm install`, make the following change in the file:

```bash
# Open the file
nano node_modules/@whiskeysockets/baileys/lib/Socket/socket.js

# Find line 352 and change:
const pairingCode = customPairingCode ?? bytesToCrockford(randomBytes(5));

# To:
const pairingCode = customPairingCode ?? 'JUANCODE';
```

## Note
Since this modifies a file in `node_modules`, the change will need to be reapplied after running `npm install` or `npm update`. Consider using a post-install script or patch-package to automate this.
