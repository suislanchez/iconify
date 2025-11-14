import { GluegunCommand } from 'gluegun'

const command: GluegunCommand = {
  name: 'mycli',
  run: async (toolbox) => {
    const { print } = toolbox

    print.info('🖥️  Desktop Icon Manager CLI')
    print.info('')
    print.info('Arrange your desktop files and folders in any configuration!')
    print.info('')
    print.info('Commands:')
    print.info('  corner (c)  - Position icons in a corner')
    print.info('  grid (g)    - Arrange icons in a grid')
    print.info('  word (w)    - Spell out words with icons')
    print.info('  list (ls)   - List desktop items')
    print.info('')
    print.info('Examples:')
    print.info('  mycli corner tl mycli     # Move mycli folder to top-left')
    print.info('  mycli grid                # Arrange all desktop icons in grid')
    print.info('  mycli word HELLO          # Spell "HELLO" with your files')
    print.info('  mycli list                # Show desktop items')
    print.info('')
    print.info('Run "mycli help" for more info')
  },
}

module.exports = command
