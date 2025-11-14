import { system } from 'gluegun'

export interface IconPosition {
  x: number
  y: number
}

export interface DesktopItem {
  name: string
  position: IconPosition
}

export class DesktopManager {
  async getDesktopItems(): Promise<string[]> {
    const script = `
      tell application "Finder"
        set desktopItems to name of every item of desktop
        set itemList to {}
        repeat with anItem in desktopItems
          set end of itemList to anItem as text
        end repeat
        return itemList
      end tell
    `
    const result = await system.run(`osascript -e '${script}'`)
    if (!result || result.trim() === '') {
      return []
    }
    return result.split(', ').map((item) => item.trim())
  }

  async getDesktopBounds(): Promise<{ width: number; height: number }> {
    const script = `tell application "Finder"
  set desktopBounds to bounds of window of desktop
  return ((item 3 of desktopBounds) as text) & "|" & ((item 4 of desktopBounds) as text)
end tell`
    
    const result = await system.run(`osascript <<'EOF'\n${script}\nEOF`)
    const parts = result.trim().split('|')
    const width = parseInt(parts[0])
    const height = parseInt(parts[1])
    
    if (isNaN(width) || isNaN(height)) {
      // Return reasonable defaults
      return { width: 1920, height: 1080 }
    }
    
    return { width, height }
  }

  async setIconPosition(itemName: string, x: number, y: number): Promise<boolean> {
    // Validate coordinates
    if (isNaN(x) || isNaN(y) || !isFinite(x) || !isFinite(y)) {
      return false
    }
    
    const xPos = Math.floor(x)
    const yPos = Math.floor(y)
    
    const script = `tell application "Finder"
  try
    set desktop position of item "${itemName}" of desktop to {${xPos}, ${yPos}}
    return "success"
  on error errMsg
    return "error: " & errMsg
  end try
end tell`
    
    try {
      const result = await system.run(`osascript <<'EOF'\n${script}\nEOF`)
      const success = result.trim() === 'success'
      return success
    } catch (error) {
      return false
    }
  }

  getCornerPosition(
    corner: 'tl' | 'tr' | 'bl' | 'br',
    bounds: { width: number; height: number },
    index: number = 0
  ): IconPosition {
    const margin = 20
    const iconSpacing = 100
    const offset = index * iconSpacing

    const positions = {
      tl: { x: margin, y: margin + offset },
      tr: { x: bounds.width - margin - 80, y: margin + offset },
      bl: { x: margin, y: bounds.height - margin - 80 - offset },
      br: { x: bounds.width - margin - 80, y: bounds.height - margin - 80 - offset },
    }

    return positions[corner]
  }

  getGridPosition(
    index: number,
    totalItems: number,
    bounds: { width: number; height: number }
  ): IconPosition {
    const margin = 50
    const iconWidth = 80
    const iconHeight = 80
    const spacing = 20

    const usableWidth = bounds.width - margin * 2

    const cols = Math.floor(usableWidth / (iconWidth + spacing))

    const row = Math.floor(index / cols)
    const col = index % cols

    return {
      x: margin + col * (iconWidth + spacing),
      y: margin + row * (iconHeight + spacing),
    }
  }

  getWordPositions(
    word: string,
    bounds: { width: number; height: number },
    letterPatterns: { [key: string]: number[][] }
  ): IconPosition[] {
    const positions: IconPosition[] = []
    const patterns = word.split('').map((char) => letterPatterns[char])
    
    if (!patterns.every(p => p)) {
      return []
    }

    const iconSize = 60
    const letterSpacing = 20
    
    // Calculate total width needed
    const totalWidth = patterns.reduce((sum, p) => sum + (p[0].length * iconSize) + letterSpacing, -letterSpacing)
    const height = 5 * iconSize

    // Center the word
    const startX = Math.max(50, (bounds.width - totalWidth) / 2)
    const startY = Math.max(50, (bounds.height - height) / 2)

    let xOffset = startX

    for (const pattern of patterns) {
      for (let row = 0; row < pattern.length; row++) {
        for (let col = 0; col < pattern[row].length; col++) {
          if (pattern[row][col] === 1) {
            positions.push({
              x: Math.floor(xOffset + col * iconSize),
              y: Math.floor(startY + row * iconSize),
            })
          }
        }
      }
      xOffset += pattern[0].length * iconSize + letterSpacing
    }

    return positions
  }
}
