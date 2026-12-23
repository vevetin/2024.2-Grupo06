import React from 'react';

export function Badge({variant = 'neutral', children}) {
  return <span className={`swiss-badge swiss-badge--${variant}`}>{children}</span>;
}

export function ResumoExecutivo({title = 'Resumo Executivo', meta, children}) {
  return (
    <section className="swiss-exec-summary" aria-label={title}>
      <div className="swiss-exec-summary__head">
        <p className="swiss-exec-summary__title">{title}</p>
        {meta && <span className="swiss-exec-summary__meta">{meta}</span>}
      </div>
      <div className="swiss-exec-summary__body">{children}</div>
    </section>
  );
}

export function AntesDepois({
  beforeSrc,
  beforeAlt,
  beforeLabel = 'Portal Atual (Antes)',
  beforeBadge = 'Problema',
  beforeCaption,
  afterSrc,
  afterAlt,
  afterLabel = 'Proposta de Reprojeto (Depois)',
  afterBadge = 'Solução',
  afterCaption,
}) {
  return (
    <div className="swiss-compare" data-zoomable="true">
      <div className="swiss-compare__col">
        <div className="swiss-compare__header">
          <span className="swiss-compare__label">{beforeLabel}</span>
          <Badge variant="danger">{beforeBadge}</Badge>
        </div>
        <img src={beforeSrc} alt={beforeAlt} />
        {beforeCaption && <p className="swiss-compare__caption">{beforeCaption}</p>}
      </div>
      <div className="swiss-compare__col">
        <div className="swiss-compare__header">
          <span className="swiss-compare__label">{afterLabel}</span>
          <Badge variant="success">{afterBadge}</Badge>
        </div>
        <img src={afterSrc} alt={afterAlt} />
        {afterCaption && <p className="swiss-compare__caption">{afterCaption}</p>}
      </div>
    </div>
  );
}

