import { GluegunCommand } from 'gluegun'
import { DesktopManager } from '../utils/desktop-manager'

// Simple 3x5 letter patterns (1 = window, 0 = empty)
const LETTER_PATTERNS: { [key: string]: number[][] } = {
  H: [
    [1, 0, 1],
    [1, 0, 1],
    [1, 1, 1],
    [1, 0, 1],
    [1, 0, 1],
  ],
  I: [
    [1, 1, 1],
    [0, 1, 0],
    [0, 1, 0],
    [0, 1, 0],
    [1, 1, 1],
  ],
  O: [
    [1, 1, 1],
    [1, 0, 1],
    [1, 0, 1],
    [1, 0, 1],
    [1, 1, 1],
  ],
  L: [
    [1, 0, 0],
    [1, 0, 0],
    [1, 0, 0],
    [1, 0, 0],
    [1, 1, 1],
  ],
  A: [
    [0, 1, 0],
    [1, 0, 1],
    [1, 1, 1],
    [1, 0, 1],
    [1, 0, 1],
  ],
  ' ': [
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0],
  ],
}

const command: GluegunCommand = {
  name: 'word',
  alias: ['w'],
  description: 'Arrange desktop icons to spell out a word',
  run: async (toolbox) => {
    const { parameters, print } = toolbox
    const dm = new DesktopManager()

    const word = parameters.first?.toUpperCase()

    if (!word) {
      print.error('Usage: mycli word <text>')
      print.info('Example: mycli word HELLO')
      print.info(`Available letters: ${Object.keys(LETTER_PATTERNS).filter(k => k !== ' ').join(', ')}`)
      return
    }

    // Check if all letters are available
    for (const char of word) {
      if (!LETTER_PATTERNS[char]) {
        print.error(`Letter "${char}" is not available yet`)
        print.info(`Available letters: ${Object.keys(LETTER_PATTERNS).filter(k => k !== ' ').join(', ')}`)
        return
      }
    }

    print.info(`🔤 Spelling out: ${word}`)

    try {
      const items = await dm.getDesktopItems()
      const bounds = await dm.getDesktopBounds()

      // Calculate positions for each icon
      const positions = dm.getWordPositions(word, bounds, LETTER_PATTERNS)

      if (positions.length > items.length) {
        print.warning(`⚠️  Need ${positions.length} icons but only ${items.length} items on desktop`)
        print.info('Add more files/folders to your desktop or use a shorter word')
      }

      const itemsToUse = Math.min(positions.length, items.length)
      print.info(`📐 Positioning ${itemsToUse} icons...`)

      let successCount = 0
      for (let i = 0; i < itemsToUse; i++) {
        const success = await dm.setIconPosition(items[i], positions[i].x, positions[i].y)
        if (success) {
          successCount++
          print.success(`✓ ${items[i]}`)
        } else {
          print.error(`✗ ${items[i]} (not found)`)
        }
      }

      print.info('')
      print.success(`✅ Positioned ${successCount} icons to spell "${word}"`)
    } catch (error) {
      print.error('✗ Failed to arrange icons')
      print.error(error.message)
    }
  },
}

module.exports = command
