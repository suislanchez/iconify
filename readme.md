# 🖥️ Desktop Icon Manager CLI

A powerful command-line tool for arranging your macOS desktop icons (files and folders) in any configuration you want!

## Features

- **Corner positioning** - Snap desktop icons to any corner of your screen
- **Grid layout** - Automatically arrange all desktop icons in a smart grid
- **Word spelling** - Arrange desktop icons to spell out words (the coolest feature!)
- **Item listing** - See all items on your desktop

## Installation

```bash
cd mycli
yarn install
yarn link
```

Now you can use `mycli` from anywhere!

## Commands

### List Desktop Items
```bash
mycli list
# or
mycli ls
```

See all files and folders on your Desktop.

### Corner Positioning
```bash
mycli corner <position> <app-name>
# or
mycli c <position> <app-name>
```

**Positions:**
- `tl` - Top Left
- `tr` - Top Right
- `bl` - Bottom Left
- `br` - Bottom Right

**Examples:**
```bash
mycli corner tl mycli              # Move mycli folder to top-left
mycli corner tr "My Documents"     # Move My Documents to top-right
mycli c bl project                 # Move project folder to bottom-left
```

### Grid Layout
```bash
mycli grid [item1] [item2] ...
# or
mycli g
```

Arrange desktop icons in an optimal grid layout. If no items are specified, arranges all desktop items.

**Examples:**
```bash
mycli grid                        # Arrange all desktop icons
mycli grid folder1 folder2 file1  # Arrange specific items
```

### Word Spelling
```bash
mycli word <text>
# or
mycli w <text>
```

Arrange your desktop icons to spell out words! This is the most unique feature - your icons will be positioned to form letters.

**Available letters:** H, I, O, L, A

**Examples:**
```bash
mycli word HELLO    # Spell HELLO with your desktop icons
mycli word HI       # Quick greeting
mycli w ALOHA       # Use the shorthand
mycli w I           # Single letter
```

> **Note:** You need enough items on your desktop to spell the word. The CLI will tell you how many items are required.

## How It Works

This CLI uses AppleScript to control desktop icon positions via Finder. It's completely safe and only moves icons - it doesn't delete or modify your files in any way.

## Requirements

- macOS
- Node.js & Yarn
- Finder access (works out of the box, no special permissions needed)

## Development

```bash
yarn test        # Run tests
yarn format      # Format code
yarn build       # Build for distribution
```

## Tips

1. **Item Names:** Use the exact item name as shown in `mycli list`. For items with spaces, use quotes or escape them.

2. **Multiple Monitors:** Works on your primary desktop.

3. **Hidden Files:** Only visible desktop items are moved.

4. **Safety:** The CLI only moves icons - your files remain safe and unchanged.

## Examples Session

```bash
# See what's on your desktop
mycli list

# Organize your desktop
mycli corner tl mycli
mycli corner tr Documents
mycli corner bl Projects

# Grid layout for everything
mycli grid

# Have some fun!
mycli word HI
mycli word HELLO
```

## Future Ideas

- Custom positions with exact coordinates
- Complete alphabet for word spelling
- Multi-monitor support
- Save/load desktop layouts
- Smooth animations when moving icons
- Pattern creation (shapes, logos, etc.)
- Icon sorting by type, date, or size

## License

MIT

---

Built with [Gluegun](https://github.com/infinitered/gluegun) 🔫