export function PersonaCard({
  name,
  role,
  type,
  badgeVariant = 'info',
  photo,
  summary,
  goals,
  skills,
  requirements,
  tasks,
  origin,
}) {
  return (
    <article className="swiss-persona">
      <div className="swiss-persona__aside">
        <img className="swiss-persona__photo" src={photo} alt={`Retrato ilustrativo de ${name}`} data-no-zoom="true" />
        <Badge variant={badgeVariant}>{type}</Badge>
      </div>
      <div>
        <h3 className="swiss-persona__name">{name}</h3>
        <p className="swiss-persona__role">{role}</p>
        {summary && <p style={{marginTop: '0.6rem', marginBottom: 0, fontSize: '0.92rem'}}>{summary}</p>}
        <div className="swiss-persona__grid">
          {goals && (
            <div>
              <span className="swiss-persona__field-label">Objetivos</span>
              <p className="swiss-persona__field-val">{goals}</p>
            </div>
          )}
          {skills && (
            <div>
              <span className="swiss-persona__field-label">Familiaridade Digital</span>
              <p className="swiss-persona__field-val">{skills}</p>
            </div>
          )}
          {tasks && (
            <div>
              <span className="swiss-persona__field-label">Tarefas Principais</span>
              <p className="swiss-persona__field-val">{tasks}</p>
            </div>
          )}
          {requirements && (
            <div>
              <span className="swiss-persona__field-label">Requisitos de IHC</span>
              <p className="swiss-persona__field-val">{requirements}</p>
            </div>
          )}
          {origin && (
            <div style={{gridColumn: '1 / -1'}}>
              <span className="swiss-persona__field-label">Rastreabilidade</span>
              <p className="swiss-persona__field-val">{origin}</p>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export function ColorPalette({tokens}) {
  return (
    <div className="swiss-swatches">
      {tokens.map((token) => (
        <div className="swiss-swatch" key={token.hex + token.name}>
          <div
            className="swiss-swatch__color"
            style={{
              backgroundColor: token.hex,
              color: token.textColor || '#FFFFFF',
            }}>
            <span>{token.hex}</span>
            <span>{token.contrast}</span>
          </div>
          <div className="swiss-swatch__info">
            <div className="swiss-swatch__name">{token.name}</div>
            {token.token && <div className="swiss-swatch__token">{token.token}</div>}
            <div className="swiss-swatch__usage">{token.usage}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function NeutralRamp({steps}) {
  return (
    <div className="swiss-neutral-strip" aria-label="Escala neutra funcional">
      {steps.map((step) => (
        <div className="swiss-neutral-step" key={step.token}>
          <div
            className="swiss-neutral-step__fill"
            style={{
              backgroundColor: step.hex,
              color: step.textColor,
            }}>
            <span>{step.step}</span>
            <span>{step.hex}</span>
          </div>
          <div className="swiss-neutral-step__meta">
            <strong>{step.name}</strong>
            <br />
            {step.usage}
          </div>
        </div>
      ))}
    </div>
  );
}

export function StatusPalette({statuses}) {
  return (
    <div className="swiss-status-grid">
      {statuses.map((st) => (
        <div className="swiss-status-card" key={st.name}>
          <div className="swiss-status-card__pair">
            <div
              className="swiss-status-card__base"
              style={{backgroundColor: st.baseHex, color: st.baseInk}}>
              <span>Base · {st.baseHex}</span>
              <span>{st.baseContrast}</span>
            </div>
            <div
              className="swiss-status-card__container"
              style={{
                backgroundColor: st.containerHex,
                color: st.containerInk,
                borderLeft: `3px solid ${st.baseHex}`,
              }}>
              <span>Container · {st.containerHex}</span>
              <span>{st.containerContrast}</span>
            </div>
          </div>
          <div className="swiss-status-card__body">
            <div className="swiss-status-card__title">{st.name}</div>
            {st.usage}
          </div>
        </div>
      ))}
    </div>
  );
}

export function ResponsiveGridSpec() {
  const specs = [
    {label: 'Desktop (≥ 1024px) — 12 colunas · gutter 24px · margem 40px', cols: 12},
    {label: 'Tablet (640px – 1023px) — 8 colunas · gutter 16px · margem 24px', cols: 8},
    {label: 'Mobile (< 640px · 82,4% do perfil) — 4 colunas · gutter 16px · margem 16px', cols: 4},
  ];
  return (
    <div className="swiss-grid-demo" aria-label="Especificação de grid responsivo 12/8/4 colunas">
      {specs.map((spec) => (
        <div key={spec.label}>
          <div style={{fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.35rem', color: 'var(--swiss-ink)'}}>
            {spec.label}
          </div>
          <div
            className="swiss-grid-demo__row"
            style={{gridTemplateColumns: `repeat(${spec.cols}, minmax(0, 1fr))`}}>
            {Array.from({length: spec.cols}, (_, idx) => (
              <div className="swiss-grid-demo__col" key={idx}>
                {idx + 1}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

const ICON_GROUPS = [
  {
    title: 'Navegação e Serviços Públicos (8 ícones)',
    note: 'Silhuetas sólidas em grade 24×24px (padrão Gov.br DS / USWDS), sempre acompanhadas de rótulo textual.',
    items: [
      {
        id: 'ic-inicio',
        label: 'Início',
        usage: 'Retorno à página inicial do portal',
        svg: (
          <path d="M12 3.2L3 10.5V21h6.5v-6h5v6H21V10.5L12 3.2Z" />
        ),
      },
      {
        id: 'ic-busca',
        label: 'Busca',
        usage: 'Pesquisa global de serviços e atos',
        svg: (
          <>
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M10.5 3.5a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm0 2.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Z"
            />
            <path d="M15.8 14.4l4.8 4.8a1.25 1.25 0 0 1-1.77 1.77l-4.8-4.8 1.77-1.77Z" />
          </>
        ),
      },
      {
        id: 'ic-transparencia',
        label: 'Transparência / e-SIC',
        usage: 'Receitas, despesas e acesso à informação',
        svg: (
          <>
            <path d="M12 2.5L2.5 7.5V9.5h19V7.5L12 2.5Z" />
            <path d="M4.5 11h2.5v6.5H4.5V11Zm6.25 0h2.5v6.5h-2.5V11Zm6.25 0h2.5v6.5H17V11Z" />
            <path d="M2.5 19h19v2.25h-19V19Z" />
          </>
        ),
      },
      {
        id: 'ic-licitacoes',
        label: 'Licitações e Contratos',
        usage: 'Editais, atas e contratos públicos',
        svg: (
          <>
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M5 2.5A1.5 1.5 0 0 0 3.5 4v16A1.5 1.5 0 0 0 5 21.5h14a1.5 1.5 0 0 0 1.5-1.5V9h-5.5A1.5 1.5 0 0 1 13.5 7.5V2.5H5Zm2.5 9.25h9v1.75h-9v-1.75Zm0 3h9v1.75h-9v-1.75Zm0 3H13v1.75H7.5v-1.75Z"
            />
            <path d="M15 2.5V7.5h5L15 2.5Z" />
          </>
        ),
      },
      {
        id: 'ic-saude',
        label: 'Saúde / Agendamento',
        usage: 'Consultas e UBS (substitui máscara COVID)',
        svg: (
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M6 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V6a3 3 0 0 0-3-3H6Zm4.5 3.5h3v4h4v3h-4v4h-3v-4h-4v-3h4v-4Z"
          />
        ),
      },
      {
        id: 'ic-nfe',
        label: 'Nota Fiscal (NF-e)',
        usage: 'Emissão e consulta de notas municipais',
        svg: (
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M5.5 2.5a1 1 0 0 0-1 1v18L7 19.75 9.5 21.5 12 19.75l2.5 1.75L17 19.75l2.5 1.75v-18a1 1 0 0 0-1-1h-13ZM8 6.5h8v2H8v-2Zm0 4.25h5v1.75H8v-1.75Zm6.5 0H16v1.75h-1.5v-1.75ZM8 14.25h5V16H8v-1.75Zm6.5 0H16V16h-1.5v-1.75Z"
          />
        ),
      },
      {
        id: 'ic-ouvidoria',
        label: 'Ouvidoria',
        usage: 'Manifestações, denúncias e Fale Conosco',
        svg: (
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M4.5 3.5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2H6V21l4.2-3.5h9.3a2 2 0 0 0 2-2v-10a2 2 0 0 0-2-2h-15Zm2 4.5h11v1.8h-11V8Zm0 3.8H14v1.8H6.5v-1.8Z"
          />
        ),
      },
      {
        id: 'ic-noticias',
        label: 'Notícias / Diário',
        usage: 'Comunicados oficiais e publicações',
        svg: (
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M4 4a1.5 1.5 0 0 0-1.5 1.5v13a2 2 0 0 0 2 2h15a2 2 0 0 0 2-2v-10A1.5 1.5 0 0 0 20 7h-2.5V5.5A1.5 1.5 0 0 0 16 4H4Zm1.5 3h9v3h-9V7Zm0 5h9v1.75h-9V12Zm0 3.25H12V17H5.5v-1.75Zm12-5.75h1.75V18H17.5V9.5Z"
          />
        ),
      },
    ],
  },
  {
    title: 'Ações de Interface (4 ícones)',
    note: 'Downloads combinam um único ícone sólido com badge textual (PDF, CSV, JSON), eliminando microtexto ilegível.',
    items: [
      {
        id: 'ic-download',
        label: 'Download',
        usage: 'Pareado com badge textual: PDF · CSV · JSON',
        svg: (
          <>
            <path d="M10.75 3h2.5v8.5h3.25L12 16.5l-4.5-5h3.25V3Z" />
            <path d="M4 17.5h2.25v1.75h11.5V17.5H20V20a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 20v-2.5Z" />
          </>
        ),
      },
      {
        id: 'ic-filtrar',
        label: 'Filtrar',
        usage: 'Refino de consultas em Licitações e e-SIC',
        svg: (
          <path d="M3 4.5a1 1 0 0 1 1-1h16a1 1 0 0 1 .78 1.62L14.5 13v6.5a1 1 0 0 1-1.45.89l-3-1.5a1 1 0 0 1-.55-.89V13L3.22 5.12A1 1 0 0 1 3 4.5Z" />
        ),
      },
      {
        id: 'ic-voltar',
        label: 'Voltar',
        usage: 'Retorno explícito em fluxos e formulários',
        svg: (
          <path d="M11.5 4.75L4.25 12l7.25 7.25 1.77-1.77-4.23-4.23H20v-2.5H9.04l4.23-4.23-1.77-1.77Z" />
        ),
      },
      {
        id: 'ic-externo',
        label: 'Link Externo',
        usage: 'Sinaliza abertura de sistema externo',
        svg: (
          <>
            <path d="M4.5 5A1.5 1.5 0 0 0 3 6.5v13A1.5 1.5 0 0 0 4.5 21h13a1.5 1.5 0 0 0 1.5-1.5V13h-2.5v5.5h-11v-11H11V5H4.5Z" />
            <path d="M13.5 3v2.5h3.73l-6.61 6.62 1.76 1.76L19 7.27V11h2.5V3h-8Z" />
          </>
        ),
      },
    ],
  },
  {
    title: 'Feedback e Status (4 ícones com redundância de forma · WCAG 1.4.1)',
    note: 'Cada estado combina cor semântica + geometria distinta (círculo, triângulo, octógono e quadrado/círculo), garantindo leitura independente de cor.',
    items: [
      {
        id: 'ic-sucesso',
        label: 'Sucesso',
        usage: 'Círculo + marca de confirmação (AAA)',
        statusClass: 'swiss-icon-glyph--success',
        svg: (
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19ZM7.3 12.2l1.4-1.4 1.8 1.8 4.9-4.9 1.4 1.4-6.3 6.3-3.2-3.2Z"
          />
        ),
      },
      {
        id: 'ic-aviso',
        label: 'Aviso',
        usage: 'Triângulo + exclamação (tinta escura sobre amarelo)',
        statusClass: 'swiss-icon-glyph--warning',
        svg: (
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M10.7 3.7a1.5 1.5 0 0 1 2.6 0l8.2 14.3a1.5 1.5 0 0 1-1.3 2.25H3.8a1.5 1.5 0 0 1-1.3-2.25L10.7 3.7ZM11 8.75h2V14h-2V8.75Zm0 6.75h2v2h-2v-2Z"
          />
        ),
      },
      {
        id: 'ic-erro',
        label: 'Erro',
        usage: 'Octógono + X (forma de parada)',
        statusClass: 'swiss-icon-glyph--danger',
        svg: (
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M8.25 3h7.5L21 8.25v7.5L15.75 21h-7.5L3 15.75v-7.5L8.25 3Zm.95 4.8L7.8 9.2 10.6 12l-2.8 2.8 1.4 1.4L12 13.4l2.8 2.8 1.4-1.4L13.4 12l2.8-2.8-1.4-1.4L12 10.6 9.2 7.8Z"
          />
        ),
      },
      {
        id: 'ic-info',
        label: 'Informação',
        usage: 'Círculo + "i" institucional',
        statusClass: 'swiss-icon-glyph--info',
        svg: (
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19ZM11 7h2v2h-2V7Zm0 3.75h2V17h-2v-6.25Z"
          />
        ),
      },
    ],
  },
];

export function IconCatalog() {
  return (
    <div className="swiss-icon-catalog" aria-label="Catálogo canônico de 16 ícones sólidos em grade 24x24px">
      {ICON_GROUPS.map((group) => (
        <section className="swiss-icon-group" key={group.title}>
          <div className="swiss-icon-group__head">
            <h4 className="swiss-icon-group__title">{group.title}</h4>
            <p className="swiss-icon-group__note">{group.note}</p>
          </div>
          <div className="swiss-icon-grid">
            {group.items.map((item) => (
              <div className="swiss-icon-card" key={item.id}>
                <div className={`swiss-icon-glyph ${item.statusClass || ''}`}>
                  <svg
                    viewBox="0 0 24 24"
                    width="24"
                    height="24"
                    fill="currentColor"
                    aria-hidden="true"
                    focusable="false">
                    {item.svg}
                  </svg>
                </div>
                <div className="swiss-icon-meta">
                  <div className="swiss-icon-label">{item.label}</div>
                  <div className="swiss-icon-token">{item.id}</div>
                  <div className="swiss-icon-usage">{item.usage}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export function InteractionSpecimen() {
  return (
    <div className="swiss-specimen-grid" aria-label="Espécime interativo de componentes e estados acessíveis">
      <div className="swiss-specimen-panel">
        <div className="swiss-specimen-panel__head">
          <span>Botões e Ações (alvo mínimo 44×44 px · teste Hover e Tab)</span>
        </div>
        <div className="swiss-specimen-actions">
          <button type="button" className="swiss-demo-btn swiss-demo-btn--primary">
            Enviar Solicitação
          </button>
          <button type="button" className="swiss-demo-btn swiss-demo-btn--secondary">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
              <path d="M11.5 4.75L4.25 12l7.25 7.25 1.77-1.77-4.23-4.23H20v-2.5H9.04l4.23-4.23-1.77-1.77Z" />
            </svg>
            Voltar
          </button>
          <button type="button" className="swiss-demo-btn swiss-demo-btn--disabled" disabled>
            Indisponível
          </button>
        </div>
        <div className="swiss-specimen-download">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
            <path d="M10.75 3h2.5v8.5h3.25L12 16.5l-4.5-5h3.25V3Z" />
            <path d="M4 17.5h2.25v1.75h11.5V17.5H20V20a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 20v-2.5Z" />
          </svg>
          <span className="swiss-specimen-download__name">Edital de Licitação nº 04/2026</span>
          <Badge variant="info">PDF</Badge>
          <span className="swiss-specimen-download__size">420 KB</span>
        </div>
      </div>

      <div className="swiss-specimen-panel">
        <div className="swiss-specimen-panel__head">
          <span>Campos com &lt;label&gt; persistente e erro via aria-describedby</span>
        </div>
        <div className="swiss-specimen-fields">
          <div className="swiss-demo-field">
            <label htmlFor="specimen-cpf" className="swiss-demo-label">
              CPF do Solicitante (obrigatório)
            </label>
            <input
              id="specimen-cpf"
              type="text"
              className="swiss-demo-input"
              defaultValue="123.456.789-00"
              aria-describedby="specimen-cpf-help"
            />
            <span id="specimen-cpf-help" className="swiss-demo-help">
              Informe os 11 dígitos. O foco por Tab exibe anel #FFCD07.
            </span>
          </div>
          <div className="swiss-demo-field">
            <label htmlFor="specimen-email" className="swiss-demo-label">
              E-mail para acompanhamento do protocolo
            </label>
            <input
              id="specimen-email"
              type="email"
              className="swiss-demo-input swiss-demo-input--error"
              defaultValue="cidadao@novaiorque"
              aria-invalid="true"
              aria-describedby="specimen-email-err"
            />
            <span id="specimen-email-err" className="swiss-demo-error" role="alert">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M8.25 3h7.5L21 8.25v7.5L15.75 21h-7.5L3 15.75v-7.5L8.25 3Zm.95 4.8L7.8 9.2 10.6 12l-2.8 2.8 1.4 1.4L12 13.4l2.8 2.8 1.4-1.4L13.4 12l2.8-2.8-1.4-1.4L12 10.6 9.2 7.8Z"
                />
              </svg>
              Digite um e-mail completo (ex.: nome@dominio.com.br).
            </span>
          </div>
        </div>
      </div>

      <div className="swiss-specimen-panel swiss-specimen-panel--wide">
        <div className="swiss-specimen-panel__head">
          <span>Feedback Semântico (Cor + Silhueta Geométrica · WCAG 1.4.1 AAA)</span>
        </div>
        <div className="swiss-specimen-alerts">
          <div className="swiss-demo-alert swiss-demo-alert--success">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19ZM7.3 12.2l1.4-1.4 1.8 1.8 4.9-4.9 1.4 1.4-6.3 6.3-3.2-3.2Z"
              />
            </svg>
            <div>
              <strong>Protocolo nº 2026-00418 registrado.</strong> Uma cópia foi enviada para o e-mail informado.
            </div>
          </div>
          <div className="swiss-demo-alert swiss-demo-alert--warning">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M10.7 3.7a1.5 1.5 0 0 1 2.6 0l8.2 14.3a1.5 1.5 0 0 1-1.3 2.25H3.8a1.5 1.5 0 0 1-1.3-2.25L10.7 3.7ZM11 8.75h2V14h-2V8.75Zm0 6.75h2v2h-2v-2Z"
              />
            </svg>
            <div>
              <strong>Prazo próximo do encerramento.</strong> Revise os documentos anexados antes de confirmar o envio.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
