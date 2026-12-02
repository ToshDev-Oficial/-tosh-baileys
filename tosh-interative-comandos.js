/*⊰༺⊱┈──╌浤 ᵗᵒˢʰ 浤╌──┈⊰༻⊱,
 -ˋˏ *༻Ⓣ༺ ˎˊᵗᵉᶜʰˋˏ ༻Ⓣ༺* ˎˊ-
         浤 🪽『Tosh Baileys V2』 🪽︎︎︎浤
*浤.° ══━━━༺Ⓣ༻━━━══ °.浤*
*᪥.◦,浤°.✽✦✽. 🍙 .✽✦✽.°浤,°.᪥* */
//༺ Baileys Tosh Interactive V2 ༻
const { default: makeWASocket, useMultiFileAuthState, makeInMemoryStore, DisconnectReason, WAGroupMetadata, relayWAMessage, MediaPathMap, mentionedJid, processTime, MediaType, Browser, MessageType, Presence, Mimetype, Browsers, delay, fetchLatestBaileysVersion, MessageRetryMap, extractGroupMetadata, generateWAMessageFromContent, proto, makeCacheableSignalKeyStore, downloadContentFromMessage, interactiveMessage,  prepareWAMessageMedia, generateWAMessageContent, generateWAMessage, sendInteractive, sendButtons, sendUrlButtons, sendCopyButtons, sendCallButtons, sendList, sendInteractiveList, sendRequestPhoneNumber, sendFooterOnly, quickReply, ctaUrl, ctaCopy, ctaCall, singleSelectButton, getButtonReplyId, getListReplyId, interactiveNodes, sendCarousel } = require("@tosh/baileys");




/*⊰༺⊱┈──╌浤 ᵗᵒˢʰ 浤╌──┈⊰༻⊱,
 -ˋˏ *༻Ⓣ༺ ˎˊᵗᵉᶜʰˋˏ ༻Ⓣ༺* ˎˊ-
   浤 🪽『switch commando』 🪽︎︎︎浤
*浤.° ══━━━༺Ⓣ༻━━━══ °.浤* 
*᪥.◦,浤°.✽✦✽. 🍙 .✽✦✽.°浤,°.᪥*    */
//switch(command){//início de cases

//botão lista 1
case 'teste1': {// ༺浤ᵗᵒˢʰ ᵗᵉᶜʰ浤༻
try {
const imagem = await imagemTosh(client);

await sendButtons(client, from, {
text: 'TESTE DE BOTÕES',
title: 'TOSH TECH',
footer: 'Tosh Dev Oficial',
imageMessage: imagem,
contextInfo: Toshcontexto,
buttons: [
{ id: `${prefix}ping`, displayText: 'PING' },
{ id: `${prefix}menu`, displayText: 'MENU' },
{ id: `${prefix}menudono`, displayText: 'DONO' }
],
quoted: info
});
} catch (e) {
console.log('ERRO TESTE1:', e);
await reply(String(e));
}
}
break;


//botão lista 2
case 'teste2': {// ༺浤ᵗᵒˢʰ ᵗᵉᶜʰ浤༻
try {
const imagemMenu = await prepareWAMessageMedia(
{ image: { url: logoslink.logo || menuImagem } },
{ upload: client.waUploadToServer }
);
await sendList(client, from, {
text: '⊰༺⊱┈──╌🎅🏻𝕸𝖊𝖓𝖚𝖘🎅🏻╌──┈⊰༻⊱\n\nEscolha uma categoria:',
title: 'TOSH TECH',
footer: 'Tosh Dev Oficial',
buttonText: 'ABRIR MENUS',
quoted: Tosh,
ai: true,
imageMessage: imagemMenu.imageMessage,
contextInfo: Toshcontexto,
sections: [{
title: 'CATEGORIAS',
rows: [
{ title: 'Menu Dono', id: `${prefix}menudono` },
{ title: 'Menu Admin', id: `${prefix}menuadm` },
{ title: 'Menu RPG', id: `${prefix}menurpg` },
{ title: 'Menu Premium', id: `${prefix}menupremium` },
{ title: 'Menu Logos', id: `${prefix}menulogos` },
{ title: 'Menu Downloads', id: `${prefix}menudownloads` },
{ title: 'Menu Rank', id: `${prefix}menurank` },
{ title: 'Menu Jogos', id: `${prefix}menudejogos` },
{ title: 'Menu Brincadeiras', id: `${prefix}menubrincadeira` },
{ title: 'Menu Membros', id: `${prefix}menumembros` },
{ title: 'Menu Animes', id: `${prefix}menuanimes` },
{ title: 'Menu Figurinhas', id: `${prefix}menufigurinhas` },
{ title: 'Menu Adulto', id: `${prefix}menuadulto` },
{ title: 'Menu Alterador', id: `${prefix}menualterador` },
{ title: 'Menu Completo', id: `${prefix}menu1` }
]
}]
});
} catch (e) {
console.log('ERRO TESTE2:', e);
await reply(String(e));
}
}
break;

