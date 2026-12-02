'use strict';

/*
╔══════════════════════════════════════════════╗
║          TOSH SISTEM TECH V8               ║
║          BAILEYS BUTTONS MODULE             ║
║                                              ║
║          Desenvolvedor: Tosh Dev Oficial    ║
║          Modificação: Tosh Tech             ║
╚══════════════════════════════════════════════╝

MÓDULO DE BOTÕES INTERATIVOS PARA WHATSAPP

Modificações realizadas por Tosh Dev Oficial:

1. Envio de botões interativos usando relayMessage.
2. Suporte a imagem no cabeçalho dos botões.
3. Suporte a contextInfo para canal e informações extras.
4. Suporte a mensagem citada.
5. Suporte a botões de resposta rápida.
6. Suporte a botões de URL.
7. Suporte a botões de copiar texto.
8. Suporte a botões de ligação.
9. Suporte a listas interativas.
10. Suporte a enquetes nativas.
11. Leitura de respostas dos botões.
12. Créditos e documentação personalizados Tosh Tech.

Compatibilidade:
O formato native_flow depende do suporte do WhatsApp.
Não existe garantia de renderização em todas as versões
do WhatsApp para Android e iOS.
*/

/*
IMPORTANTE:

Para usar imagem nos botões, passe:

imageMessage: imagemPreparada.imageMessage

Para usar contexto:

contextInfo: Toshcontexto

A imagem deve ser preparada previamente com
prepareWAMessageMedia.
*/
const {
  generateWAMessageFromContent
} = require('../Utils/messages.js');

const {
  proto
} = require('../../WAProto/index.js');

// ======================================================
// CRIADOR DE BOTÕES
// ======================================================

// Botão de resposta rápida
// Quando clicado, retorna o ID configurado.
function quickReply(id, displayText) {
  return {
    name: 'quick_reply',
    buttonParamsJson: JSON.stringify({
      display_text: displayText,
      id
    }),
  };
}

// Botão para abrir endereço de internet
function ctaUrl(displayText, url) {
  return {
    name: 'cta_url',
    buttonParamsJson: JSON.stringify({
      display_text: displayText,
      url
    }),
  };
}

// Botão para copiar texto
function ctaCopy(displayText, copyCode) {
  return {
    name: 'cta_copy',
    buttonParamsJson: JSON.stringify({
      display_text: displayText,
      copy_code: copyCode
    }),
  };
}

// Botão para realizar ligação
function ctaCall(displayText, phoneNumber) {
  return {
    name: 'cta_call',
    buttonParamsJson: JSON.stringify({
      display_text: displayText,
      phone_number: phoneNumber
    }),
  };
}

// Botão de lista com seções
function singleSelectButton(buttonTitle, sections) {
  return {
    name: 'single_select',
    buttonParamsJson: JSON.stringify({
      title: buttonTitle,
      sections: sections.map((s) => ({
        title: s.title || '',
        rows: s.rows.map((r) => ({
          id: r.id,
          title: r.title,
          description: r.description || '',
        })),
      })),
    }),
  };
}

// ======================================================
// NÓS DE ENVIO DO WHATSAPP
// ======================================================

// Estrutura necessária para mensagens interativas
function interactiveNodes(jid, ai = true) {
  const nodes = [
    {
      tag: 'biz',
      attrs: {},
      content: [
        {
          tag: 'interactive',
          attrs: {
            type: 'native_flow',
            v: '1'
          },
          content: [
            {
              tag: 'native_flow',
              attrs: {
                v: '9',
                name: 'mixed'
              },
            },
          ],
        },
      ],
    },
  ];

  // Adiciona identificação de bot em conversas privadas
  // ai: false desativa esse nó adicional.
  if (ai && !String(jid).endsWith('@g.us')) {
    nodes.push({
      tag: 'bot',
      attrs: {
        biz_bot: '1'
      }
    });
  }

  return nodes;
}

// ======================================================
// FUNÇÃO PRINCIPAL DE ENVIO INTERATIVO
// ======================================================

/*
Função principal do módulo.

Recebe:
- text
- title
- footer
- buttons
- quoted
- ai
- imageMessage
- contextInfo

Todas as funções de botões utilizam esta função.
*/

