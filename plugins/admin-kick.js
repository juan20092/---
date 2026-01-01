let handler = async (m, { conn, participants, usedPrefix, command, isROwner }) => {
	
let kickte = `_🔥 𝑀𝑒𝑛𝑐𝑖𝑜𝑛𝑎 𝑎𝑙 𝑢𝑠𝑢𝑎𝑟𝑖𝑜 𝑞𝑢𝑒 𝑞𝑢𝑖𝑒𝑟𝑒𝑠 𝑠𝑒 𝑙𝑎𝑟𝑔𝑢𝑒._`

if (!m.mentionedJid[0] && !m.quoted) return m.reply(kickte, m.chat, { mentions: conn.parseMention(kickte)}) 
let user = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted.sender
let owr = m.chat.split`-`[0]
await conn.groupParticipantsUpdate(m.chat, [user], 'remove')
m.reply(`🥾 𝘜𝘚𝘜𝘈𝘙𝘐𝘖 𝘌𝘟𝘗𝘜𝘓𝘚𝘈𝘋𝘖 𝘋𝘌𝘓 𝘎𝘙𝘜𝘗𝘖.`)
}

handler.help = ['kick @user']
handler.tags = ['group']
handler.command = ['kick', 'expulsar', 'eliminar'] 
handler.admin = true
handler.group = true
handler.botAdmin = true

export default handler
