import { sticker } from '../lib/sticker.js'
import uploadFile from '../lib/uploadFile.js'
import uploadImage from '../lib/uploadImage.js'
import { webp2png } from '../lib/webp2mp4.js'

let handler = async (m, { conn, args }) => {
let stiker = false
let userId = m.sender
let packstickers = global.db.data.users[userId] || {}
let texto1 = packstickers.text1 || global.packsticker
let texto2 = packstickers.text2 || global.packsticker2
try {
let q = m.quoted ? m.quoted : m
let mime = (q.msg || q).mimetype || q.mediaType || ''
let txt = args.join(' ')
if (/webp|image|video/g.test(mime) && q.download) {
if (/video/.test(mime) && (q.msg || q).seconds > 16)
return conn.reply(m.chat, '✯ 𝑬𝒍 𝒗𝒊𝒅𝒆𝒐 𝒏𝒐 𝒑𝒖𝒆𝒅𝒆 𝒅𝒖𝒓𝒂𝒓 𝒎𝒂́𝒔 𝒅𝒆 *𝟏𝟓 𝒔𝒆𝒈𝒖𝒏𝒅𝒐𝒔*', m)
let buffer = await q.download()
await m.react('🕓')
let marca = txt ? txt.split(/[\u2022|]/).map(part => part.trim()) : [texto1, texto2]
stiker = await sticker(buffer, false, marca[0], marca[1])
} else if (args[0] && isUrl(args[0])) {
let buffer = await sticker(false, args[0], texto1, texto2)
stiker = buffer
} else {
return conn.reply(m.chat, "🔥 `𝖯𝖮𝖱 𝖥𝖠𝖵𝖮𝖱，𝖤𝖭𝖵𝖨𝖠 𝖴𝖭𝖠 𝖨𝖬𝖠𝖦𝖤𝖭 𝖮 𝖵𝖨𝖣𝖤𝖮 𝖯𝖠𝖱𝖠 𝖧𝖠𝖢𝖤𝖱 𝖴𝖭 𝖲𝖳𝖨𝖪𝖤𝖱.`", m, rcanal)
}} catch (e) {
await conn.reply(m.chat, '⚠︎ Ocurrió un Error: ' + e.message, m)
await m.react('✖️')
} finally {
if (stiker) {
conn.sendFile(m.chat, stiker, 'sticker.webp', '', m)
await m.react('✅')
}}}

handler.help = ['sticker']
handler.tags = ['sticker']
handler.command = ['s', 'sticker']

export default handler

const isUrl = (text) => {
return text.match(new RegExp(/https?:\/\/(www\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_+.~#?&//=]*)(jpe?g|gif|png)/, 'gi'))
}