//botão url
case 'teste3': {// ༺浤ᵗᵒˢʰ ᵗᵉᶜʰ浤༻
try {
const imagem = await imagemTosh(client);
await sendUrlButtons(client, from, {
text: 'ACESSE NOSSO CANAL',
title: 'TOSH TECH',
footer: 'Tosh Dev Oficial',
imageMessage: imagem,
contextInfo: Toshcontexto,
buttons: [
{
displayText: 'ABRIR SITE',
url: 'https://google.com'
}
],
quoted: info
});
} catch (e) {
console.log('ERRO URL:', e);
await reply(String(e));
}
}
break;

//botão call
case 'teste4': {// ༺浤ᵗᵒˢʰ ᵗᵉᶜʰ浤༻
try {
const imagem = await imagemTosh(client);
await sendCallButtons(client, from, {
text: 'CONTATO TOSH DEV',
title: 'TOSH TECH',
footer: 'Tosh Dev Oficial',
imageMessage: imagem,
contextInfo: Toshcontexto,
buttons: [
{
displayText: 'LIGAR AGORA',
phoneNumber: '5511961678844'
}
],
quoted: info
});
} catch (e) {
console.log('ERRO LIGAÇÃO:', e);
await reply(String(e));
}
}
break;

//botão carrocell 
case 'teste6': {// ༺浤ᵗᵒˢʰ ᵗᵉᶜʰ浤༻
try {
const fs = require('fs');
const path = require('path');
// CONFIGURAÇÃO INDIVIDUAL DOS CARDS
const cardsConfig = [
{
imagem: 'sua imagem aqui',
titulo: 'CARD 01',
subtitulo: 'TOSH TECH',
texto: 'Primeiro card do carousel.',
rodape: 'Tosh Dev Oficial',
botao: 'Selecionar 01',
id: 'tosh_card_01'
},//card 2
{
imagem: 'sua imagem aqui',
titulo: 'CARD 02',
subtitulo: 'Personalização',
texto: 'Tosh Dev Oficial',
rodape: 'Tosh Dev Oficial',
botao: 'Selecionar 02',
id: 'tosh_card_02'
},//card 3
{
imagem: 'sua imagem aqui',
titulo: 'CARD 03',
subtitulo: 'Ferramentas',
texto: 'Tosh Dev Oficial',
rodape: 'Tosh Dev Oficial',
botao: 'Selecionar 03',
id: 'tosh_card_03'
}
//ADICIONE MAIS CARDS AQU NÃO ESQUECE DA VÍRGULA EXEMPLO. },
];
if (cardsConfig.length < 2) {
throw new Error('O carousel precisa de pelo menos 2 cards.');
}
const cards = [];
for (let i = 0; i < cardsConfig.length; i++) {
const config = cardsConfig[i];
if (!config.imagem) {
throw new Error(`Imagem não definida no card ${i + 1}.`);
}
let imagemBuffer;
// ACEITA URL OU CAMINHO LOCAL
if (/^https?:\/\//i.test(config.imagem)) {
imagemBuffer = await getBuffer(config.imagem);
} else {
const caminhoImagem = path.isAbsolute(config.imagem) ? config.imagem : path.resolve(__dirname, config.imagem);
if (!fs.existsSync(caminhoImagem)) {
throw new Error(`Imagem não encontrada no card ${i + 1}: ${caminhoImagem}`);
}
imagemBuffer = fs.readFileSync(caminhoImagem);
}
if (!Buffer.isBuffer(imagemBuffer) || imagemBuffer.length === 0) {
throw new Error(`Buffer inválido no card ${i + 1}.`);
}
//DETECTA O FORMATO DA IMAGEM
const extensao = path.extname(config.imagem).toLowerCase();
const mimetype = {'.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' }[extensao] || 'image/jpeg';
// PREPARA A IMAGEM SEM REDIMENSIONAMENTO MANUAL
const imagemPreparada = await prepareWAMessageMedia(
{
image: imagemBuffer, mimetype
},
{
upload: client.waUploadToServer, mediaType: 'image'
});
cards.push({ title: config.titulo || '', subtitle: config.subtitulo || '', text: config.texto || '', footer: config.rodape || '', imageMessage: imagemPreparada.imageMessage,
buttons: [{
type: 'reply',
id: config.id || `tosh_card_${i + 1}`,
displayText: config.botao || `Selecionar ${i + 1}`
}]
});
}
);
await sendCarousel(client, from, {
title: 'TOSH TECH',
text: 'Escolha uma das opções abaixo:',
footer: 'Selecione um card para continuar',
cards,
quoted: Tosh,
contextInfo: Toshcontexto,
ai: true
});
console.log('[TOSH CAROUSEL] Enviado com sucesso!');
} catch (e) {
console.error('[TESTE6 CAROUSEL]', e);
reply(`Erro no teste6: ${e.message}`);
}
}
break;



