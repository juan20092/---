import fetch from 'node-fetch';

const handler = async (m, { conn, participants, isAdmin, isOwner, text }) => {
  if (!m.isGroup) return m.reply('🚫 𝑬𝒔𝒕𝒆 𝒄𝒐𝒎𝒂𝒏𝒅𝒐 𝒔𝒐𝒍𝒐 𝒇𝒖𝒏𝒄𝒊𝒐𝒏𝒂 𝒆𝒏 𝒈𝒓𝒖𝒑𝒐𝒔.\n> 𝕵𝑖𝑟𝑒𝑛 𝐵𝑜𝑡 🔥');
  if (!(isAdmin || isOwner)) return m.reply('👮 𝐸𝑠𝑡𝑒 𝑐𝑜𝑚𝑎𝑛𝑑𝑜 𝑒𝑠 𝑆𝑂𝐿𝑂 𝑝𝑎𝑟𝑎 ᴀᴅᴍɪɴs 𝑑𝑒𝑙 𝑔𝑟𝑢𝑝𝑜.');

  // 1. Definir el mensaje del usuario o el predeterminado
  const mensaje = text || '!  MENCION GENERAL  !';
  const nombreGrupo = m.metadata?.subject || 'Grupo';
  
  let pp;
  try {
    pp = await conn.profilePictureUrl(m.sender, 'image');
  } catch {
    pp = 'https://qu.ax/STmI.png'; 
  }
  const pperfil = await (await fetch(pp)).buffer();

  // 2. CONSTRUCCIÓN DEL TEXTO (Se incluye la variable 'mensaje' aquí)
  let texto = ` *${mensaje}*\n\n`; // <--- AQUÍ SE AGREGA EL MENSAJE
  texto += `*╭〔 ɪɴғᴏ ᴅᴇʟ ɢʀᴜᴘᴏ 〕╮*\n` +
         `*│* 🏰 *ᴏʀɪɢᴇɴ:* ${nombreGrupo}\n` +
         `*│* 👥 *ɪɴᴅᴇx:* ${participants.length} Usuarios\n` +
         `*╰───────────╯*\n\n`;

  texto += `*┌〔 ʟɪsᴛᴀ ᴅᴇ ᴏʙᴊᴇᴛɪᴠᴏs 〕┐*\n`;
  
  const menciones = participants.map(p => `*◈* @${p.id.split('@')[0]}`).join('\n');
  
  texto += menciones;
  texto += `\n*└───────────┘*\n\n`;

  const fkontak = {
    key: {
      participants: '0@s.whatsapp.net',
      remoteJid: 'status@broadcast',
      fromMe: false,
      id: '𝕵𝑰𝑹𝑬𝑵 𝕭𝑶𝑻'
    },
    message: {
      locationMessage: {
        name: 'Hola, Soy 𝕵𝑰𝑹𝑬𝑵 𝕭𝑶𝑻',
        jpegThumbnail: pperfil,
        vcard: `BEGIN:VCARD\nVERSION:3.0\nN:Meliodas;;;;\nFN:Meliodas\nORG:Boar Hat\nTITLE:Demon King\nitem1.TEL;waid=0000000000:+0 000-000-0000\nitem1.X-ABLabel:Oficial\nX-WA-BIZ-DESCRIPTION:Comandante de los Siete Pecados Capitales\nX-WA-BIZ-NAME:Meliodas\nEND:VCARD`
      }
    },
    participant: '0@s.whatsapp.net'
  };

  await conn.sendMessage(m.chat, {
    text: texto,
    mentions: participants.map(p => p.id)
  }, { quoted: fkontak });
};

handler.help = ['todos'];
handler.customPrefix = /^(\.todos|todos)(\s|$)/i;
handler.tags = ['group'];
handler.command = new RegExp();
handler.group = true;

export default handler;
