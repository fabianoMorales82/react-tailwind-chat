# PRD — Jarvis de Bonieky

**Versão:** 1.0  
**Status:** Pronto para implementação  
**Stack:** Vite + React + TypeScript + Tailwind CSS v4  
**Base:** [.docs/brain-dump.md](./brain-dump.md)

---

## 1. Visão geral

Interface inicial de chat com IA, inspirada em produtos como ChatGPT, Claude e Grok. Nesta primeira versão, o foco é **apenas a camada visual e interativa** — sem integração com backend, API ou lógica de envio de mensagens.

O produto se chama **Jarvis de Bonieky** e deve transmitir uma sensação de assistente inteligente, com tema escuro e identidade visual em tom de azul marinho.

---

## 2. Objetivos

| Objetivo | Descrição |
|---|---|
| Interface fiel ao conceito | Reproduzir o layout descrito no brain-dump com fidelidade visual |
| Componentização limpa | Componentes reutilizáveis em `src/components`, sem duplicação desnecessária |
| Mobile-first | Layout responsivo desde o início, priorizando telas pequenas |
| Base para evolução | Estrutura preparada para futura integração com backend de IA |

---

## 3. Fora de escopo (v1)

- Integração com API ou modelo de IA
- Envio real de mensagens ou exibição de histórico de chat
- Autenticação de usuário
- Persistência de estado (localStorage, banco de dados)
- Animações complexas ou micro-interações elaboradas
- Testes automatizados (a menos que solicitados separadamente)
- Internacionalização (UI em português fixo)

---

## 4. Layout e hierarquia visual

A tela é uma **página única**, centralizada vertical e horizontalmente, ocupando a viewport inteira.

```
┌─────────────────────────────────────────┐
│                                         │
│         Jarvis de Bonieky               │  ← Título do projeto
│                                         │
│      [ Rápido ]  [ Especialista ]       │  ← Tabs de modo
│                                         │
│  ┌─────────────────────────────────┐    │
│  │                                 │    │
│  │   Campo de busca (textarea)     │    │
│  │                                 │    │
│  │  [Pensamento profundo] [Pesq.]  │ 🡢 │  ← Toggles à esq. / Enviar à dir.
│  └─────────────────────────────────┘    │
│                                         │
└─────────────────────────────────────────┘
```

### 4.1 Ordem dos elementos (de cima para baixo)

1. **Título** — "Jarvis de Bonieky"
2. **Tabs de modo** — "Rápido" e "Especialista" (apenas 2 opções; a menção a "3 tabs" no brain-dump foi um erro)
3. **Área de busca** — container com textarea e controles internos na parte inferior

### 4.2 Posicionamento

- Conteúdo principal centralizado no meio da tela (vertical e horizontalmente)
- Em mobile: padding lateral adequado para não colar nas bordas
- Em desktop: largura máxima do container de busca para manter legibilidade (~640–768px)

---

## 5. Especificações de UI

### 5.1 Tema e cores

| Token | Diretriz |
|---|---|
| Fundo | Escuro (dark), tom predominante azul marinho |
| Texto principal | Claro, alto contraste sobre o fundo escuro |
| Acentos | Variações de azul marinho para estados ativos, bordas e botões |
| Estados inativos | Tons mais suaves/muted do mesmo palette |

> **Nota:** Valores hex específicos ficam a critério da implementação, desde que respeitem o tom azul marinho e o contraste acessível (WCAG AA mínimo para texto).

### 5.2 Título

- Texto: `Jarvis de Bonieky`
- Posição: acima das tabs
- Tipografia destacada, proporcional ao tamanho da tela (mobile-first)

### 5.3 Tabs de modo

| Tab | Comportamento |
|---|---|
| Rápido | Selecionável; uma tab ativa por vez |
| Especialista | Selecionável; uma tab ativa por vez |

- Estado padrão ao carregar: **Rápido** selecionado
- Tab ativa: destaque visual claro (cor de fundo, borda ou underline)
- Tab inativa: visual discreto, clicável
- Por enquanto, a seleção **não altera comportamento funcional** — apenas estado visual

