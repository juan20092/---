import PhoneNumber from 'awesome-phonenumber';
import chalk from 'chalk';
import { watchFile } from 'fs';

const terminalImage = global.opts['img'] ? require('terminal-image') : '';
const urlRegex = (await import('url-regex-safe')).default({ strict: false });

// ═══════════════════════════════════════════════════
//  UTILIDADES
// ═══════════════════════════════════════════════════

const formatBytes = (bytes) => {
    if (!bytes) return { size: '0', unit: 'B' };
    const k = 1000;
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return {
        size: (bytes / Math.pow(k, i)).toFixed(1),
        unit: sizes[i]
    };
};

const getMessageType = (m) => {
    if (!m.mtype) return 'Unknown';
    return m.mtype
        .replace(/message$/i, '')
        .replace('audio', m.msg?.ptt ? 'PTT' : 'Audio')
        .replace(/^./, char => char.toUpperCase());
};

const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
    const secs = (seconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
};

// ═══════════════════════════════════════════════════
//  FUNCIÓN PRINCIPAL
// ═══════════════════════════════════════════════════

export default async function (m, conn = { user: {} }) {
    if (m.sender === conn.user?.jid) return;

    // ────────────────────────────────────────────────
    // INFO BÁSICA
    // ────────────────────────────────────────────────
    
    const senderName = await conn.getName(m.sender);
    const senderPhone = PhoneNumber(`+${m.sender.replace('@s.whatsapp.net', '')}`).getNumber('international');
    const sender = `${senderPhone}${senderName ? ` ~${senderName}` : ''}`;
    
    const chatName = await conn.getName(m.chat);
    const chatInfo = chatName ? (m.isGroup ? `📱 ${chatName}` : `💬 ${chatName}`) : '❓ Unknown';
    
    const botPhone = PhoneNumber(`+${conn.user?.jid?.replace('@s.whatsapp.net', '')}`).getNumber('international');
    const botName = conn.user?.name || 'Bot';
    
    const timestamp = new Date().toLocaleString('es-ES', { 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit',
        hour12: false
    });

    // ────────────────────────────────────────────────
    // IMAGEN
    // ────────────────────────────────────────────────
    
    let img;
    try {
        if (global.opts['img'] && /sticker|image/gi.test(m.mtype)) {
            img = await terminalImage.buffer(await m.download());
        }
    } catch (e) {
        console.error(chalk.red('Error cargando imagen:'), e);
    }

    // ────────────────────────────────────────────────
    // ARCHIVO & USUARIO
    // ────────────────────────────────────────────────
    
    const filesize = m.msg?.vcard?.length 
        || m.msg?.fileLength?.low 
        || m.msg?.fileLength 
        || m.msg?.axolotlSenderKeyDistributionMessage?.length 
        || m.text?.length 
        || 0;
    
    const { size, unit } = formatBytes(filesize);
    const user = global.db.data.users?.[m.sender];
    const msgType = getMessageType(m);

    // ────────────────────────────────────────────────
    // HEADER ESTILIZADO
    // ────────────────────────────────────────────────
    
    const divider = chalk.gray('─'.repeat(50));
    const header = [
        '',
        chalk.bold.bgMagenta.white(` ⚡ ${botName} `) + chalk.gray(` │ ${botPhone} │ ${timestamp} `),
        divider,
        chalk.cyan('┌─ ') + chalk.bold('MENSAJE'),
        chalk.cyan('│ ') + chalk.yellow('Tipo     : ') + chalk.white(msgType),
        chalk.cyan('│ ') + chalk.yellow('Stub     : ') + chalk.white(m.messageStubType || 'N/A'),
        chalk.cyan('│ ') + chalk.yellow('Tamaño   : ') + chalk.green(filesize) + chalk.gray(` (${size} ${unit})`),
        '',
        chalk.cyan('┌─ ') + chalk.bold('REMITENTE'),
        chalk.cyan('│ ') + chalk.yellow('Usuario  : ') + chalk.white(sender),
        chalk.cyan('│ ') + chalk.yellow('XP       : ') + chalk.blue(m.exp || 0) + (user ? chalk.gray(` │ Exp: ${user.exp} │ Límite: ${user.limit} │ Nivel: ${user.level}`) : ''),
        '',
        chalk.cyan('┌─ ') + chalk.bold('CHAT'),
        chalk.cyan('│ ') + chalk.yellow('Destino  : ') + chalk.white(chatInfo),
        divider
    ].join('\n');

    console.log(header);

    // ────────────────────────────────────────────────
    // IMAGEN (SI EXISTE)
    // ────────────────────────────────────────────────
    
    if (img) {
        console.log(chalk.cyan('│ ') + chalk.bold('PREVIEW:'));
        console.log(img.trimEnd());
        console.log(divider);
    }

    // ────────────────────────────────────────────────
    // PROCESAR TEXTO
    // ────────────────────────────────────────────────
    
    if (typeof m.text === 'string' && m.text) {
        let log = m.text.replace(/\u200e+/g, '');
        
        const mdRegex = /(?<=(?:^|[\s\n])\S?)(?:([*_~])(.+?)\1|```((?:.||[\n\r])+?)```)(?=\S?(?:[\s\n]|$))/g;
        const mdFormat = (depth = 4) => (_, type, text, monospace) => {
            const styles = { '_': 'italic', '*': 'bold', '~': 'strikethrough' };
            text = text || monospace;
            return !styles[type] || depth < 1 
                ? text 
                : chalk[styles[type]](text.replace(mdRegex, mdFormat(depth - 1)));
        };

        if (log.length < 4096) {
            log = log.replace(urlRegex, (url, i, text) => {
                const end = url.length + i;
                const standalone = i === 0 || end === text.length || 
                    (/^\s$/.test(text[end]) && /^\s$/.test(text[i - 1]));
                return standalone ? chalk.cyan.underline(url) : url;
            });
        }

        log = log.replace(mdRegex, mdFormat(4));

        if (m.mentionedJid) {
            for (const jid of m.mentionedJid) {
                const username = jid.split('@')[0];
                const name = await conn.getName(jid);
                log = log.replace(`@${username}`, chalk.magenta.bold(`@${name}`));
            }
        }

        console.log(chalk.cyan('│ ') + chalk.bold('CONTENIDO:'));
        const textColor = m.error ? chalk.red : m.isCommand ? chalk.yellow : chalk.white;
        console.log(chalk.cyan('│ ') + textColor(log));
        console.log(divider);
    }

    // ────────────────────────────────────────────────
    // STUB PARAMETERS
    // ────────────────────────────────────────────────
    
    if (m.messageStubParameters?.length) {
        const params = m.messageStubParameters
            .map(jid => {
                const decoded = conn.decodeJid(jid);
                const name = conn.getName(decoded);
                const phone = PhoneNumber(`+${decoded.replace('@s.whatsapp.net', '')}`).getNumber('international');
                return name ? chalk.gray(`${phone} (${name})`) : '';
            })
            .filter(Boolean)
            .join(', ');
        
        if (params) {
            console.log(chalk.cyan('│ ') + chalk.yellow('Params   : ') + params);
            console.log(divider);
        }
    }

    // ────────────────────────────────────────────────
    // INFO ADICIONAL
    // ────────────────────────────────────────────────
    
    if (/document/i.test(m.mtype)) {
        const docName = m.msg?.fileName || m.msg?.displayName || 'Documento';
        console.log(chalk.cyan('│ ') + chalk.yellow('📄 Documento: ') + chalk.white(docName));
    } else if (/ContactsArray/i.test(m.mtype)) {
        console.log(chalk.cyan('│ ') + chalk.yellow('👥 Contactos múltiples'));
    } else if (/contact/i.test(m.mtype)) {
        const contactName = m.msg?.displayName || 'Contacto';
        console.log(chalk.cyan('│ ') + chalk.yellow('👤 Contacto: ') + chalk.white(contactName));
    } else if (/audio/i.test(m.mtype)) {
        const duration = formatDuration(m.msg?.seconds || 0);
        const audioIcon = m.msg?.ptt ? '🎤' : '🎵';
        const audioType = m.msg?.ptt ? 'PTT' : 'Audio';
        console.log(chalk.cyan('│ ') + chalk.yellow(`${audioIcon} ${audioType}: `) + chalk.white(duration));
    }

    console.log(chalk.gray('═'.repeat(50)) + '\n');
}

// ═══════════════════════════════════════════════════
//  AUTO-RELOAD
// ═══════════════════════════════════════════════════

const file = global.__filename(import.meta.url);
watchFile(file, () => {
    console.log(chalk.bold.yellow('⚡ Recargando:'), chalk.cyan('lib/print.js'));
});