async function sendInteractive(
  sock,
  jid,
  {
    text,
    footer = '',
    title = '',
    buttons,
    quoted,
    ai = true,
    imageMessage,
    contextInfo
  } = {}
) {
  if (!text) {
    throw new Error(
      'sendInteractive: o texto é obrigatório'
    );
  }

  if (!Array.isArray(buttons) || buttons.length === 0) {
    throw new Error(
      'sendInteractive: informe pelo menos um botão'
    );
  }

  const msg = generateWAMessageFromContent(
    jid,
    {
      viewOnceMessage: {
        message: {
          messageContextInfo: {
            deviceListMetadata: {},
            deviceListMetadataVersion: 2,
          },

          interactiveMessage:
            proto.Message.InteractiveMessage.create({

              // Cabeçalho com suporte a imagem
              header:
                proto.Message.InteractiveMessage.Header.create({
                  title,
                  hasMediaAttachment: !!imageMessage,

                  ...(imageMessage
                    ? { imageMessage }
                    : {})
                }),

              // Corpo da mensagem
              body:
                proto.Message.InteractiveMessage.Body.create({
                  text
                }),

              // Rodapé
              footer:
                proto.Message.InteractiveMessage.Footer.create({
                  text: footer
                }),

              // Botões interativos
              nativeFlowMessage:
                proto.Message.InteractiveMessage.NativeFlowMessage.create({
                  buttons
                }),

              // Contexto opcional
              ...(contextInfo
                ? { contextInfo }
                : {})
            }),
        },
      },
    },
    {
      quoted,
      userJid: sock.user?.id
    }
  );

  await sock.relayMessage(jid, msg.message, {
    messageId: msg.key.id,
    additionalNodes: interactiveNodes(jid, ai),
  });

  return msg.key;
}

// ======================================================
// BOTÕES DE RESPOSTA RÁPIDA
// ======================================================

async function sendButtons(
  sock,
  jid,
  {
    text,
    footer = '',
    title = '',
    buttons,
    quoted,
    ai = true,
    imageMessage,
    contextInfo
  } = {}
) {
  if (!Array.isArray(buttons) || buttons.length === 0) {
    throw new Error(
      'sendButtons: informe os botões'
    );
  }

  if (buttons.length > 3) {
    throw new Error(
      'sendButtons: máximo de 3 botões'
    );
  }

  return sendInteractive(sock, jid, {
    text,
    footer,
    title,
    quoted,
    ai,
    imageMessage,
    contextInfo,

    buttons: buttons.map((b) =>
      quickReply(b.id, b.displayText)
    ),
  });
}

// ======================================================
// LISTA INTERATIVA
// ======================================================

async function sendList(
  sock,
  jid,
  {
    text,
    footer = '',
    title = '',
    buttonText,
    sections,
    quoted,
    ai = true,
    imageMessage,
    contextInfo
  } = {}
) {
  if (!buttonText) {
    throw new Error(
      'sendList: o texto do botão é obrigatório'
    );
  }

  if (!Array.isArray(sections) || sections.length === 0) {
    throw new Error(
      'sendList: informe as seções da lista'
    );
  }

  const buttons = [
    singleSelectButton(buttonText, sections)
  ];

  const msg = generateWAMessageFromContent(
    jid,
    {
      viewOnceMessage: {
        message: {
          messageContextInfo: {
            deviceListMetadata: {},
            deviceListMetadataVersion: 2,
          },

          interactiveMessage:
            proto.Message.InteractiveMessage.create({

              header:
                proto.Message.InteractiveMessage.Header.create({
                  title,
                  hasMediaAttachment: !!imageMessage,

                  ...(imageMessage
                    ? { imageMessage }
                    : {})
                }),

              body:
                proto.Message.InteractiveMessage.Body.create({
                  text
                }),

              footer:
                proto.Message.InteractiveMessage.Footer.create({
                  text: footer
                }),

              nativeFlowMessage:
                proto.Message.InteractiveMessage.NativeFlowMessage.create({
                  buttons
                }),

              ...(contextInfo
                ? { contextInfo }
                : {})
            }),
        },
      },
    },
    {
      quoted,
      userJid: sock.user?.id
    }
  );

  await sock.relayMessage(jid, msg.message, {
    messageId: msg.key.id,
    additionalNodes: interactiveNodes(jid, ai),
  });

  return msg.key;
}

// ======================================================
// LISTA INTERATIVA NATIVA
// ======================================================

async function sendInteractiveList(
  sock,
  jid,
  {
    text,
    footer = '',
    title = '',
    buttonText,
    sections,
    quoted,
    ai = true,
    imageMessage,
    contextInfo
  } = {}
) {
  if (!buttonText) {
    throw new Error(
      'sendInteractiveList: o texto do botão é obrigatório'
    );
  }

  if (!Array.isArray(sections) || sections.length === 0) {
    throw new Error(
      'sendInteractiveList: informe as seções'
    );
  }

  return sendInteractive(sock, jid, {
    text,
    footer,
    title,
    quoted,
    ai,
    imageMessage,
    contextInfo,

    buttons: [
      singleSelectButton(buttonText, sections)
    ],
  });
}

// ======================================================
// BOTÕES DE URL
// ======================================================

