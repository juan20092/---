const handlerGay = async (m, { conn }) => {
  const targetJid = (m.mentionedJid && m.mentionedJid[0]) || m.sender;
  const targetName = await conn.getName?.(targetJid) || 'amigo';
  const messages = [
    "🦄 ᴅᴀs ᴘᴇɴᴀ ᴛᴏᴅᴏs ᴀǫᴜɪ ᴛᴇ ᴍɪʀᴀɴ ᴄᴏɴ ɢᴀʏsɪsᴍᴏ ɢᴀʏ ✨",
    "🦄 ᴄᴀᴅᴀ ᴅɪᴀ ᴍᴀs ɢᴀʏ",
    "🦄 ᴛᴇɴɪᴀ sᴇʀ ᴍᴀʀɪᴄᴏɴ"
  ];
  const text = `*◤ ─「 G A Y 」─ ◥*\n\n${targetName}, ${pickRandom(messages)}\n\n*◣ ─「 JIRENBOT 」─ ◢*`;
  conn.reply(m.chat, text, m);
};
handlerGay.help = ['gay'];
handlerGay.tags = ['fun'];
handlerGay.command = /^gay$/i;
export { handlerGay as default };

function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)];
}
