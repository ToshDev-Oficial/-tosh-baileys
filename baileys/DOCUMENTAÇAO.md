📘 DOCUMENTAÇÃO — TOSH BAILEYS V2

Tosh Tech • Sistema de mensagens interativas

Esta documentação explica como utilizar as funções interativas do pacote "@tosh/baileys", como configurar imagens, textos, botões, listas, links, chamadas e cards de carousel.

---

1. Importação do pacote

As funções são importadas do pacote instalado no projeto:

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

Essas funções são utilizadas dentro das cases do "switch(command)".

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

2. Botões de resposta — "sendButtons"

Utilizado para enviar uma mensagem com botões de resposta rápida.

Exemplo de configuração:

buttons: [
  {
    id: `${prefix}ping`,
    displayText: 'PING'
  },
  {
    id: `${prefix}menu`,
    displayText: 'MENU'
  }
]

Como funciona: quando o usuário seleciona um botão, o WhatsApp envia o identificador configurado no campo "id". No exemplo, os botões executam os comandos "ping" e "menu".

A função utilizada na case é:

sendButtons(client, from, {
  text: 'TESTE DE BOTÕES',
  title: 'TOSH TECH',
  footer: 'Tosh Dev Oficial',
  buttons,
  quoted: info
});

---

3. Botões de lista — "sendList"

Utilizado para apresentar uma lista de opções organizadas em seções.

Cada opção possui um título e um identificador:

sections: [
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
]

O campo "buttonText" define o texto do botão que abre a lista.

Exemplo:

buttonText: 'ABRIR MENUS'

Ao selecionar uma opção, o identificador configurado em "id" é enviado para o bot.

---

4. Botão de URL — "sendUrlButtons"

Utilizado para abrir um endereço externo.

buttons: [
  {
    displayText: 'ABRIR SITE',
    url: 'https://google.com'
  }
]

Campos:

- "displayText": texto apresentado no botão.
- "url": endereço que será aberto.

Use uma URL completa, incluindo "https://".

---

5. Botão de ligação — "sendCallButtons"

Utilizado para apresentar um botão que inicia uma chamada telefônica.

buttons: [
  {
    displayText: 'LIGAR AGORA',
    phoneNumber: '5511961678844'
  }
]

O número deve ser informado no formato internacional, com código do país e DDD, sem espaços ou símbolos.

---

6. Imagens das mensagens

As imagens podem ser preparadas de diferentes formas, dependendo da case.

Imagem preparada por uma função própria

Na case "teste1", "teste3" e "teste4", a imagem é obtida através de:

const imagem = await imagemTosh(client);

A função "imagemTosh" é uma função do projeto Tosh. Ela não é uma função padrão do pacote Baileys.

O resultado é utilizado no campo:

imageMessage: imagem

Imagem preparada por URL

Na case "teste2", a imagem é preparada utilizando:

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

O endereço da imagem vem de "logoslink.logo". Caso não exista, é utilizado "menuImagem".

---

7. Carousel — "sendCarousel"

O carousel permite enviar uma mensagem com vários cards horizontais.

Cada card possui configuração própria:

{
  imagem: 'tosh.jpg',
  titulo: 'CARD 01',
  subtitulo: 'TOSH TECH',
  texto: 'Descrição do card.',
  rodape: 'Tosh Dev Oficial',
  botao: 'Selecionar 01',
  id: 'tosh_card_01'
}

Campos de cada card

Campo| Descrição
"imagem"| Caminho local ou URL da imagem
"titulo"| Título do card
"subtitulo"| Texto secundário
"texto"| Descrição principal
"rodape"| Rodapé individual
"botao"| Texto do botão
"id"| Identificador da resposta

Imagens locais

Se o arquivo estiver na pasta principal do bot:

imagem: 'tosh.jpg'

O arquivo deve estar localizado na pasta do projeto.

Também é possível utilizar uma subpasta:

imagem: './arquivos/imagens/tosh.png'

Imagens por URL

Também é possível configurar uma imagem hospedada:

imagem: 'https://site.com/imagem.jpg'

A URL deve apontar para uma imagem acessível.

Adicionando novos cards

Para adicionar mais cards, copie um objeto de configuração e cole dentro do array "cardsConfig".

Separe os objetos com vírgula:

{
  imagem: 'card04.jpg',
  titulo: 'CARD 04',
  subtitulo: 'Novo conteúdo',
  texto: 'Descrição do quarto card.',
  rodape: 'Tosh Dev Oficial',
  botao: 'Selecionar 04',
  id: 'tosh_card_04'
},

Cada objeto representa um card independente. Não é necessário alterar o restante da lógica da case para configurar novos cards.

O carousel precisa de pelo menos dois cards.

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

8. Identificadores dos botões

O identificador é o valor enviado quando o usuário seleciona um botão.

Exemplo:

id: `${prefix}ping`

Se o prefixo configurado for "/", o botão enviará "/ping".

No carousel, os identificadores podem ser personalizados:

id: 'tosh_card_01'

Cada botão deve ter um identificador próprio para facilitar a identificação da resposta.

---

9. Mensagem citada e contexto

"quoted"

Define qual mensagem será citada no envio.

Exemplos utilizados no projeto:

quoted: info

ou

quoted: Tosh

"contextInfo"

Permite utilizar informações adicionais da mensagem, como contexto de canal:

contextInfo: Toshcontexto

Esses valores são definidos pelo próprio sistema do bot e não são funções do pacote interativo.

---

10. Resumo das cases de teste

Case| Função principal| Tipo
"teste1"| "sendButtons"| Botões de resposta
"teste2"| "sendList"| Lista de categorias
"teste3"| "sendUrlButtons"| Botão de site
"teste4"| "sendCallButtons"| Botão de ligação
"teste6"| "sendCarousel"| Cards horizontais

---

Observações

- O pacote utilizado é "@tosh/baileys".
- As funções interativas são importadas diretamente do pacote.
- "imagemTosh", "logoslink", "menuImagem", "Tosh" e "Toshcontexto" são referências do projeto do bot.
- As imagens precisam estar acessíveis para que possam ser preparadas e enviadas.
- O visual final dos botões, listas e carousel depende também da interface do WhatsApp.
- A documentação descreve o uso das funções e os parâmetros apresentados nas cases de teste.