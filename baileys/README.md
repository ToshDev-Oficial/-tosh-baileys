📘 TOSH BAILEYS V2

Tosh Tech • Sistema de mensagens interativas

Uma versão personalizada do Baileys com funções para criação e envio de mensagens interativas no WhatsApp.

O Tosh Baileys V2 oferece recursos para trabalhar com botões, listas, links, chamadas telefônicas, respostas rápidas e cards de carousel.

Desenvolvido por Tosh Dev Oficial.

---

🔗 Links oficiais

- GitHub: https://github.com/ToshDev-Oficial/-tosh-baileys
- Canal WhatsApp: https://whatsapp.com/channel/0029VbD1XssATRSpGw8D9k2k
- Canal YouTube: https://youtu.be/eBcOrAhRgEM?si=ymFmNCnudLbJ6OGN

---

📦 1. Importação do pacote

As funções interativas são importadas diretamente do pacote "@tosh/baileys".

const {
  sendInteractive,
  sendButtons,
  sendUrlButtons,
  sendCopyButtons,
  sendCallButtons,
  sendList,
  sendInteractiveList,
  sendRequestPhoneNumber,
  sendFooterOnly,
  quickReply,
  ctaUrl,
  ctaCopy,
  ctaCall,
  singleSelectButton,
  getButtonReplyId,
  getListReplyId,
  interactiveNodes,
  sendCarousel,
  prepareWAMessageMedia
} = require('@tosh/baileys');

Essas funções podem ser utilizadas dentro das cases do "switch(command)" do seu bot.

Parâmetros mais utilizados

Parâmetro| Função
"client"| Conexão ativa do WhatsApp
"from"| Destinatário da mensagem
"text"| Texto principal
"title"| Título da mensagem
"footer"| Rodapé
"buttons"| Botões da mensagem
"sections"| Categorias e opções de lista
"imageMessage"| Imagem preparada para envio
"quoted"| Mensagem que será citada
"contextInfo"| Informações adicionais, como canal
"ai"| Controle de contexto interativo do pacote

---

🔘 2. Botões de resposta — sendButtons

Utilizado para enviar uma mensagem com botões de resposta rápida.

Configuração dos botões

const buttons = [
  {
    id: `${prefix}ping`,
    displayText: 'PING'
  },
  {
    id: `${prefix}menu`,
    displayText: 'MENU'
  }
];

Envio

await sendButtons(client, from, {
  text: 'TESTE DE BOTÕES',
  title: 'TOSH TECH',
  footer: 'Tosh Dev Oficial',
  buttons,
  quoted: info
});

Como funciona?

Quando o usuário seleciona um botão, o WhatsApp envia o identificador configurado no campo "id".

Por exemplo, se o prefixo for "/", o botão PING enviará "/ping" ao bot.

---

📋 3. Botões de lista — sendList

Permite apresentar opções organizadas em seções e categorias.

Configuração

const sections = [
  {
    title: 'CATEGORIAS',
    rows: [
      {
        title: 'Menu Dono',
        id: `${prefix}menudono`
      },
      {
        title: 'Menu Admin',
        id: `${prefix}menuadm`
      }
    ]
  }
];

Texto do botão

buttonText: 'ABRIR MENUS'

O campo "buttonText" define o texto apresentado no botão que abre a lista.

Cada opção possui:

- "title": nome da opção.
- "id": identificador enviado ao bot.

Ao selecionar uma opção, o identificador configurado é enviado para processamento.

---

🌐 4. Botão de URL — sendUrlButtons

Utilizado para apresentar um botão que abre um endereço externo.

Configuração

const buttons = [
  {
    displayText: 'ABRIR SITE',
    url: 'https://google.com'
  }
];

Campos

Campo| Descrição
"displayText"| Texto apresentado no botão
"url"| Endereço que será aberto

Importante: utilize sempre uma URL completa, incluindo "https://".

---

📞 5. Botão de ligação — sendCallButtons

Permite apresentar um botão para iniciar uma chamada telefônica.

Configuração

const buttons = [
  {
    displayText: 'LIGAR AGORA',
    phoneNumber: '5511961678844'
  }
];

O número deve ser informado no formato internacional:

- Código do país.
- DDD.
- Número de telefone.
- Sem espaços ou símbolos.

---

🖼️ 6. Imagens das mensagens

As imagens podem ser preparadas de diferentes maneiras, dependendo da case utilizada.

Imagem preparada por função própria

Nas cases "teste1", "teste3" e "teste4", a imagem é obtida através de:

const imagem = await imagemTosh(client);

A função "imagemTosh" pertence ao projeto Tosh e não é uma função padrão do Baileys.

O resultado é utilizado no campo:

imageMessage: imagem

Imagem preparada por URL

Na case "teste2", a imagem é preparada utilizando "prepareWAMessageMedia":

const imagemMenu = await prepareWAMessageMedia(
  {
    image: {
      url: logoslink.logo || menuImagem
    }
  },
  {
    upload: client.waUploadToServer
  }
);

