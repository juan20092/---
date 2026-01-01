/*♡❀˖⁺. ༶🐻✨Este bot es oficialmente  de Juan MD🔪♡⛓ ⋆˙⊹❀♡
*.°•*.♡ ️ッ Prohibido  editar los creditos ☁✧•. • °
☆ Creador @Mdjuan
˚ ༘♡ ·˚꒰Gracias por usar nuestra bot꒱ ₊˚ˑ༄

⁣╱╱┏╮╱╱╱╱╱╱╱╱╱╱
╱╱┃┃╱╱┳╱┓┳╭┛┳┓
▉━╯┗━╮┃╱┃┣┻╮┣╱
▉┈┈┈┈┃┻┛┛┻╱┗┗┛
▉╮┈┈┈┃▔▔▔▔▔▔▔▔
╱╰━━━╯
*/

import { watchFile, unwatchFile } from 'fs'
import chalk from 'chalk'
import { fileURLToPath } from 'url'

global.owner = [
'527732671011', 
'165043362652249',
''
] 
 
global.mods = []
global.prems = []

global.emoji = '🔥'
global.emoji2 = '🔥'
global.namebot = '𝐉𝐈𝐑𝐄𝐍 𝐁𝐎𝐓 🔥'
global.botname = '𝐉𝐈𝐑𝐄𝐍 𝐁𝐎𝐓 🔥'
global.banner = 'https://cdn.russellxz.click/addc9495.jpeg'
global.packname = '꡵ 𝕵𝑰𝑹𝑬𝑵 𝕭𝑶𝑻 ꡴'
global.author = '© 𝐂𝐫𝐞𝐚𝐝𝐨 𝐏𝐨𝐫 𝔍𝒖𝒂𝒏 𒀭'
global.sessions = 'Jirenbots'


const file = fileURLToPath(import.meta.url)
watchFile(file, () => {
unwatchFile(file)
console.log(chalk.redBright("Se actualizó el 'config.js'"))
import(`file://${file}?update=${Date.now()}`)
})
