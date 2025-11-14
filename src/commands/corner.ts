import { GluegunCommand } from 'gluegun'
import { DesktopManager } from '../utils/desktop-manager'

const command: GluegunCommand = {
  name: 'corner',
  alias: ['c'],
  description: 'Position desktop icons in screen corners',
  run: async (toolbox) => {
    const { parameters, print } = toolbox
    const dm = new DesktopManager()

    const position = parameters.first as 'tl' | 'tr' | 'bl' | 'br'
    const restArgs = parameters.array.slice(1)

    if (!position || restArgs.length === 0) {
      print.error('Usage: mycli corner <position> <item-name> [item2] [item3]...')
      print.info('Positions: tl (top-left), tr (top-right), bl (bottom-left), br (bottom-right)')
      print.info('Example: mycli corner tl mycli')
      return
    }

    if (!['tl', 'tr', 'bl', 'br'].includes(position)) {
      print.error('Invalid position. Use: tl, tr, bl, or br')
      return
    }

    try {
      const bounds = await dm.getDesktopBounds()
      let successCount = 0

      for (let i = 0; i < restArgs.length; i++) {
        const itemName = restArgs[i]
        const iconPosition = dm.getCornerPosition(position, bounds, i)
        const success = await dm.setIconPosition(itemName, iconPosition.x, iconPosition.y)

        if (success) {
          successCount++
          print.success(`✓ Moved ${itemName} to ${position.toUpperCase()}`)
        } else {
          print.error(`✗ Could not find ${itemName} on desktop`)
        }
      }

      print.info('')
      print.success(`✅ Moved ${successCount}/${restArgs.length} icons`)
    } catch (error) {
      print.error('✗ Failed to move icons')
      print.error(error.message)
    }
  },
}

module.exports = command