### 5.4 Área de busca (container)

Container arredondado com borda sutil, contendo:

#### Textarea (campo principal)

- Tipo: **multilinha** (estilo ChatGPT)
- Cresce conforme o conteúdo (auto-resize) ou aceita múltiplas linhas com scroll interno
- Placeholder sugerido: `Pergunte ao Jarvis...` (ajustável na implementação)
- Sem ação ao pressionar Enter (ou Enter apenas quebra linha; sem envio)

#### Controles inferiores — lado esquerdo

Dois botões toggle (liga/desliga):

| Botão | Comportamento |
|---|---|
| Pensamento profundo | Toggle on/off com feedback visual de estado ativo |
| Pesquisa Inteligente | Toggle on/off com feedback visual de estado ativo |

- Estado padrão: ambos **desligados**
- Podem estar ativos simultaneamente
- Por enquanto, toggles **não disparam nenhuma ação** além de mudar o estado visual

#### Controles inferiores — lado direito

| Elemento | Comportamento |
|---|---|
| Botão Enviar | Arredondado (circular ou pill) |

- **Desabilitado** quando o textarea estiver vazio (apenas espaços em branco conta como vazio)
- **Habilitado** quando houver texto
- Ao clicar (quando habilitado): **nenhuma ação** — apenas elemento visual nesta versão
- Ícone de envio (seta ou similar) recomendado; sem texto no botão

---

## 6. Comportamento e estados

### 6.1 Estado da aplicação (v1)

Gerenciado com `useState` local nos componentes ou em um componente pai — sem biblioteca de estado externa.

```ts
// Estado mínimo esperado
{
  mode: 'rapido' | 'especialista',       // tab ativa
  deepThinking: boolean,                  // toggle Pensamento profundo
  smartSearch: boolean,                   // toggle Pesquisa Inteligente
  message: string,                        // conteúdo do textarea
}
```

### 6.2 Interações

| Ação | Resultado |
|---|---|
| Clicar em tab | Altera tab ativa |
| Clicar em toggle | Alterna estado on/off do toggle |
| Digitar no textarea | Atualiza texto; habilita/desabilita botão Enviar |
| Clicar em Enviar (com texto) | Nenhuma ação |
| Clicar em Enviar (sem texto) | Botão desabilitado, sem resposta |

---

## 7. Responsividade (mobile-first)

### Breakpoints de referência (Tailwind)

| Breakpoint | Comportamento |
|---|---|
| `< sm` (mobile) | Layout em coluna; padding lateral ~16px; tabs e toggles empilham se necessário |
| `sm–md` (tablet) | Container de busca com largura fluida |
| `≥ lg` (desktop) | Container centralizado com `max-width`; espaçamento generoso |

### Regras mobile-first

- Tamanhos de toque mínimos: **44×44px** para botões e toggles
- Textarea ocupa largura total do container
- Toggles na parte inferior não devem sobrepor o botão Enviar em telas estreitas — usar `flex-wrap` ou reduzir padding se necessário
- Título e tabs legíveis sem zoom em telas de 320px de largura

---

## 8. Arquitetura de componentes

Estrutura sugerida em `src/components/`:

```
src/
├── App.tsx                          # Composição da página
├── components/
│   ├── layout/
│   │   └── ChatLayout.tsx           # Container centralizado, fundo dark
│   ├── header/
│   │   └── ProjectTitle.tsx         # "Jarvis de Bonieky"
│   ├── mode/
│   │   ├── ModeTabs.tsx             # Container das tabs
│   │   └── ModeTab.tsx              # Tab individual (reutilizável)
│   ├── search/
│   │   ├── SearchBox.tsx            # Container da área de busca
│   │   ├── SearchTextarea.tsx       # Textarea multilinha
│   │   └── SearchControls.tsx       # Barra inferior (toggles + enviar)
│   └── ui/
│       ├── ToggleButton.tsx         # Botão toggle reutilizável
│       └── SendButton.tsx           # Botão enviar arredondado
```

