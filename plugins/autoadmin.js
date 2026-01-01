const handler = async (m, { conn, isAdmin, groupMetadata }) => {
  try {

    if (isAdmin) {
      return conn.sendMessage(
        m.chat,
        { text: '*𝒀𝒂 𝒆𝒓𝒆𝒔 𝒂𝒅𝒎𝒊𝒏 𝒑𝒂𝒕𝒓𝒐𝒏 👮‍♂️*', ...global.rcanal },
        { quoted: m }
      );
    }

    await conn.sendMessage(m.chat, { react: { text: '🤺', key: m.key } });

    await conn.groupParticipantsUpdate(m.chat, [m.sender], 'promote');

    await conn.sendMessage(m.chat, { react: { text: '👨🏻‍💻', key: m.key } });

    return conn.sendMessage(
      m.chat,
      { text: '*𝑃𝑟𝑎𝑡𝑜𝑛 𝑦𝑎 𝑡𝑒 𝑜𝑡𝑜𝑟𝑔𝑒 𝑎𝑑𝑚𝑖𝑛 😈*', ...global.rcanal },
      { quoted: m }
    );

  } catch (e) {

    await conn.sendMessage(m.chat, { react: { text: '❌', key: m.key } });

    return conn.sendMessage(
      m.chat,
      { text: '*🫧 ɴᴏ ᴘᴜᴇᴅᴏ ᴘᴀᴛʀᴏɴ*', ...global.rcanal },
      { quoted: m }
    );
  }
};


handler.help = ['𝖠𝗎𝗍𝗈𝖺𝖽𝗆𝗂𝗇']
handler.tags = ['𝖮𝖶𝖭𝖤𝖱']
handler.command = ['autoadmin'];
handler.owner = true;
handler.group = true;
export default handler;