async function sendUrlButtons(
  sock,
  jid,
  {
    text,
    footer = '',
    title = '',
    buttons,
    quoted,
    ai = true,
    imageMessage,
    contextInfo
  } = {}
) {
  if (!Array.isArray(buttons) || buttons.length === 0) {
    throw new Error(
      'sendUrlButtons: informe os botões de URL'
    );
  }

  return sendInteractive(sock, jid, {
    text,
    footer,
    title,
    quoted,
    ai,
    imageMessage,
    contextInfo,

    buttons: buttons.map((b) =>
      ctaUrl(b.displayText, b.url)
    ),
  });
}

// ======================================================
// BOTÕES DE COPIAR TEXTO
// ======================================================

async function sendCopyButtons(
  sock,
  jid,
  {
    text,
    footer = '',
    title = '',
    buttons,
    quoted,
    ai = true,
    imageMessage,
    contextInfo
  } = {}
) {
  if (!Array.isArray(buttons) || buttons.length === 0) {
    throw new Error(
      'sendCopyButtons: informe os botões'
    );
  }

  return sendInteractive(sock, jid, {
    text,
    footer,
    title,
    quoted,
    ai,
    imageMessage,
    contextInfo,

    buttons: buttons.map((b) =>
      ctaCopy(b.displayText, b.copyCode)
    ),
  });
}

// ======================================================
// BOTÕES DE LIGAÇÃO
// ======================================================

async function sendCallButtons(
  sock,
  jid,
  {
    text,
    footer = '',
    title = '',
    buttons,
    quoted,
    ai = true,
    imageMessage,
    contextInfo
  } = {}
) {
  if (!Array.isArray(buttons) || buttons.length === 0) {
    throw new Error(
      'sendCallButtons: informe os botões'
    );
  }

  return sendInteractive(sock, jid, {
    text,
    footer,
    title,
    quoted,
    ai,
    imageMessage,
    contextInfo,

    buttons: buttons.map((b) =>
      ctaCall(b.displayText, b.phoneNumber)
    ),
  });
}

// ======================================================
// ENQUETES NATIVAS
// ======================================================

async function sendPoll(
  sock,
  jid,
  {
    name,
    options,
    selectableOptionsCount = 1,
    quoted
  } = {}
) {
  if (!name) {
    throw new Error(
      'sendPoll: o nome da enquete é obrigatório'
    );
  }

  if (!Array.isArray(options) || options.length < 2) {
    throw new Error(
      'sendPoll: informe pelo menos duas opções'
    );
  }

  const msg = generateWAMessageFromContent(
    jid,
    {
      poll: {
        name,
        values: options,
        selectableCount: selectableOptionsCount,
      },
    },
    {
      quoted
    }
  );

  await sock.relayMessage(jid, msg.message, {
    messageId: msg.key.id
  });

  return msg.key;
}

// ======================================================
// SOLICITAR NÚMERO DE TELEFONE
// ======================================================

async function sendRequestPhoneNumber(
  sock,
  jid,
  {
    quoted
  } = {}
) {
  const msg = generateWAMessageFromContent(
    jid,
    {
      requestPhoneNumberMessage: {}
    },
    {
      quoted,
      userJid: sock.user?.id
    }
  );

  await sock.relayMessage(jid, msg.message, {
    messageId: msg.key.id
  });

  return msg.key;
}

// ======================================================
// MENSAGEM SOMENTE COM RODAPÉ
// ======================================================

async function sendFooterOnly(
  sock,
  jid,
  {
    text,
    footer = '',
    title = '',
    quoted,
    ai = true
  } = {}
) {
  if (!text) {
    throw new Error(
      'sendFooterOnly: o texto é obrigatório'
    );
  }

  const msg = generateWAMessageFromContent(
    jid,
    {
      viewOnceMessage: {
        message: {
          messageContextInfo: {
            deviceListMetadata: {},
            deviceListMetadataVersion: 2,
          },

          interactiveMessage:
            proto.Message.InteractiveMessage.create({

              header:
                proto.Message.InteractiveMessage.Header.create({
                  title,
                  hasMediaAttachment: false
                }),

              body:
                proto.Message.InteractiveMessage.Body.create({
                  text
                }),

              footer:
                proto.Message.InteractiveMessage.Footer.create({
                  text: footer
                }),

              nativeFlowMessage:
                proto.Message.InteractiveMessage.NativeFlowMessage.create({
                  buttons: []
                }),
            }),
        },
      },
    },
    {
      quoted,
      userJid: sock.user?.id
    }
  );

  await sock.relayMessage(jid, msg.message, {
    messageId: msg.key.id,
    additionalNodes: interactiveNodes(jid, ai),
  });

  return msg.key;
}

// ======================================================
// LEITURA DE RESPOSTAS DOS BOTÕES
// ======================================================

