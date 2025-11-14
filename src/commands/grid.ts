import { GluegunCommand } from 'gluegun'
import { DesktopManager } from '../utils/desktop-manager'

const command: GluegunCommand = {
  name: 'grid',
  alias: ['g'],
  description: 'Arrange desktop icons in a grid layout',
  run: async (toolbox) => {
    const { parameters, print } = toolbox
    const dm = new DesktopManager()

    const itemNames = parameters.array

    print.info('🎯 Arranging desktop icons in grid layout...')

    try {
      let items: string[]

      if (itemNames.length > 0) {
        items = itemNames
      } else {
        print.info('🖥️  Getting all desktop items...')
        items = await dm.getDesktopItems()
      }

      if (items.length === 0) {
        print.warning('No items to arrange')
        return
      }

      print.info(`📐 Arranging ${items.length} icons...`)
      const bounds = await dm.getDesktopBounds()

      let successCount = 0
      for (let i = 0; i < items.length; i++) {
        const item = items[i]
        const position = dm.getGridPosition(i, items.length, bounds)
        const success = await dm.setIconPosition(item, position.x, position.y)

        if (success) {
          successCount++
          print.success(`✓ ${item}`)
        } else {
          print.error(`✗ ${item} (not found)`)
        }
      }

      print.info('')
      print.success(`✅ Arranged ${successCount}/${items.length} icons`)
    } catch (error) {
      print.error('✗ Failed to arrange icons')
      print.error(error.message)
    }
  },
}

module.exports = command
