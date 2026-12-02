
'use strict';

/*
╔══════════════════════════════════════════════════════╗
║              TOSH SISTEM TECH V8                   ║
║              BAILEYS BUTTONS MODULE                ║
║                                                      ║
║              Desenvolvedor: Tosh Dev Oficial        ║
║              Modificação: Tosh Tech                 ║
╚══════════════════════════════════════════════════════╝

MÓDULO DE BOTÕES INTERATIVOS PARA WHATSAPP

Modificações Tosh Dev Oficial:

1. Botões interativos usando relayMessage.
2. Suporte a imagem no cabeçalho dos botões.
3. Suporte a contextInfo e contexto de canal.
4. Suporte a mensagens citadas.
5. Botões de resposta rápida.
6. Botões de URL.
7. Botões para copiar texto.
8. Botões de ligação.
9. Listas interativas.
10. Enquetes nativas.
11. Leitura das respostas dos botões.
12. Documentação personalizada em português.

Compatibilidade:

- sendList utiliza ListMessage clássico.
- sendInteractiveList utiliza native_flow.
- native_flow depende do suporte do WhatsApp.
- Não é possível garantir todos os botões em todas
  as versões do WhatsApp para iOS.

Para utilizar imagem:

imageMessage: imagemPreparada.imageMessage

Para utilizar contexto:

contextInfo: Toshcontexto

A imagem deve ser preparada previamente com
prepareWAMessageMedia.
*/

import {
  generateWAMessageFromContent
} from '../Utils/messages.js';

import {
  proto
} from '../../WAProto/index.js';

// ======================================================
// CRIADORES DE BOTÕES
// ======================================================

// Botão de resposta rápida
function quickReply(id, displayText) {
  return {
    name: 'quick_reply',
    buttonParamsJson: JSON.stringify({
      display_text: displayText,
      id
    }),
  };
}

// Botão para abrir uma URL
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

// Botão de seleção de lista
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
// ESTRUTURA DE ENVIO DO WHATSAPP
// ======================================================

// Nós binários necessários para mensagens interativas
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

  // Adiciona identificação de bot em conversa privada
  // ai: false desativa o nó adicional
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
// FUNÇÃO PRINCIPAL DE MENSAGEM INTERATIVA
// ======================================================

/*
Função central do módulo.

Todas as funções de botões utilizam esta função.

Parâmetros:
- text
- footer
- title
- buttons
- quoted
- ai
- imageMessage
- contextInfo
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

              // Texto principal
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
// LISTA CLÁSSICA — COMPATIBILIDADE IOS
// ======================================================

/*
Lista clássica do WhatsApp.

Utiliza ListMessage, em vez de native_flow.

É a opção indicada para listas que precisam funcionar
em mais versões do WhatsApp, incluindo iOS.

Observação:
O formato clássico ListMessage não possui o mesmo
cabeçalho de imagem dos botões native_flow.
*/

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
    ai = true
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

  const msg = generateWAMessageFromContent(
    jid,
    {
      listMessage:
        proto.Message.ListMessage.create({
          title: title || undefined,
          description: text,
          buttonText,

          listType:
            proto.Message.ListMessage.ListType.SINGLE_SELECT,

          sections: sections.map((s) => ({
            title: s.title || '',

            rows: s.rows.map((r) => ({
              title: r.title,
              description: r.description || '',
              rowId: r.id,
            })),
          })),

          footerText: footer || undefined,
        }),
    },
    {
      quoted,
      userJid: sock.user?.id
    }
  );

  await sock.relayMessage(jid, msg.message, {
    messageId: msg.key.id,

    additionalNodes: [
      {
        tag: 'biz',
        attrs: {},
        content: [
          {
            tag: 'list',
            attrs: {
              type: 'product_list',
              v: '2'
            }
          }
        ],
      },
    ],
  });

  return msg.key;
}

// ======================================================
// LISTA INTERATIVA NATIVA
// ======================================================

/*
Lista native_flow single_select.

Pode funcionar em Android e em clientes compatíveis.
No iOS, a renderização depende da versão do WhatsApp.

Suporta imagem e contextInfo.
*/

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

// Retorna o ID do botão de resposta rápida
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
// EXPORTAÇÕES
// ======================================================

export {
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
  sendCarousel
};

export const developer = 'Tosh Dev Oficial';
export const project = 'Tosh Sistem Tech V8';