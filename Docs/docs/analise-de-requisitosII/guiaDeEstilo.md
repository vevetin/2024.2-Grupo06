---
sidebar_position: 3
---

# Guia de Estilo

<ResumoExecutivo title="Resumo Executivo — Mini Design System (WCAG 2.1 AA · Gov.br)" meta="Requisitos II · Versão 2.0 Vigente">

Este documento consolida as diretrizes vigentes de layout, tipografia, iconografia, cores, interação e vocabulário para o portal da **Prefeitura Municipal de Nova Iorque (MA)** (`novaiorque.ma.gov.br`). Estruturado conforme **Barbosa et al. (2021)** e **Mayhew**, o guia opera como um **mini Design System auditado em WCAG 2.1 AA/AAA**, alinhado ao **Padrão Digital de Governo (Gov.br DS)**, ao **eMAG** e à realidade **mobile-first** do público (82,4% de acesso via celular).

</ResumoExecutivo>

## Introdução

Seguindo a estrutura proposta por **Barbosa et al. (2021)**<sup>[1](guiaDeEstilo.md#referências-bibliográficas)</sup>, este Guia de Estilo centraliza as decisões de projeto de interface e interação para assegurar consistência, acessibilidade e previsibilidade em todo o ciclo de vida do portal.

| Dimensão de Governança | Definição |
|---|---|
| **Objetivo** | Assegurar consistência visual, clareza comunicativa, acessibilidade (WCAG 2.1 AA / eMAG) e facilidade de manutenção no portal municipal. |
| **Escopo do Projeto** | **Produto específico (Web responsivo — Mobile, Tablet e Desktop)** para o portal `novaiorque.ma.gov.br`, herdando fundamentos do padrão governamental brasileiro (**Gov.br DS**). |
| **Público-Alvo do Guia** | Equipe de design (UX/UI), desenvolvedores front-end/back-end, gestores municipais de conteúdo e equipe de suporte/manutenção. |
| **Organização do Conteúdo** | Resultados de análise de uso → Elementos de interface (grid, tipografia, ícones, cores) → Elementos de interação e ação → Vocabulário e padrões de tela → Registro histórico (v1.0). |
| **Como Utilizar e Manter** | Consultar como referência normativa em toda nova tela, componente ou ajuste; atualizar o guia e sua tabela de versionamento sempre que padrões forem incluídos ou revisados. |

## Resultados de Análise

O levantamento do [perfil de usuários](../analise-de-requisitos/perfilDeUsuario.md) e do contexto de uso da Prefeitura Municipal de Nova Iorque (MA) fundamenta diretamente as regras técnicas deste guia:

- **Acesso prioritariamente móvel (82,4%):** exige layout *mobile-first* (grid 4/8/12 colunas), alvos de toque mínimos de `44×44 px` e formulários em coluna única no celular.
- **Diversidade de escolaridade e faixa etária (incluindo idosos, como a persona Carmen Lúcia, 68 anos):** impõe corpo de texto mínimo de `16 px`, linguagem cidadã livre de jargões burocráticos, ícones sólidos (*Filled*) sempre acompanhados de rótulo textual e navegação de retorno explícita.
- **Acessibilidade e tecnologia assistiva (58,8% avaliam portais municipais como pouco acessíveis):** exige contraste auditado ≥ 4,5:1 (AA/AAA), foco visível por teclado (`#FFCD07`), modo de Alto Contraste (eMAG) e redundância de forma nos estados semânticos.

## Elementos de Interface

### Disposição espacial e grid (Responsivo 12 / 8 / 4)

Alinhado ao [Padrão Digital de Governo — Grid](https://www.gov.br/ds/fundamentos-visuais/grid), o layout adota um sistema de grid responsivo em três faixas, garantindo leitura confortável em smartphones e tabelas densas no desktop:

<ResponsiveGridSpec />

| Breakpoint | Largura da Tela | Colunas | Gutter | Margem Lateral | Uso Prioritário |
|---|---|---:|---:|---:|---|
| **Mobile** *(padrão base — 82,4%)* | `< 640px` | 4 | `16px` | `16px` | Fluxos rápidos de cidadãos, consultas e formulários em coluna única |
| **Tablet** | `640px – 1023px` | 8 | `16px` | `24px` | Listagens, filtros em gaveta lateral e formulários em 2 colunas |
| **Desktop** | `≥ 1024px` | 12 | `24px` | `40px` | Tabelas de transparência, editais de licitação e gestão de NF-e |

### Tipografia e escala acessível

Para assegurar legibilidade superior em serviços públicos — especialmente em telas móveis e para leitores idosos —, adota-se a família neo-grotesca humanista **`IBM Plex Sans`** (fallback `system-ui, -apple-system, Segoe UI, Roboto, sans-serif`) combinada à monoespaçada **`IBM Plex Mono`** exclusivamente para protocolos, CNPJs, códigos e valores tabulares (`tabular-nums`).

| Papel Tipográfico | Tamanho (Desktop / Mobile) | Peso | Line-Height | Tracking | Uso |
|---|---|---|---|---|---|
| **H1 — Título de Página** | `2.25rem` (36px) / `1.75rem` (28px) | `700` | `1.15` | `-0.025em` | Título principal da página/serviço |
| **H2 — Seção** | `1.4rem` (22px) / `1.25rem` (20px) | `600` | `1.25` | `-0.015em` | Divisão de blocos de conteúdo |
| **H3 — Subseção** | `1.125rem` (18px) | `600` | `1.35` | `-0.01em` | Agrupamentos em formulários e relatórios |
| **Corpo (Body)** | `1rem` (**16px mínimo**) | `400` | `1.6` | `0` | Texto corrido (nunca usar peso `Light` abaixo de 16px) |
| **Rótulo / Label** | `0.875rem` (14px) | `600` | `1.4` | `0` | Rótulos `<label>` visíveis acima de todos os inputs |
| **Dados / Protocolos** | `0.875rem` (14px) `IBM Plex Mono` | `500` | `1.4` | `0` | Números de protocolo, processos, datas e métricas |

### Símbolos não tipográficos (Iconografia · Padrão Gov.br DS & Gestalt)

Seguindo a convergência dos principais sistemas governamentais e as evidências empíricas de usabilidade em IHC, este guia adota **ícones *Filled* (sólidos) geométricos em grade `24×24 px`** como família canônica única:

| Referência Governamental / IHC | Estilo Padrão | Justificativa Aplicada ao Portal de Nova Iorque (MA) |
|---|---|---|
| **Gov.br DS (Brasil)** | **Filled (Font Awesome Solid)** | Silhuetas sólidas mantêm reconhecimento rápido em telas móveis de baixa densidade e para cidadãos com baixa visão. |
| **USWDS (EUA)** | **Filled (Material Filled 24px)** | Maior massa óptica e contraste figura-fundo sem depender de traços finos sujeitos a serrilhamento. |
| **GOV.UK (Reino Unido)** | **Tipografia primeiro + Filled mínimos** | Evita ícones decorativos; restringe símbolos a navegação essencial, busca e alertas de alta pregnância. |
| **Regra de Consistência (Gestalt)** | **Família única (nunca misturar)** | É proibido combinar *Filled* e *Outline* aleatoriamente no mesmo menu. Caso se adote variação de estado em componentes futuros, usar regra binária explícita (*Outline `2px`* inativo → *Filled* ativo). |

#### Catálogo canônico de 16 ícones (SVG `24×24 px` · `currentColor`)

Todos os símbolos são construídos em grade `24×24 px` com área segura de `20×20 px` (`2 px` de respiro), preenchimento sólido via `currentColor` e cortes internos vazados (`evenodd`), garantindo adaptação automática ao **Modo Claro**, **Modo Escuro** e **Alto Contraste (eMAG)**:

<IconCatalog />

> **Regras normativas de escopo iconográfico:**
> 1. **Barra de Acessibilidade (eMAG):** os símbolos de **VLibras**, **Alto Contraste** e **Tamanho de Fonte (`A+`/`A-`)** não devem ser redesenhados — utilizar sempre os símbolos oficiais do Gov.br / VLibras.
> 2. **Downloads de arquivos:** utilizar um único ícone sólido `ic-download` acompanhado de badge textual legível (`PDF`, `CSV`, `JSON`) e tamanho do arquivo, eliminando microtextos dentro do pictograma.

#### Aplicação explícita dos Princípios de Gestalt e Acessibilidade (WCAG 2.1 / eMAG)

| Princípio / Critério | Regra Obrigatória no Portal |
|---|---|
| **Similaridade (Gestalt)** | Todos os 16 ícones compartilham peso visual (*Filled*), grade `24×24 px`, raios de canto compatíveis (`1,5–3 px`) e família de cor `currentColor`. |
| **Pregnância / Boa Forma (Gestalt)** | Cada pictograma representa um único conceito por silhueta geométrica limpa, sem microtextos embutidos e sem metáforas datadas. |
| **Proximidade (Gestalt)** | Em serviços públicos, **ícone nunca substitui o rótulo textual** (exceto busca/fechar amplamente convencionados). Manter `gap: 8px` entre ícone e texto dentro do mesmo bloco clicável. |
| **Figura-Fundo & Redundância (WCAG 1.4.1 / 1.4.11)** | Contraste mínimo de **3:1** para gráficos de interface (atingindo **7,33:1 AAA** com `#1351B4` sobre branco). Os 4 ícones de status combinam cor semântica + **geometria distinta** (círculo, triângulo, octógono e "i"). |
| **Escala, Alvo de Toque e Leitores de Tela** | Tamanhos permitidos: `16 px` (inline/badges), `20 px` (botões/menus) e `24 px` (cards de serviço). Área clicável mínima de **`44×44 px`**. Usar `aria-hidden="true"` quando houver rótulo visível ao lado, ou `aria-label` obrigatório quando o botão contiver apenas ícone. |

### Sistema de cores em 2 camadas (Padrão Gov.br DS · WCAG 2.1 AA/AAA)

Seguindo a arquitetura oficial do **Gov.br DS** e do **GOV.UK**, o sistema cromático separa **fundamentos** (Camada 1) de **papéis funcionais na interface** (Camada 2), eliminando cores decorativas sem função e garantindo contraste auditado em todos os modos de exibição.

#### Camada 1.1 — Marca (Azul Institucional Gov.br)

Ancorada no azul-marinho do brasão de Nova Iorque (MA), calibrada para a família *Blue Warm Vivid* do Gov.br DS para assegurar leitura confortável sem saturação excessiva:

<ColorPalette tokens={[
  { name: 'Blue-10 (Tint Suave)', token: '--gov-blue-10', hex: '#D4E5FF', textColor: '#0C326F', contrast: '9,67:1 AAA', usage: 'Item ativo na navegação, destaques suaves e fundo informativo.' },
  { name: 'Blue-60 (Interativo Claro)', token: '--gov-blue-60', hex: '#2670E8', textColor: '#FFFFFF', contrast: '4,60:1 AA', usage: 'Ações secundárias de destaque e realce sobre superfícies claras.' },
  { name: 'Blue-70 (Primária Oficial)', token: '--gov-blue-70', hex: '#1351B4', textColor: '#FFFFFF', contrast: '7,33:1 AAA', usage: 'Cor âncora da marca: botões primários (CTA), links e indicadores.' },
  { name: 'Blue-80 (Escuro / Hover)', token: '--gov-blue-80', hex: '#0C326F', textColor: '#FFFFFF', contrast: '12,34:1 AAA', usage: 'Estado hover/active de CTAs, cabeçalhos institucionais e texto sobre Blue-10.' }
]} />

#### Camada 1.2 — Escala Neutra (6 Degraus Funcionais)

Seis degraus sem redundância, cada um com papel único de fundo, superfície, filete ou tipografia:

<NeutralRamp steps={[
  { step: '0', token: '--gov-neutral-0', name: 'Branco', hex: '#FFFFFF', textColor: '#1B1B1B', usage: 'Fundo principal de leitura' },
  { step: '50', token: '--gov-neutral-50', name: 'Superfície', hex: '#F8F8F8', textColor: '#1B1B1B', usage: 'Cabeçalhos de tabela e resumos' },
  { step: '100', token: '--gov-neutral-100', name: 'Elevada', hex: '#EDEDED', textColor: '#1B1B1B', usage: 'Hover neutro e painéis secundários' },
  { step: '300', token: '--gov-neutral-300', name: 'Filete', hex: '#CCCCCC', textColor: '#1B1B1B', usage: 'Bordas 1px e divisórias de grid' },
  { step: '700', token: '--gov-neutral-700', name: 'Secundária', hex: '#555555', textColor: '#FFFFFF', usage: 'Legendas e metadados (7,46:1 AAA)' },
  { step: '900', token: '--gov-neutral-900', name: 'Tinta', hex: '#1B1B1B', textColor: '#FFFFFF', usage: 'Títulos e corpo (17,22:1 AAA)' }
]} />

#### Camada 1.3 — Feedback e Status (Pares Base + Container)

Cada estado semântico define um par **Base** (ícones, bordas e badges sólidos) e **Container** (alertas e banners de leitura longa), reservando o **Amarelo vivo `#FFCD07` com tinta escura** exclusivamente para *Aviso/Alerta* e destaque de foco por teclado:

<StatusPalette statuses={[
  {
    name: 'Sucesso (Success)',
    baseHex: '#168821',
    baseInk: '#FFFFFF',
    baseContrast: '4,59:1 AA',
    containerHex: '#E3F5E1',
    containerInk: '#0E5A15',
    containerContrast: '7,39:1 AAA',
    usage: 'Confirmações de envio, protocolos gerados no e-SIC/NF-e e itens Conformes.',
  },
  {
    name: 'Aviso / Alerta (Warning) & Foco',
    baseHex: '#FFCD07',
    baseInk: '#1B1B1B',
    baseContrast: '11,47:1 AAA',
    containerHex: '#FFF5C2',
    containerInk: '#332700',
    containerContrast: '13,34:1 AAA',
    usage: 'Reservado exclusivamente para alertas, pendências, prazos e anel de foco por teclado (:focus-visible).',
  },
  {
    name: 'Erro / Perigo (Danger)',
    baseHex: '#C91F0B',
    baseInk: '#FFFFFF',
    baseContrast: '5,70:1 AA',
    containerHex: '#FDECEB',
    containerInk: '#8C1305',
    containerContrast: '8,31:1 AAA',
    usage: 'Validação de formulário, ações destrutivas, erro 404 e itens Não Conformes.',
  },
  {
    name: 'Informação (Info)',
    baseHex: '#155BCB',
    baseInk: '#FFFFFF',
    baseContrast: '6,19:1 AA',
    containerHex: '#D4E5FF',
    containerInk: '#0C326F',
    containerContrast: '9,67:1 AAA',
    usage: 'Avisos institucionais neutros, dicas contextuais de preenchimento e notas técnicas.',
  }
]} />

#### Camada 2 — Tokens Semânticos (Claro, Escuro e Alto Contraste eMAG)

Os componentes consomem exclusivamente tokens semânticos, viabilizando alternância imediata entre **Modo Claro**, **Modo Escuro** e **Alto Contraste (eMAG)**:

| Token Semântico | Modo Claro | Modo Escuro | Alto Contraste (eMAG) | Papel na Interface |
|---|---|---|---|---|
| `--color-bg` | `#FFFFFF` | `#0E141B` | `#000000` | Fundo principal da página |
| `--color-surface` | `#F8F8F8` | `#151E29` | `#000000` *(borda `#FFFFFF`)* | Cards, tabelas e painéis |
| `--color-text-primary` | `#1B1B1B` *(17,2:1)* | `#F0F4F8` *(16,8:1)* | `#FFFFFF` *(21,0:1)* | Títulos, corpo e `<label>` |
| `--color-text-secondary` | `#555555` *(7,5:1)* | `#A6B3C2` *(8,7:1)* | `#FFFFFF` *(21,0:1)* | Metadados, legendas e ajuda |
| `--color-border` | `#CCCCCC` | `#2A3747` | `#FFFFFF` | Filetes `1px` e contornos de campos |
| `--color-interactive` | `#1351B4` *(7,3:1)* | `#68A3FF` *(7,3:1)* | `#FFFF00` *(19,6:1)* | Links, botões primários e abas ativas |
| `--color-interactive-hover` | `#0C326F` *(12,3:1)* | `#4A8FF8` | `#00FFFF` *(16,8:1)* | Estado hover / pressionado |
| `--color-focus-ring` | `#FFCD07` *(+ contorno `#1B1B1B`)* | `#FFCD07` *(12,3:1)* | `#FFFF00` *(19,6:1)* | Anel de foco por teclado (`Tab`) |
| `--color-status-success` | `#0E5A15` / `#E3F5E1` | `#4ADE80` / `rgba(74,222,128,.14)` | `#00FF00` / `#000000` | Feedback positivo e confirmações |
| `--color-status-warning` | `#332700` / `#FFF5C2` *(base `#FFCD07`)* | `#FFCD07` / `rgba(255,205,7,.14)` | `#FFFF00` / `#000000` | Alertas e atenção operacional |
| `--color-status-danger` | `#8C1305` / `#FDECEB` *(base `#C91F0B`)* | `#FF7B72` / `rgba(255,123,114,.14)` | `#FF5555` / `#000000` | Erros de validação e falhas críticas |
| `--color-status-info` | `#0C326F` / `#D4E5FF` *(base `#155BCB`)* | `#68A3FF` / `rgba(104,163,255,.14)` | `#00FFFF` / `#000000` | Orientações e informações neutras |

## Elementos de Interação e Ação

### Estilos de interação, seleção e aceleradores (eMAG)

Conforme a taxonomia de **Barbosa et al. (2021)**, o portal combina três estilos complementares de interação:

- **Menus e navegação orientada por tarefas:** menu principal plano (máximo 2 níveis), trilha de navegação (*breadcrumb*) em todas as páginas internas e botão explícito **Voltar** em fluxos de serviço.
- **Preenchimento de formulários guiados:** rótulo `<label>` persistente acima de cada campo, indicação explícita de obrigatoriedade, máscaras automáticas (CPF, CNPJ, data) e validação inline ao sair do campo (*onBlur*) e no envio.
- **Aceleradores e navegação por teclado (eMAG):** operação integral via `Tab` / `Shift+Tab`, `Enter` / `Espaço` para ativação, `Esc` para fechar menus/modais, além dos atalhos de salto obrigatórios do eMAG (`1` Ir para conteúdo, `2` Ir para menu, `3` Ir para busca, `4` Ir para rodapé).

### Espécime interativo e matriz de estados acessíveis

Todos os controles interativos mantêm **área mínima de `44×44 px`** (WCAG 2.5.5) e estados visualmente distinguíveis (passe o cursor ou navegue via `Tab` nos componentes abaixo):

<InteractionSpecimen />

| Estado | Botão Primário | Botão Secundário / Voltar | Campo de Formulário / Seletor |
|---|---|---|---|
| **Default** | Fundo `#1351B4`, texto `#FFFFFF` | Fundo `#FFFFFF`, borda `1px #1B1B1B`, texto `#1B1B1B` | Borda `1px #555555`, `<label>` `#1B1B1B`, fundo `#FFFFFF` |
| **Hover** | Fundo `#0C326F`, texto `#FFFFFF` | Fundo `#F8F8F8`, borda `#1351B4`, texto `#1351B4` | Borda `#1351B4` (itens de menu: fundo `#D4E5FF`, texto `#0C326F`) |
| **Focus-Visible** | Anel externo `3px solid #FFCD07` + contorno `1px #1B1B1B` | Anel externo `3px solid #FFCD07` + contorno `1px #1B1B1B` | Borda `2px solid #1351B4` + anel `#FFCD07` |
| **Error** | — | — | Borda `2px solid #C91F0B`, fundo `#FDECEB` e mensagem `#8C1305` via `aria-describedby` |
| **Disabled** | Fundo `#EDEDED`, texto `#555555` + cursor `not-allowed` | Fundo `#F8F8F8`, texto `#555555` | Campo `readonly`/`disabled` com contraste ≥ 4,5:1 se contiver dado legível |

## Vocabulário e Padrões de Telas

### Terminologia e linguagem cidadã

Alinhado ao princípio de **correspondência com as expectativas do usuário** (Barbosa et al.) e às diretrizes de Linguagem Simples do Governo Federal, siglas técnicas devem ser traduzidas ou acompanhadas de explicação imediata na interface:

| Termo Burocrático / Técnico (Evitar isolado) | Termo Padrão no Portal (Linguagem Cidadã) | Contexto de Uso |
|---|---|---|
| `e-SIC` *(isolado)* | **Acesso à Informação (e-SIC)** | Menu principal, cards da home e formulários de pedido |
| `NFS-e` / `Nota Fiscal Avulsa` | **Nota Fiscal de Serviços (NF-e)** | Serviços para empresas, MEI e prestadores |
| `Pregão Eletrônico / Dispensa` | **Licitações e Contratos** *(com filtro por modalidade)* | Portal da Transparência e listagem de editais |
| `Ouvidoria / Fale Conosco` *(duplicados)* | **Ouvidoria e Atendimento** | Canal único de manifestações, dúvidas e denúncias |
| `Diário Oficial Eletrônico` | **Publicações e Diário Oficial** | Atos normativos, portarias e decretos |
| `Erro 404 / Falha na requisição` | **Página não encontrada** + busca e link para Início | Telas de erro e recuperação |

### Tipos de tela

| Tipo de Tela | Estrutura Obrigatória | Exemplo no Portal |
|---|---|---|
| **Página Inicial (Home)** | Barra de acessibilidade eMAG → Cabeçalho + Busca global → Grade de serviços prioritários (máx. 8 atalhos com ícone + rótulo) → Notícias recentes → Rodapé institucional. | Início (`novaiorque.ma.gov.br`) |
| **Consulta e Listagem** | Breadcrumb → Título H1 → Painel de filtros recolhível no mobile → Lista/tabela com paginação clara e downloads no padrão `ic-download + Badge (PDF/CSV)`. | Licitações e Contratos, Transparência |
| **Formulário de Serviço** | Breadcrumb → Indicador de etapas → Coluna única (`max-width: 680px`) com `<label>` acima do campo → Ação secundária (**Voltar**) + CTA primário (**Continuar/Enviar**). | Pedido e-SIC, Emissão de NF-e, Agendamento de Saúde |
| **Confirmação e Protocolo** | Banner de sucesso (`#E3F5E1` / `#0E5A15`) → Número de protocolo em `IBM Plex Mono` → Resumo dos dados enviados → Ações de imprimir/baixar comprovante e retornar ao Início. | Recibo de protocolo e-SIC / Agendamento |
| **Erro e Suporte** | Mensagem em linguagem simples explicando o ocorrido → Ação direta de recuperação (voltar, tentar novamente ou buscar) → Link visível para Ouvidoria/FAQ. | Página 404, falha de envio |

### Sequências de diálogos e prevenção de erros

Fluxos formais de serviço público seguem uma **sequência progressiva padronizada em 3 etapas** para reduzir carga cognitiva e prevenir erros irreversíveis:

1. **Etapa 1 — Preenchimento guiado:** divisão em blocos lógicos curtos (Identificação → Detalhes da Solicitação → Anexos), exibindo indicador de progresso visível (`Etapa 1 de 3`) e textos de ajuda curtos abaixo dos campos sensíveis.
2. **Etapa 2 — Revisão explícita antes do envio:** apresentação de um resumo somente leitura dos dados preenchidos com botão **Editar** por seção, permitindo corrigir equívocos antes de protocolar a demanda.
3. **Etapa 3 — Confirmação e rastreabilidade:** exibição imediata do número de protocolo em `IBM Plex Mono`, prazo estimado de resposta e opção de download do comprovante em `PDF` — mantendo sempre preservada a opção de **Voltar** sem perda dos dados já digitados.

## Evolução e Registro Histórico (v1.0 · 2024 → v2.0 · 2026)

Para preservar integralmente a rastreabilidade acadêmica do trabalho desenvolvido em 2024.2 sem duplicar diretrizes no corpo normativo vigente, a tabela abaixo resume as evoluções realizadas e o bloco recolhível a seguir reúne as **Figuras 1 a 7 originais (2024)**:

| Dimensão | Versão 1.0 (2024) | Revisão 2.0 (Vigente) |
|---|---|---|
| **Grid** | Apenas desktop (8 colunas fixas) | Responsivo **12 / 8 / 4 colunas** (*mobile-first*, 82,4% celular) |
| **Tipografia** | `Roboto` com duplicidade "Texto 1" e `14px Light` | `IBM Plex Sans` + `IBM Plex Mono`, mínimo **`16px`** no corpo |
| **Iconografia** | Mistura *filled*/*outline*, 3 duplicatas, 6 ícones de arquivo ilegíveis e máscara COVID | **16 ícones *Filled* `24×24 px`** (Gov.br DS / USWDS), Gestalt explícita e `Download + Badge` |
| **Cores** | 8 cores genéricas Bootstrap + cinza `#ADB5BD` duplicado + baixo contraste em status | **Sistema em 2 camadas** (Azul Gov.br + 6 Neutros + 4 pares Base/Container + Claro/Escuro/eMAG) |
| **Interação e Vocabulário** | Hover branco-sobre-cinza sem contraste e texto genérico de vocabulário | Estados WCAG 2.1 auditados + espécime interativo + Glossário Cidadão e fluxo em 3 etapas |

<details className="swiss-history-details">
<summary>Expandir galeria histórica — Figuras 1 a 7 originais da Versão 1.0 (2024)</summary>

<p style={{ textAlign: 'center', fontSize: '15px' }}><b>Figura 1</b> — Grid inicial analisado (2024)</p>

![layout e grid](../analise-de-requisitosII/assets/grid.png)
<p style={{ textAlign: 'center', fontSize: '14px' }}>Autor: [Rodrigo Wendrel](https://github.com/rodwendrel) | Fonte: Figma, 2024</p>

<p style={{ textAlign: 'center', fontSize: '15px' }}><b>Figura 2</b> — Estilos tipográficos iniciais (2024)</p>
<center>
    ![tipografia](../analise-de-requisitosII/assets/tipografia.jfif)
</center>
<p style={{ textAlign: 'center', fontSize: '14px' }}>Autor: [Weverton Rodrigues](https://github.com/vevetin) | Fonte: Figma, 2024</p>

<p style={{ textAlign: 'center', fontSize: '15px' }}><b>Figura 3</b> — Ícones originais levantados no portal (2024)</p>
<center>
    ![icones-atuais](../analise-de-requisitosII/assets/icones-atuais.jfif)
</center>
<p style={{ textAlign: 'center', fontSize: '14px' }}>Autor: [Weverton Rodrigues](https://github.com/vevetin) | Fonte: Figma, 2024</p>

<p style={{ textAlign: 'center', fontSize: '15px' }}><b>Figura 4</b> — Primeira proposta de ícones (2024)</p>
<center>
    ![proposta](../analise-de-requisitosII/assets/proposta.jfif)
</center>
<p style={{ textAlign: 'center', fontSize: '14px' }}>Autor: [Weverton Rodrigues](https://github.com/vevetin) | Fonte: Figma, 2024</p>

<p style={{ textAlign: 'center', fontSize: '15px' }}><b>Figura 5</b> — Paleta de cores inicial (2024)</p>
<center>
    ![Paleta de cores](../analise-de-requisitosII/assets/cores.jfif)
</center>
<p style={{ textAlign: 'center', fontSize: '14px' }}>Autor: [Weverton Rodrigues](https://github.com/vevetin) | Fonte: Figma, 2024</p>

<p style={{ textAlign: 'center', fontSize: '15px' }}><b>Figura 6</b> — Botões e caixas de texto iniciais (2024)</p>
<center>
    ![Botões e caixas de texto](../analise-de-requisitosII/assets/botoes-e-caixas-de-texto.jfif)
</center>
<p style={{ textAlign: 'center', fontSize: '14px' }}>Autor: [Rodrigo Wendrel](https://github.com/rodwendrel) | Fonte: Figma, 2024</p>

<p style={{ textAlign: 'center', fontSize: '15px' }}><b>Figura 7</b> — Exemplo inicial de uso de cores no portal (2024)</p>
<center>
    ![Uso de cores](../analise-de-requisitosII/assets/uso-de-cores.svg)
</center>
<p style={{ textAlign: 'center', fontSize: '14px' }}>Autor: [Rodrigo Wendrel](https://github.com/rodwendrel) | Fonte: Figma, 2024</p>

</details>

## Referências Bibliográficas

> [1] BARBOSA, Simone D. J.; SILVA, Bruno Santana da; SILVEIRA, Milene Selbach; GASPARINI, Isabela; DARIN, Ticianne; BARBOSA, Gabriel Diniz Junqueira. *Interação Humano-Computador e Experiência do Usuário*. Autopublicação (Leanpub), 2021. Disponível em: https://leanpub.com/ihc-ux.

> [2] BARBOSA, Simone D. J.; SILVA, Bruno Santana da. *Interação Humano-Computador*. 1. ed. Rio de Janeiro: Elsevier, 2010, p. 50–51 (Princípios de Gestalt e Guia de Estilo).

> [3] BRASIL. Ministério da Gestão e da Inovação em Serviços Públicos. *Padrão Digital de Governo (Gov.br DS) — Fundamentos Visuais: Grid, Cores, Tipografia e Iconografia*. Disponível em: https://www.gov.br/ds/fundamentos-visuais/grid.

> [4] BRASIL. Ministério da Gestão e da Inovação em Serviços Públicos. *eMAG — Modelo de Acessibilidade em Governo Eletrônico*. Disponível em: https://www.gov.br/governodigital/pt-br/acessibilidade-e-usuario/acessibilidade-digital/padroes-web-em-governo-eletronico.

> [5] U.S. WEB DESIGN SYSTEM (USWDS). *Icons — Design System Guidance*. Disponível em: https://designsystem.digital.gov/components/icon/.

> [6] W3C. *Web Content Accessibility Guidelines (WCAG) 2.1*. Disponível em: https://www.w3.org/TR/WCAG21/.

> [7] PREFEITURA MUNICIPAL DE NOVA IORQUE (MA). *Portal Institucional*. Disponível em: https://www.novaiorque.ma.gov.br/.

## Histórico de Versão
---
| Versão | Data | Autor(es) | Descrição | Data de Revisão | Revisor(es) |
|:---:|:---:|---|---|:---:|---|
| 1.0 | 28/11/2024 | [Weverton Rodrigues](https://github.com/vevetin) | Criação do documento | 02/12/2024 | [Paulo Henrique](https://github.com/paulomh), [Pedro Luiz](https://github.com/pedroluizfo) |
| 1.1 | 30/11/2024 | [Weverton Rodrigues](https://github.com/vevetin) | Adição dos subtópicos tipografia, símbolos não tipográficos e cores | 02/12/2024 | [Paulo Henrique](https://github.com/paulomh), [Pedro Luiz](https://github.com/pedroluizfo) |
| 1.2 | 30/11/2024 | [Rodrigo Wendrel](https://github.com/rodwendrel) | Numeração das figuras, grid e layout, exemplo de uso de cores e atualização da bibliografia | 03/12/2024 | [Paulo Henrique](https://github.com/paulomh), [Pedro Luiz](https://github.com/pedroluizfo) |
| 2.0 | 2026 | [Weverton Rodrigues](https://github.com/vevetin) | Reestruturação completa em padrão Gov.br DS / WCAG 2.1 AA-AAA / eMAG: governança enxuta, grid 12/8/4, tipografia IBM Plex, 16 ícones Filled (24×24 px), cores em 2 camadas, espécime interativo de estados, Glossário Cidadão, padrões de tela/diálogo e consolidação das Figuras 1–7 no Apêndice Histórico | — | Revisão editorial |
