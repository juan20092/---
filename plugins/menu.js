import moment from 'moment-timezone'

const handler = async (m, { conn, usedPrefix }) => {
  try {
    // Datos previos necesarios (puedes declarar/obtener arriba si no existen en tu contexto)
    let userId = m.mentionedJid && m.mentionedJid[0] ? m.mentionedJid[0] : m.sender
    let userData = global.db?.data?.users?.[userId] || {}
    let exp = userData.exp || 0
    let coins = userData.coin || 0
    let level = userData.level || 0
    let rango = userData.role || "Sin rango"
    let name = await conn.getName(userId)

    let uptime = clockString(process.uptime() * 1000)
    let totalreg = Object.keys(global.db?.data?.users || {}).length
    let totalCommands = Object.keys(global.plugins || {}).length

    let fechaObj = new Date()
    let zona = 'America/Lima'
    let hora = new Date().toLocaleTimeString('es-PE', { timeZone: zona })
    let fecha = fechaObj.toLocaleDateString('es-PE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: zona })
    let dia = fechaObj.toLocaleDateString('es-PE', { weekday: 'long', timeZone: zona })

    // Puedes cambiar estos videos por los de tu preferencia o los que usas normalmente.
    const videos = [
      'https://cdn.russellxz.click/9d546d53.mp4',
    ]
    let video = videos[Math.floor(Math.random() * videos.length)]

    // banner, botname, dev, channelRD son variables que deben existir en tu contexto/bot principal
    // Si no existen, puedes sustituirlas, inicializarlas aquí o arriba, o poner valores por defecto

    let menuText =  `╔════⚡════╗
   🔥 𝐉 𝐈 𝐑 𝐄 𝐍  -  𝐁 𝐎 𝐓 🔥
  💥 𝐅𝐮𝐞𝐫𝐳𝐚 𝐬𝐢𝐧 𝐥𝐢́𝐦𝐢𝐭𝐞𝐬 💥
╚════⚡════╝
         ▄︻デ══━一⁠

╭──────────╮
     💥🫧 𝐶𝑂𝑀𝐴𝑁𝐷𝑂𝑆
      𝐷𝐼𝑆𝑃𝑂𝑁𝐼𝐵𝐿𝐸𝑆 💥🫧
╰──────────╯

・✧「 📊 𝗜𝗡𝗙𝗢 𝗕𝗢𝗧 」
┃
✩  ꯭🌐˙⋆｡.𝗼𝘄𝗻𝗲𝗿
✩  ꯭📖˙⋆｡.𝗺𝗲𝗻𝘂
✩  ꯭🏓˙⋆｡.𝗽𝗶𝗻𝗴
✩  ꯭⏱️˙⋆｡.𝗿𝘂𝗻𝘁𝗶𝗺𝗲
✩  ꯭📮˙⋆｡.𝗿𝗲𝗽𝗼𝗿𝘁𝗮𝗿
┃
✧・―・―・―・―・✧

・✧「 🏘️ 𝗚𝗥𝗨𝗣𝗢 」
┃
✩  ꯭🔗˙⋆｡.𝗹𝗶𝗻𝗸
✩  ꯭👢˙⋆｡.𝗸𝗶𝗰𝗸 @𝘂𝘀𝗲𝗿
✩  ꯭🔇˙⋆｡.𝗺𝘂𝘁𝗲
✩  ꯭🔊˙⋆｡.𝘂𝗻𝗺𝘂𝘁𝗲
✩  ꯭📢˙⋆｡𝘁𝗼𝗱𝗼𝘀
✩  ꯭✅˙⋆｡.𝘀𝗲𝘁𝗻𝗮𝗺𝗲
✩  ꯭🕒˙⋆｡.𝗵𝗼𝗿𝗮𝗿𝗶𝗼
✩  ꯭🤐˙⋆｡𝗡
✩  ꯭🥶˙⋆｡.𝘀𝗲𝘁𝗻𝗮𝗺𝗲𝗯𝗼𝘁
✩  ꯭🔒˙⋆｡.𝗴𝗿𝘂𝗽𝗼 𝗰𝗲𝗿𝗿𝗮𝗿
✩  ꯭🔓˙⋆｡.𝗴𝗿𝘂𝗽𝗼 𝗮𝗯𝗿𝗶𝗿
✩  ꯭⬆️˙⋆｡.promote 
✩  ꯭⬇️˙⋆｡.𝗱𝗲𝗺𝗼𝘁𝗲
✩  ꯭💥˙⋆｡.𝗱𝗲𝗹
┃
✧・―・―・―・―・✧

・✧「 ⬇️ 𝗗𝗘𝗦𝗖𝗔𝗥𝗚𝗔𝗦 」
┃
✩  ꯭🎶˙⋆｡.𝗽𝗹𝗮𝘆 
✩  ꯭🎶˙⋆｡.𝘀𝗽𝗼𝘁𝗶𝗳𝘆 
┃
✧・―・―・―・―・✧

・✧「 💥 𝗖𝗥 𝗕𝗢𝗧 」
┃
✩  ꯭🤖˙⋆｡.𝗮𝘂𝘁𝗼𝗮𝗱𝗺𝗶𝗻
✩  ꯭🔄˙⋆｡.𝗿𝗲𝗶𝗻𝗶𝗰𝗶𝗮𝗿
✩  ꯭👑˙⋆｡.𝗰𝗿𝗲𝗮𝗱𝗼𝗿
✩  ꯭🚮˙⋆｡.𝗸𝗶𝗰𝗸𝗮𝗹𝗹
┃
✧・―・―・―・―・✧

・✧「 ⚙️ 𝗘𝗦𝗧𝗔𝗗𝗢 𝗕𝗢𝗧 」
┃
✩  ꯭🟢˙⋆｡.𝗼𝗻
✩  ꯭🔴˙⋆｡.𝗼𝗳𝗳
┃
✧・―・―・―・―・✧

・✧「 🎭 𝗗𝗜𝗩𝗘𝗥𝗦𝗜𝗢𝗡 」
┃
✩  ꯭🌈˙⋆｡ .𝗴𝗮𝘆 @𝘁𝗮𝗴
✩  ꯭🌈˙⋆｡.𝗹𝗲𝘀𝗯𝗶𝗮𝗻𝗮
✩  ꯭🐒˙⋆｡.𝗽𝗮𝗷𝗲𝗿𝗼 @𝘁𝗮𝗴
✩  ꯭😈˙⋆｡.𝗽𝘂𝘁𝗼 @𝘁𝗮𝗴
✩  ꯭😈˙⋆｡.𝗽𝘂𝘁𝗮 @𝘁𝗮𝗴
✩  ꯭🦾˙⋆｡.𝗺𝗮𝗻𝗰𝗼 @𝘁𝗮𝗴
✩  ꯭🦾˙⋆｡.𝗺𝗮𝗻𝗰𝗮 @𝘁𝗮𝗴
✩  ꯭💄˙⋆｡.𝗽𝗿𝗼𝘀𝘁𝗶𝘁𝘂𝘁𝗮 
✩  ꯭😈˙⋆｡.𝗳𝗼𝗹𝗹𝗮𝗿
✩  ꯭😈˙⋆｡.𝗽𝗲𝗻𝗲𝘁𝗿𝗮𝗿
✩  ꯭🦾˙⋆｡.4vs4
┃
✧・―・―・―・―・✧

・✧「 🎨 𝗦𝗧𝗜𝗖𝗞𝗘𝗥𝗦 」
┃
✩  ꯭💬˙⋆｡ .𝗾𝗰 <𝘁𝗲𝘅𝘁𝗼>
✩  ꯭🖌️˙⋆｡ .𝘀
✩  ꯭🎭˙⋆｡ .𝗯𝗿𝗮𝘁 <𝘁𝗲𝘅𝘁𝗼>
┃
✧・―・―・―・―・✧

╭──────────╮
 🎭 𝑪𝑹𝑬𝑨𝑫𝑶 𝑷𝑶𝑹 𝑱𝑼𝑨𝑵       
          💌 𝑪𝑶𝑵𝑻𝑨𝑪𝑻𝑶:
          𝟓𝟕𝟑𝟐𝟐𝟑𝟕𝟎𝟐𝟎𝟒𝟗
╰──────────╯`
    await m.react('🔥')

    await conn.sendMessage(
      m.chat,
      {
        video: { url: video },
        caption: menuText,
        gifPlayback: true,
        gifAttribution: 0,
        contextInfo: {
          mentionedJid: [m.sender],
          isForwarded: true,
          forwardingScore: 999,
          forwardedNewsletterMessageInfo: {
            newsletterJid: typeof channelRD !== 'undefined' ? channelRD.id : '',
            serverMessageId: 100,
            newsletterName: typeof channelRD !== 'undefined' ? channelRD.name : ''
          },
          externalAdReply: {
            title: typeof botname !== 'undefined' ? botname : '',
            body: typeof dev !== 'undefined' ? dev : '',
            thumbnailUrl: typeof banner !== 'undefined' ? banner : '',
            mediaType: 1,
            renderLargerThumbnail: true
          }
        }
      },
      { quoted: m }
    )

  } catch (e) {
    console.error(e)
    await conn.sendMessage(m.chat, {
      text: `✘ Error al enviar el menú: ${e.message}`,
      mentions: [m.sender]
    }, { quoted: m })
  }
}

handler.customPrefix = /^\.?(menu|menuall)$/i
handler.command = new RegExp
export default handler

function clockString(ms) {
  let seconds = Math.floor((ms / 1000) % 60)
  let minutes = Math.floor((ms / (1000 * 60)) % 60)
  let hours = Math.floor((ms / (1000 * 60 * 60)) % 24)
  return `${hours}h ${minutes}m ${seconds}s`
}
