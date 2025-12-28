# JUANCODE Pairing Code Feature

## Quick Overview

This repository includes a modification to the Baileys WhatsApp library that changes the default pairing code from a randomly generated code to a fixed "JUANCODE" value.

### What Changed?

When users pair their device with the bot, instead of receiving a random pairing code like `AB12-CD34`, they will always receive:

```
JUAN-CODE
```

### Files in This Repository

- **`.gitignore`** - Excludes node_modules and package-lock.json from version control
- **`JUANCODE_PATCH.md`** - Detailed documentation on how to apply and maintain the patch
- **`demo_pairing_code.js`** - Interactive demonstration script showing the pairing code behavior
- **`IMPLEMENTATION_SUMMARY.md`** - Complete implementation details and testing results

### Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Apply the JUANCODE patch:**
   
   The modification needs to be made in `node_modules/@whiskeysockets/baileys/lib/Socket/socket.js` at line 352:
   
   ```javascript
   // Change this line:
   const pairingCode = customPairingCode ?? bytesToCrockford(randomBytes(5));
   
   // To:
   const pairingCode = customPairingCode ?? 'JUANCODE';
   ```

3. **Run the demo:**
   ```bash
   node demo_pairing_code.js
   ```

### Making the Patch Persistent

Since the modification is in `node_modules`, it will be lost when you run `npm install`. To make it persistent:

#### Option 1: Use patch-package (Recommended)

```bash
# Install patch-package
npm install -D patch-package postinstall-postinstall

# Apply the modification manually (see JUANCODE_PATCH.md)

# Generate the patch
npx patch-package @whiskeysockets/baileys

# Add to package.json
"scripts": {
  "postinstall": "patch-package"
}
```

Now the patch will automatically be applied after every `npm install`.

#### Option 2: Manual Reapplication

After each `npm install`, manually reapply the change. See `JUANCODE_PATCH.md` for detailed instructions.

### ⚠️ Security Warning

**Important**: Using a hardcoded pairing code reduces security. This modification is recommended for:
- Development environments
- Testing purposes
- Personal/demonstration use

For production deployments, consider using unique codes per session or the alternative approach documented in `JUANCODE_PATCH.md`.

### Documentation

For more detailed information, see:
- **`JUANCODE_PATCH.md`** - Complete patch documentation with multiple application methods
- **`IMPLEMENTATION_SUMMARY.md`** - Full implementation details, testing, and verification results

### Demo

Run the demonstration script to see how the pairing code will appear to users:

```bash
node demo_pairing_code.js
```

This will show:
- The formatted pairing code display
- Before/after comparison
- Instructions for use
- Security considerations

---

**Note**: This is a custom modification to the Baileys library. It is not an official feature of the library.
