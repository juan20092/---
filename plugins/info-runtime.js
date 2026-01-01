import fetch from 'node-fetch' // Asegúrate de tener instalada esta dependencia

let handler = async (m, { conn, usedPrefix, command }) => {
    // Definimos una imagen por defecto para evitar errores de variable no definida
    let icons = 'https://qu.ax/STmI.png' 
    
    let pp;
    try {
        pp = await conn.profilePictureUrl(m.sender, 'image')
    } catch (e) {
        pp = icons // Si falla, usamos la de por defecto
    }

    // Convertimos la imagen de perfil a Buffer
    let pperfil = await (await fetch(pp)).buffer()

    let uptime = process.uptime()
    let runtime = `*${global.packname || 'Jiren Bot'}*\n\n*☁️ Tiempo activo:* \`${rTime(uptime)}\``

    await conn.reply(m.chat, runtime, m, {
        contextInfo: {
            externalAdReply: {
                mediaUrl: false,
                mediaType: 1,
                description: 'Sistema de Tiempo Real',
                title: global.packname || '𝕵𝑰𝑹𝑬𝑵 𝕭𝑶𝑻',
                body: '𝕵𝑰𝑹𝑬𝑵 𝕭𝑶𝑻',
                renderLargerThumbnail: false,
                thumbnail: pperfil, // Usamos el buffer aquí
            }
        }
    })
}

handler.help = ['runtime']
handler.tags = ['main']
handler.command = /^(uptime|runtime)$/i

export default handler

function rTime(seconds) {
    seconds = Number(seconds);
    var d = Math.floor(seconds / (3600 * 24));
    var h = Math.floor((seconds % (3600 * 24)) / 3600);
    var m = Math.floor((seconds % 3600) / 60);
    var s = Math.floor(seconds % 60);

    var dDisplay = d > 0 ? d + (d == 1 ? " día, " : " días, ") : "";
    var hDisplay = h > 0 ? h + (h == 1 ? " hora, " : " horas, ") : "";
    var mDisplay = m > 0 ? m + (m == 1 ? " minuto, " : " minutos, ") : "";
    var sDisplay = s > 0 ? s + (s == 1 ? " segundo" : " segundos") : "";
    return dDisplay + hDisplay + mDisplay + sDisplay;
}
