import { GluegunCommand } from 'gluegun'
import { DesktopManager } from '../utils/desktop-manager'

const command: GluegunCommand = {
  name: 'list',
  alias: ['ls'],
  description: 'List all desktop items',
  run: async (toolbox) => {
    const { print } = toolbox
    const dm = new DesktopManager()

    const spinner = print.spin('Getting desktop items...')

    try {
      const items = await dm.getDesktopItems()
      spinner.stop()

      print.info('🖥️  Desktop Items:')
      print.info('')
      items.forEach((item, index) => {
        print.info(`  ${index + 1}. ${item}`)
      })
      print.info('')
      print.success(`Total: ${items.length} items`)
    } catch (error) {
      spinner.fail('✗ Failed to get desktop items')
      print.error(error.message)
    }
  },
}

module.exports = command
