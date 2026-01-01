let handler = async (m, { conn }) => {
  const user = m.mentionedJid?.[0] 
            || m.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0] 
            || m.quoted?.sender;

  if (!user) {
    await conn.sendMessage(m.chat, { 
      text: '🔥 *𝑅𝑒𝑠𝑝𝑜𝑛𝑑𝑒 𝑜 𝑚𝑒𝑛𝑐𝑖𝑜𝑛𝑎 𝐴𝑙 𝑢𝑠𝑢𝑎𝑟𝑖𝑜 𝑞𝑢𝑒 𝑑𝑒𝑠𝑒𝑎𝑠 𝑑𝑒𝑔𝑟𝑎𝑑𝑎𝑟*.', 
      contextInfo: { stanzaId: m.key.id, participant: m.sender, quotedMessage: m.message } 
    });
    await conn.sendMessage(m.chat, { react: { text: '🔥', key: m.key } });
    return;
  }

  try {
    const metadata = await conn.groupMetadata(m.chat);
    const admins = metadata.participants.filter(p => p.admin !== null).map(p => p.id);

    if (!admins.includes(user)) {
      await conn.sendMessage(m.chat, { 
        text: '🚫 *𝖤𝗌𝗍𝖾 𝗎𝗌𝗎𝖺𝗋𝗂𝗈 𝗇𝗈 𝖾𝗌 𝖺𝖽𝗆𝗂𝗇*.', 
        contextInfo: { stanzaId: m.key.id, participant: m.sender, quotedMessage: m.message } 
      });
      await conn.sendMessage(m.chat, { react: { text: '🔥', key: m.key } });
      return;
    }

    await conn.groupParticipantsUpdate(m.chat, [user], 'demote');
    await conn.sendMessage(m.chat, { react: { text: '✅', key: m.key } });
  } catch (e) {
    console.error(e);
  }
};

handler.customPrefix = /^\.?demote/i;
handler.command = new RegExp();
handler.group = true;
handler.admin = true;
export default handler;