O resultado preparado é acessado por:

imagemMenu.imageMessage

O endereço da imagem vem de "logoslink.logo". Caso não exista, será utilizado "menuImagem".

---

🎠 7. Carousel — sendCarousel

O carousel permite enviar uma mensagem contendo vários cards horizontais.

Cada card possui sua própria configuração, imagem, título, descrição e botão.

Estrutura de um card

{
  imagem: 'tosh.jpg',
  titulo: 'CARD 01',
  subtitulo: 'TOSH TECH',
  texto: 'Descrição do card.',
  rodape: 'Tosh Dev Oficial',
  botao: 'Selecionar 01',
  id: 'tosh_card_01'
}

Campos disponíveis

Campo| Descrição
"imagem"| Caminho local ou URL da imagem
"titulo"| Título do card
"subtitulo"| Texto secundário
"texto"| Descrição principal
"rodape"| Rodapé individual
"botao"| Texto do botão
"id"| Identificador da resposta

Imagens locais

Se a imagem estiver na pasta principal do bot:

imagem: 'tosh.jpg'

Também é possível utilizar uma subpasta:

imagem: './arquivos/imagens/tosh.png'

Imagens por URL

Também é possível configurar imagens hospedadas externamente:

imagem: 'https://site.com/imagem.jpg'

A URL precisa apontar para uma imagem acessível.

Adicionando novos cards

Para adicionar novos cards, basta copiar um objeto de configuração e inserir dentro do array "cardsConfig".

Exemplo:

{
  imagem: 'card04.jpg',
  titulo: 'CARD 04',
  subtitulo: 'Novo conteúdo',
  texto: 'Descrição do quarto card.',
  rodape: 'Tosh Dev Oficial',
  botao: 'Selecionar 04',
  id: 'tosh_card_04'
},

Cada objeto representa um card independente.

Não é necessário alterar o restante da lógica da case para configurar novos cards.

Atenção: o carousel precisa de pelo menos dois cards.

Envio do carousel

Depois que as imagens são preparadas e os cards são montados, o envio é realizado por:

await sendCarousel(client, from, {
  title: 'TOSH TECH',
  text: 'Escolha uma das opções abaixo:',
  footer: 'Selecione um card para continuar',
  cards,
  quoted: Tosh,
  contextInfo: Toshcontexto,
  ai: true
});

O campo "cards" recebe os cards montados anteriormente.

---

🆔 8. Identificadores dos botões

O identificador é o valor enviado quando o usuário seleciona um botão.

Exemplo:

id: `${prefix}ping`

Se o prefixo configurado for "/", o botão enviará:

/ping

No carousel, os identificadores podem ser personalizados:

id: 'tosh_card_01'

Cada botão deve possuir um identificador próprio para facilitar a identificação e o processamento das respostas.

---

💬 9. Mensagem citada e contexto

O pacote permite utilizar referências de mensagens e informações adicionais do WhatsApp.

quoted

Define qual mensagem será citada no envio.

Exemplos utilizados no projeto:

quoted: info

Ou:

quoted: Tosh

contextInfo

Permite utilizar informações adicionais da mensagem, incluindo contexto de canal:

contextInfo: Toshcontexto

Esses valores são definidos pelo próprio sistema do bot e não são funções do pacote interativo.

---

🧪 10. Resumo das cases de teste

Case| Função principal| Tipo
"teste1"| "sendButtons"| Botões de resposta
"teste2"| "sendList"| Lista de categorias
"teste3"| "sendUrlButtons"| Botão de site
"teste4"| "sendCallButtons"| Botão de ligação
"teste6"| "sendCarousel"| Cards horizontais

---

⚙️ 11. Observações importantes

- O pacote utilizado é "@tosh/baileys".
- As funções interativas são importadas diretamente do pacote.
- "imagemTosh", "logoslink", "menuImagem", "Tosh" e "Toshcontexto" são referências do projeto do bot.
- As imagens precisam estar acessíveis para serem preparadas e enviadas.
- Os identificadores dos botões devem ser configurados corretamente.
- O visual final dos botões, listas e carousel também depende da interface do WhatsApp.
- A documentação apresenta o uso das funções e os parâmetros utilizados nas cases de teste.

---

👨‍💻 Desenvolvedor

Tosh Dev Oficial

Projeto desenvolvido para o ecossistema Tosh Tech.

Acompanhe o projeto

- 📦 "Repositório oficial no GitHub" (https://github.com/ToshDev-Oficial/-tosh-baileys)
- 📢 "Canal oficial no WhatsApp" (https://whatsapp.com/channel/0029VbD1XssATRSpGw8D9k2k)
- ▶️ "Canal oficial no YouTube" (https://youtu.be/eBcOrAhRgEM?si=ymFmNCnudLbJ6OGN)

---

<sub>© Tosh Tech — Tosh Baileys V2. Todos os direitos reservados.</sub>