### Princípios de componentização

- **Um componente, uma responsabilidade** — evitar componentes que misturam layout, lógica e estilo sem necessidade
- **Reutilizar** `ToggleButton` para "Pensamento profundo" e "Pesquisa Inteligente"
- **Reutilizar** `ModeTab` para "Rápido" e "Especialista"
- **Evitar** criar componentes para elementos usados uma única vez sem benefício claro (ex.: não extrair um `Div` genérico)
- Props tipadas com TypeScript em todos os componentes

---

## 9. Estilização

- **Tailwind CSS v4** via `@import "tailwindcss"` em `src/index.css` (já configurado)
- Preferir classes utilitárias do Tailwind; extrair para `@theme` ou variáveis CSS apenas se houver repetição significativa de tokens de cor
- Tema escuro aplicado no nível do layout raiz (`ChatLayout` ou `App`)
- Sem biblioteca de componentes externa (shadcn, MUI, etc.) nesta versão

---

## 10. Acessibilidade

| Requisito | Implementação |
|---|---|
| Botões e toggles | Elementos `<button>` nativos com `aria-pressed` nos toggles |
| Tabs | `role="tablist"`, `role="tab"`, `aria-selected` na tab ativa |
| Textarea | `<label>` associado ou `aria-label` descritivo |
| Botão Enviar | `aria-label="Enviar mensagem"`; `disabled` quando vazio |
| Contraste | Texto e controles com contraste mínimo WCAG AA |
| Foco | Estados de `:focus-visible` visíveis em todos os elementos interativos |

---

## 11. Critérios de aceite

### Layout e visual

- [ ] Tela com fundo escuro em tom azul marinho
- [ ] Título "Jarvis de Bonieky" visível acima das tabs
- [ ] Duas tabs: "Rápido" e "Especialista", com "Rápido" selecionado por padrão
- [ ] Área de busca centralizada no meio da tela
- [ ] Textarea multilinha dentro da área de busca

### Controles

- [ ] Toggle "Pensamento profundo" funcional (liga/desliga com feedback visual)
- [ ] Toggle "Pesquisa Inteligente" funcional (liga/desliga com feedback visual)
- [ ] Botão Enviar arredondado no canto inferior direito da área de busca
- [ ] Botão Enviar desabilitado quando textarea vazio
- [ ] Botão Enviar habilitado quando há texto no textarea

### Técnico

- [ ] Projeto compila sem erros (`npm run build`)
- [ ] Lint passa (`npm run lint`)
- [ ] Componentes organizados em `src/components/`
- [ ] TypeScript sem erros de tipo
- [ ] Layout responsivo e mobile-first (testado em 320px, 768px e 1280px)

### Comportamento (v1)

- [ ] Nenhuma ação de busca ou envio real implementada
- [ ] Clicar em Enviar não produz efeito colateral

---

## 12. Ordem de implementação sugerida

1. **Fundação** — `ChatLayout` com fundo dark e centralização; `ProjectTitle`
2. **Tabs** — `ModeTab` + `ModeTabs` com estado de seleção
3. **Área de busca** — `SearchBox` + `SearchTextarea` com auto-resize
4. **Controles** — `ToggleButton`, toggles, `SendButton` com lógica de disabled
5. **Responsividade** — Ajustes mobile-first e testes em breakpoints
6. **Acessibilidade** — ARIA, foco, contraste
7. **Polish** — Refinamento visual, espaçamentos, estados hover/active

---

## 13. Evolução futura (referência, não implementar agora)

- Integração com API de IA (streaming de respostas)
- Histórico de mensagens e área de chat acima do input
- Efeito funcional dos modos "Rápido" vs "Especialista"
- Efeito funcional dos toggles "Pensamento profundo" e "Pesquisa Inteligente"
- Envio com Enter (Ctrl+Enter ou Enter simples)
- Persistência de preferências do usuário

---

## 14. Referências

- [Brain dump original](./brain-dump.md)
- Inspiração visual: ChatGPT, Claude, Grok (layout de input centralizado)
