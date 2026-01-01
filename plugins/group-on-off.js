let handler = async (m, { conn, usedPrefix, command, args, isOwner, isAdmin, isROwner }) => {
  // comandos que consideramos "ON"
  const onCommands = ['true', 'enable', 'on', '1', 'activar', 'encender']
  const offCommands = ['false', 'disable', 'off', '0', 'desactivar', 'apagar']
  const cmd = (command || '').toString().toLowerCase()
  let isEnable = onCommands.includes(cmd) // true si es un comando de activación

  let chat = global.db.data.chats[m.chat]
  let user = global.db.data.users[m.sender]
  let bot = global.db.data.settings[conn.user.jid] || {}
  let type = (args[0] || '').toLowerCase()
  let isAll = false, isUser = false

  // helper para comprobar permisos: en grupo -> admin OR owner ; en privado -> owner
  function requireAdminOrOwnerInGroup() {
    if (m.isGroup) {
      if (!(isAdmin || isOwner)) {
        global.dfail('admin', m, conn)
        throw false
      }
    } else {
      if (!isOwner) {
        global.dfail('group', m, conn)
        throw false
      }
    }
  }

  switch (type) {
    case 'welcome':
    case 'bv':
    case 'bienvenida':
      requireAdminOrOwnerInGroup()
      chat.welcome = isEnable
      break

    case 'antiprivate':
    case 'antiprivado':
    case 'antipriv':
      isAll = true
      if (!isOwner) {
        global.dfail('rowner', m, conn)
        throw false
      }
      bot.antiPrivate = isEnable
      break

    case 'restrict':
    case 'restringir':
      isAll = true
      if (!isOwner) {
        global.dfail('rowner', m, conn)
        throw false
      }
      bot.restrict = isEnable
      break

    case 'antibot':
    case 'antibots':
      // si es grupo -> admin OR owner ; si privado -> owner
      requireAdminOrOwnerInGroup()
      chat.antiBot = isEnable
      break

    case 'antisubbots':
    case 'antisub':
    case 'antisubot':
    case 'antibot2':
      requireAdminOrOwnerInGroup()
      chat.antiBot2 = isEnable
      break

    case 'antifake':
    case 'antifakes':
    case 'antiarabes':
    case 'antiarab':
      requireAdminOrOwnerInGroup()
      chat.onlyLatinos = isEnable
      break

    case 'nsfw':
    case 'modohorny':
      requireAdminOrOwnerInGroup()
      chat.nsfw = isEnable
      break

    case 'autoaceptar':
    case 'aceptarnuevos':
      // este comando SOLO funciona en grupos (según el original)
      if (m.isGroup) {
        if (!(isAdmin || isOwner)) {
          global.dfail('admin', m, conn)
          throw false
        }
        chat.autoaceptar = isEnable
      } else {
        global.dfail('group', m, conn)
        throw false
      }
      break

    case 'modoadmin':
    case 'soloadmin':
      requireAdminOrOwnerInGroup()
      chat.modoadmin = isEnable
      break

    case 'autoread':
    case 'autoleer':
    case 'autover':
      isAll = true
      if (!isROwner) {
        global.dfail('rowner', m, conn)
        throw false
      }
      global.opts['autoread'] = isEnable
      break

    case 'antiver':
    case 'antiocultar':
    case 'antiviewonce':
      requireAdminOrOwnerInGroup()
      chat.antiver = isEnable
      break

    case 'reaction':
    case 'reaccion':
    case 'emojis':
      requireAdminOrOwnerInGroup()
      chat.reaction = isEnable
      break

    case 'audios':
    case 'audiosbot':
    case 'botaudios':
      requireAdminOrOwnerInGroup()
      chat.audios = isEnable
      break

    case 'antispam':
    case 'antispamosos':
    case 'antiSpam':
      isAll = true
      if (!isOwner) {
        global.dfail('rowner', m, conn)
        throw false
      }
      bot.antiSpam = isEnable
      break

    case 'antidelete':
    case 'antieliminar':
    case 'delete':
      requireAdminOrOwnerInGroup()
      chat.delete = isEnable
      break

    case 'autobio':
    case 'status':
    case 'bio':
      isAll = true
      if (!isOwner) {
        global.dfail('rowner', m, conn)
        throw false
      }
      bot.autobio = isEnable
      break

    case 'jadibotmd':
    case 'serbot':
    case 'subbots':
      isAll = true
      if (!isOwner) {
        global.dfail('rowner', m, conn)
        throw false
      }
      bot.jadibotmd = isEnable
      break

    case 'detect':
    case 'configuraciones':
    case 'avisodegp':
      requireAdminOrOwnerInGroup()
      chat.detect = isEnable
      break

    case 'simi':
    case 'chatbot':
    case 'simsimi':
      requireAdminOrOwnerInGroup()
      chat.simi = isEnable
      break

    case 'document':
    case 'documento':
      isUser = true
      user.useDocument = isEnable
      break

    case 'antilink':
      requireAdminOrOwnerInGroup()
      chat.antiLink = isEnable
      break

    default:
      // mostrar ayuda si el comando no es un on/off conocido
      if (!onCommands.includes(cmd) && !offCommands.includes(cmd)) {
        return conn.reply(m.chat, `
\`𝗙𝘂𝗻𝗰𝗶𝗼𝗻𝗲𝘀 𝗗𝗶𝘀𝗽𝗼𝗻𝗶𝗯𝗹𝗲𝘀\`

*𝙰𝚍𝚖𝚒𝚗𝚒𝚜𝚝𝚛𝚊𝚍𝚘𝚛𝚎𝚜*

${usedPrefix + command} welcome 
${usedPrefix + command} antibot
${usedPrefix + command} antibot2
${usedPrefix + command} antiarabes
${usedPrefix + command} antilink
${usedPrefix + command} antiver
${usedPrefix + command} antidelete
${usedPrefix + command} nsfw
${usedPrefix + command} modoadmin
${usedPrefix + command} reaction
${usedPrefix + command} audios
${usedPrefix + command} detect
${usedPrefix + command} chatbot

*𝙳𝚎𝚟𝚎𝚕𝚘𝚙𝚎𝚛*

${usedPrefix + command} antispam
${usedPrefix + command} antiprivado
${usedPrefix + command} autoread
${usedPrefix + command} restrict
${usedPrefix + command} status
${usedPrefix + command} subbots`, fkontak)
      }
      throw false
  }

  conn.reply(m.chat, `☕ 𝖫𝖺 𝗈𝗉𝖼𝗂𝗈́𝗇 *${type}* 𝗌𝖾 *${isEnable ? 'activó' : 'desactivó'}* ${isAll ? '𝗉𝖺𝗋𝖺 𝖾𝗌𝗍𝖾 𝖡𝗈𝗍' : isUser ? '' : '𝗉𝖺𝗋𝖺 𝖾𝗌𝗍𝖾 𝖢𝗁𝖺𝗍'}`, fkontak)
}

handler.help = ['enable', 'disable']
handler.tags = ['nable', 'owner']
handler.command = ['enable', 'disable', 'on', 'off', '1', '0']

export default handler
