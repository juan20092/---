let handler = async (m, { conn }) => {
  const user = m.mentionedJid?.[0] 
            || m.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0] 
            || m.quoted?.sender;

  if (!user) {
    await conn.sendMessage(m.chat, { 
      text: '🔥*𝖯𝗈𝗋 𝖿𝖺𝗏𝗈𝗋 𝖱𝖾𝗌𝗉𝗈𝗇𝖽𝖾 𝗈 𝗆𝖾𝗇𝖼𝗂𝗈𝗇𝖺 𝖠𝗅 𝗎𝗌𝗎𝖺𝗋𝗂𝗈 𝗊𝗎𝖾 𝖽𝖾𝗌𝖾𝖺𝗌 𝗉𝗋𝗈𝗆𝗈𝗏𝖾𝗋*.', 
      contextInfo: { stanzaId: m.key.id, participant: m.sender, quotedMessage: m.message } 
    });
    await conn.sendMessage(m.chat, { react: { text: '👨🏻‍💻', key: m.key } });
    return;
  }

  try {
    const metadata = await conn.groupMetadata(m.chat);
    const admins = metadata.participants.filter(p => p.admin !== null).map(p => p.id);

    if (admins.includes(user)) {
      await conn.sendMessage(m.chat, { 
        text: '💥 *𝖤𝖲𝖳𝖤 𝖴𝖲𝖴𝖠𝖱𝖨𝖮 𝖸𝖠 𝖤𝖲 𝖠𝖣𝖬𝖨𝖭*.', 
        contextInfo: { stanzaId: m.key.id, participant: m.sender, quotedMessage: m.message } 
      });
      await conn.sendMessage(m.chat, { react: { text: '🧾', key: m.key } });
      return;
    }

    await conn.groupParticipantsUpdate(m.chat, [user], 'promote');
    await conn.sendMessage(m.chat, { react: { text: '✅', key: m.key } });
  } catch (e) {
    console.error(e);
  }
};

handler.customPrefix = /^\.?promote/i;
handler.command = new RegExp();
handler.group = true;
handler.admin = true;
export default handler;