// Retorna o ID do botão clicado
function getButtonReplyId(message) {
  try {
    const templateId =
      message?.templateButtonReplyMessage?.selectedId;

    if (templateId) {
      return templateId;
    }

    const response =
      message?.interactiveResponseMessage;

    if (!response) {
      return null;
    }

    const params =
      response?.nativeFlowResponseMessage?.paramsJson;

    if (params) {
      return JSON.parse(params).id || null;
    }

    return (
      response?.singleSelectReply?.selectedRowId ||
      null
    );

  } catch {
    return null;
  }
}

// Retorna o ID da opção escolhida na lista
function getListReplyId(message) {
  try {
    return (
      message?.listResponseMessage
        ?.singleSelectReply
        ?.selectedRowId ||

      message?.interactiveResponseMessage
        ?.singleSelectReply
        ?.selectedRowId ||

      null
    );

  } catch {
    return null;
  }
}

// ======================================================
// CAROUSEL INTERATIVO - TOSH TECH V8
// ======================================================

async function sendCarousel(
  sock,
  jid,
  {
    text,
    footer = '',
    title = '',
    cards,
    quoted,
    ai = true,
    contextInfo
  } = {}
) {
  if (!text) {
    throw new Error('sendCarousel: o texto é obrigatório');
  }

  if (!Array.isArray(cards) || cards.length < 2) {
    throw new Error('sendCarousel: informe pelo menos dois cards');
  }

  const carouselCards = cards.map((card, index) => {
    if (!card.imageMessage) {
      throw new Error(
        `sendCarousel: imageMessage ausente no card ${index + 1}`
      );
    }

    if (!Array.isArray(card.buttons) || card.buttons.length === 0) {
      throw new Error(
        `sendCarousel: botões ausentes no card ${index + 1}`
      );
    }

    const buttons = card.buttons.map(button => {
      switch (button.type) {
        case 'reply':
          return quickReply(button.id, button.displayText);

        case 'url':
          return ctaUrl(button.displayText, button.url);

        case 'copy':
          return ctaCopy(button.displayText, button.copyCode);

        case 'call':
          return ctaCall(button.displayText, button.phoneNumber);

        default:
          throw new Error(
            `sendCarousel: tipo de botão inválido no card ${index + 1}`
          );
      }
    });

    return proto.Message.InteractiveMessage.create({
      header: proto.Message.InteractiveMessage.Header.create({
        title: card.title || '',
        subtitle: card.subtitle || '',
        hasMediaAttachment: true,
        imageMessage: card.imageMessage
      }),

      body: proto.Message.InteractiveMessage.Body.create({
        text: card.text || ''
      }),

      footer: proto.Message.InteractiveMessage.Footer.create({
        text: card.footer || ''
      }),

      nativeFlowMessage:
        proto.Message.InteractiveMessage.NativeFlowMessage.create({
          buttons
        }),

      ...(card.contextInfo ? {
        contextInfo: card.contextInfo
      } : {})
    });
  });

  const carouselMessage =
    proto.Message.InteractiveMessage.CarouselMessage.create({
      cards: carouselCards,
      messageVersion: 1,
      carouselCardType:
        proto.Message.InteractiveMessage.CarouselMessage.CarouselCardType.HSCROLL_CARDS
    });

  const msg = generateWAMessageFromContent(
    jid,
    {
      viewOnceMessage: {
        message: {
          messageContextInfo: {
            deviceListMetadata: {},
            deviceListMetadataVersion: 2
          },

          interactiveMessage:
            proto.Message.InteractiveMessage.create({
              header: proto.Message.InteractiveMessage.Header.create({
                title,
                hasMediaAttachment: false
              }),

              body: proto.Message.InteractiveMessage.Body.create({
                text
              }),

              footer: proto.Message.InteractiveMessage.Footer.create({
                text: footer
              }),

              carouselMessage,

              ...(contextInfo ? { contextInfo } : {})
            })
        }
      }
    },
    {
      quoted,
      userJid: sock.user?.id
    }
  );

  await sock.relayMessage(jid, msg.message, {
    messageId: msg.key.id,
    additionalNodes: interactiveNodes(jid, ai)
  });

  return msg.key;
}


// ======================================================
// EXPORTAÇÃO DAS FUNÇÕES
// ======================================================

module.exports = {
  sendInteractive,
  sendButtons,
  sendUrlButtons,
  sendCopyButtons,
  sendCallButtons,
  sendList,
  sendInteractiveList,
  sendPoll,
  sendRequestPhoneNumber,
  sendFooterOnly,

  getButtonReplyId,
  getListReplyId,

  quickReply,
  ctaUrl,
  ctaCopy,
  ctaCall,
  singleSelectButton,

  interactiveNodes,
  sendCarousel,
  developer: 'Tosh Dev Oficial',
  project: 'Tosh Sistem Tech V8'
};