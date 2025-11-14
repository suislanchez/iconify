import { system } from 'gluegun'

export interface WindowPosition {
  x: number
  y: number
  width: number
  height: number
}

export interface ScreenDimensions {
  width: number
  height: number
}

export class WindowManager {
  async getScreenSize(): Promise<ScreenDimensions> {
    const script = `
      tell application "Finder"
        set screenBounds to bounds of window of desktop
        return item 3 of screenBounds & "," & item 4 of screenBounds
      end tell
    `
    const result = await system.run(`osascript -e '${script}'`)
    const [width, height] = result.split(',').map((n) => parseInt(n.trim()))
    return { width, height }
  }

  async listRunningApps(): Promise<string[]> {
    const script = `
      tell application "System Events"
        get name of every application process whose background only is false
      end tell
    `
    const result = await system.run(`osascript -e '${script}'`)
    return result.split(', ').map((app) => app.trim())
  }

  async moveWindow(
    appName: string,
    position: WindowPosition
  ): Promise<boolean> {
    const { x, y, width, height } = position
    const script = `
      tell application "System Events"
        tell process "${appName}"
          if exists window 1 then
            set position of window 1 to {${x}, ${y}}
            set size of window 1 to {${width}, ${height}}
            return true
          else
            return false
          end if
        end tell
      end tell
    `
    try {
      await system.run(`osascript -e '${script}'`)
      return true
    } catch (error) {
      return false
    }
  }

  async getCornerPosition(
    corner: 'tl' | 'tr' | 'bl' | 'br',
    screenSize: ScreenDimensions
  ): Promise<WindowPosition> {
    const width = Math.floor(screenSize.width / 2)
    const height = Math.floor(screenSize.height / 2)

    const positions = {
      tl: { x: 0, y: 0, width, height },
      tr: { x: width, y: 0, width, height },
      bl: { x: 0, y: height, width, height },
      br: { x: width, y: height, width, height },
    }

    return positions[corner]
  }

  async getGridPosition(
    index: number,
    totalWindows: number,
    screenSize: ScreenDimensions
  ): Promise<WindowPosition> {
    // Calculate optimal grid layout
    const cols = Math.ceil(Math.sqrt(totalWindows))
    const rows = Math.ceil(totalWindows / cols)

    const row = Math.floor(index / cols)
    const col = index % cols

    const width = Math.floor(screenSize.width / cols)
    const height = Math.floor(screenSize.height / rows)

    return {
      x: col * width,
      y: row * height,
      width,
      height,
    }
  }
}
