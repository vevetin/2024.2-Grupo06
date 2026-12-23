import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {AntesDepois, Badge} from '@site/src/components/SwissDocs';
import carouselImg from '@site/docs/analise-de-requisitosII/assets/carousel.png';
import propostaHomeImg from '@site/docs/design-avaliacao-desenvolvimento/nivel03/assets/proposta-tela-inicial-do-site.png';
import desempenhoSvg from '@site/docs/design-avaliacao-desenvolvimento/nivel03/assets/grafico-comparacao-desempenho.svg';
import styles from './index.module.css';

const services = [
  {
    name: 'Envio de Nota Fiscal de Serviço (NF-e)',
    n: 2,
    mean: '26,00 s',
    sd: '1,41 s',
    success: '100%',
    highlight: 'Fluxo linear curto; inspeção apontou necessidade de elevar contraste dos campos (WCAG AA).',
    link: '/docs/design-avaliacao-desenvolvimento/nivel03/prototipoDeAltaFidelidade#protótipo-de-alta-fidelidade-4---envio-de-nota-fiscal-de-serviço',
  },
  {
    name: 'Agendamento de Consulta Médica',
    n: 3,
    mean: '58,00 s',
    sd: '4,58 s',
    success: '100%',
    highlight: 'Proposta de novo serviço digital (cenário to-be) voltada à acessibilidade de idosos e cidadãos.',
    link: '/docs/design-avaliacao-desenvolvimento/nivel03/prototipoDeAltaFidelidade#protótipo-de-alta-fidelidade-2---agendamento-de-consulta-médica',
  },
  {
    name: 'Pedido de Informação no e-SIC',
    n: 3,
    mean: '85,33 s',
    sd: '34,39 s',
    success: '100%',
    highlight: 'Substituição do carrossel por acesso direto na home e exibição de protocolo após submissão.',
    link: '/docs/design-avaliacao-desenvolvimento/nivel03/prototipoDeAltaFidelidade#protótipo-de-alta-fidelidade-1---fazer-um-pedido-no-e-sic',
  },
  {
    name: 'Busca por Licitações Desertas/Fracassadas',
    n: 3,
    mean: '92,00 s',
    sd: '29,46 s',
    success: '100%',
    highlight: 'Filtros estruturados por ano/modalidade/status e codificação visual por situação do processo.',
    link: '/docs/design-avaliacao-desenvolvimento/nivel03/prototipoDeAltaFidelidade#protótipo-de-alta-fidelidade-3---busca-por-licitação-fracassada',
  },
];

const phases = [
  {
    name: 'Planejamento & Governança',
    scope: '7 artefatos · Engenharia de Usabilidade de Mayhew',
    detail:
      'Seleção do portal entre cinco sites públicos avaliados, justificativa do ciclo de vida de Mayhew, cronogramas planejado e executado, ferramentas e metodologia.',
    to: '/docs/category/planejamento',
    cta: 'Abrir planejamento',
  },
  {
    name: 'Análise de Requisitos I & II',
    scope: '9 artefatos · Perfil, Personas, HTA/CMN-GOMS & Guia de Estilo',
    detail:
      'Triangulação entre questionário (82,4% de acesso mobile) e Censo IBGE de Nova Iorque (MA), elenco de personas, cenários as-is/to-be, HTA/CMN-GOMS, aspectos éticos (CNS 466/510 e LGPD), metas de usabilidade e Design System.',
    to: '/docs/analise-de-requisitos/perfilDeUsuario',
    cta: 'Explorar requisitos',
  },
  {
    name: 'Design, Avaliação e Desenvolvimento',
    scope: '15 artefatos · Níveis 1, 2 e 3 · Framework DECIDE',
    detail:
      'Evolução iterativa de Storyboards e Análise de Tarefas (Nível 1) para Protótipos de Papel (Nível 2) e Protótipos de Alta Fidelidade (Nível 3), avaliados com entrevistas, testes de usabilidade e inspeção heurística (10 heurísticas de Nielsen).',
    to: '/docs/category/design-avaliação-e-desenvolvimento',
    cta: 'Ver protótipos e relatos',
  },
  {
    name: 'Verificações & Evidências Acadêmicas',
    scope: '65 verificações · 5 atas · 9 apresentações gravadas',
    detail:
      'Inspeções sistemáticas por checklist (interna, monitor e cruzada com o Grupo 07) cobrindo todas as entregas, acompanhadas pelas gravações de reuniões, testes piloto e apresentações.',
    to: '/docs/category/verificações',
    cta: 'Auditar evidências',
  },
];

export default function Home() {
  return (
    <Layout
      title="Estudo de Caso IHC — Prefeitura Municipal de Nova Iorque (MA)"
      description="Avaliação e reprojeto de Interação Humano-Computador do portal da Prefeitura Municipal de Nova Iorque (MA), seguindo a Engenharia de Usabilidade de Mayhew e diretrizes WCAG 2.1 / eMAG.">
      <main className={styles.page}>
        {/* Band 1: Asymmetric Swiss Hero */}
        <section className={styles.hero}>
          <div className={styles.container}>
            <div className={styles.heroGrid}>
              <div className={styles.heroMain}>
                <h1 className={styles.heroTitle}>
                  Reprojeto de IHC para o portal da Prefeitura de Nova Iorque
                </h1>
                <p className={styles.heroLead}>
                  Diagnóstico empírico e proposta de redesenho centrado no cidadão para o portal
                  municipal de Nova Iorque (MA), combinando o rigor acadêmico da Engenharia de
                  Usabilidade de Mayhew (Barbosa et al., 2021) com diretrizes práticas de
                  acessibilidade (WCAG 2.1 AA / eMAG).
                </p>
                <div className={styles.heroActions}>
                  <Link className={styles.btnPrimary} to="/docs/entregaFinal">
                    Ler Relatório Final
                  </Link>
                  <Link className={styles.btnSecondary} to="/docs/inicio">
                    Documentação Acadêmica
                  </Link>
                </div>
              </div>

              <aside className={styles.ledger} aria-label="Ficha técnica do projeto">
                <div className={styles.ledgerRow}>
                  <span className={styles.ledgerKey}>Portal analisado</span>
                  <span className={styles.ledgerVal}>novaiorque.ma.gov.br</span>
                </div>
                <div className={styles.ledgerRow}>
                  <span className={styles.ledgerKey}>Ciclo de vida</span>
                  <span className={styles.ledgerVal}>Mayhew (Fases 1 e 2)</span>
                </div>
                <div className={styles.ledgerRow}>
                  <span className={styles.ledgerKey}>Base teórica</span>
                  <span className={styles.ledgerVal}>Barbosa et al. (2021)</span>
                </div>
                <div className={styles.ledgerRow}>
                  <span className={styles.ledgerKey}>Acesso mobile (pesquisa)</span>
                  <span className={styles.ledgerVal}>82,4% dos respondentes</span>
                </div>
                <div className={styles.ledgerRow}>
                  <span className={styles.ledgerKey}>Sessões Nível 3</span>
                  <span className={styles.ledgerVal}>11 testes · 4 fluxos</span>
                </div>
                <div className={styles.ledgerRow}>
                  <span className={styles.ledgerKey}>Instituição</span>
                  <span className={styles.ledgerVal}>FCTE · UnB (Grupo 06)</span>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Band 2: Before & After Visual Proof */}
        <section className={`${styles.band} ${styles.bandAlt}`}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>
                Do carrossel oculto ao acesso direto aos serviços públicos
              </h2>
              <p className={styles.sectionDesc}>
                No portal vigente, serviços essenciais como e-SIC, Licitações e Ouvidoria ficam
                escondidos atrás de um carrossel de navegação lenta, acompanhado de busca inoperante
                e link 404 em &ldquo;Fale Conosco&rdquo;. A partir das avaliações do Protótipo de
                Papel (Nível 2), o redesenho consolidou uma tela inicial com cabeçalho categorizado
                e barra estática &ldquo;Mais Acessados&rdquo;. Clique em qualquer figura para ampliar.
              </p>
            </div>

            <AntesDepois
              beforeSrc={carouselImg}
              beforeAlt="Página inicial atual da Prefeitura de Nova Iorque com carrossel ocultando serviços"
              beforeLabel="Portal Atual — Navegação em Carrossel"
              beforeBadge="Barreira de Acesso"
              beforeCaption="Serviços críticos dependem de setas pequenas e rotação automática; barra de busca superior inoperante."
              afterSrc={propostaHomeImg}
              afterAlt="Proposta de tela inicial unificada com cabeçalho fixo e seção Mais Acessados"
              afterLabel="Proposta Nível 3 — Acesso Direto"
              afterBadge="Validado no Nível 2 → 3"
              afterCaption="Cabeçalho categorizado, busca destacada e atalhos estáticos em 'Mais Acessados' eliminando o carrossel."
            />
          </div>
        </section>

        {/* Band 3: Evaluated Flows & Empirical Performance */}
        <section className={styles.band}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>
                Fluxos prototipados e desempenho nos testes de usabilidade
              </h2>
              <p className={styles.sectionDesc}>
                Quatro jornadas prioritárias foram levadas à alta fidelidade e avaliadas em testes
                empíricos (tempo, sucesso e erros) combinados com inspeção analítica pelas 10
                heurísticas de Nielsen. Os desvios padrão abaixo seguem a fórmula amostral (s).
              </p>
            </div>

            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Funcionalidade Avaliada</th>
                    <th className={styles.numCell}>n</th>
                    <th className={styles.numCell}>Tempo Médio</th>
                    <th className={styles.numCell}>DP (s)</th>
                    <th className={styles.numCell}>Sucesso</th>
                    <th>Síntese de Design & Achados</th>
                  </tr>
                </thead>
                <tbody>
                  {services.map((item) => (
                    <tr key={item.name}>
                      <td>
                        <Link to={item.link}>
                          <strong>{item.name}</strong>
                        </Link>
                      </td>
                      <td className={styles.numCell}>{item.n}</td>
                      <td className={styles.numCell}>{item.mean}</td>
                      <td className={styles.numCell}>{item.sd}</td>
                      <td className={styles.numCell}>
                        <Badge variant="success">{item.success}</Badge>
                      </td>
                      <td>{item.highlight}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <figure className={styles.chartBlock} data-zoomable="true">
              <img
                src={desempenhoSvg}
                alt="Gráfico comparativo de tempo médio, desvio padrão amostral e taxas de sucesso e erro nos testes do Nível 3"
              />
              <figcaption className={styles.chartCaption}>
                Figura executiva — Desempenho consolidado nas 11 sessões do Nível 3 com escalas
                independentes para tempo (segundos) e taxas (%). Veja a análise completa em{' '}
                <Link to="/docs/design-avaliacao-desenvolvimento/nivel03/relatoPrototipoAltaFidelidade">
                  Relato do Protótipo de Alta Fidelidade
                </Link>
                .
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Band 4: Academic Architecture (Mayhew Process Index) */}
        <section className={`${styles.band} ${styles.bandAlt}`}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>
                Rastreabilidade completa do ciclo de Engenharia de Usabilidade
              </h2>
              <p className={styles.sectionDesc}>
                Toda a documentação acadêmica da disciplina permanece íntegra, auditável e
                organizada por fluxo lógico de leitura — do levantamento inicial às inspeções por
                pares e gravações originais.
              </p>
            </div>

            <div className={styles.processList}>
              {phases.map((phase) => (
                <div className={styles.processRow} key={phase.name}>
                  <div className={styles.processPhase}>
                    <h3 className={styles.processName}>{phase.name}</h3>
                    <p className={styles.processScope}>{phase.scope}</p>
                  </div>
                  <p className={styles.processDetail}>{phase.detail}</p>
                  <div className={styles.processAction}>
                    <Link to={phase.to}>{phase.cta} →</Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Band 5: Design System & Next Iteration (Figma Slot) */}
        <section className={styles.band}>
          <div className={styles.container}>
            <div className={styles.closingGrid}>
              <div className={styles.closingCol}>
                <h2 className={styles.closingTitle}>
                  Guia de Estilo evoluído para WCAG 2.1 AA e Mobile-First
                </h2>
                <p className={styles.closingText}>
                  Para resolver as violações de contraste e a ausência de telas móveis detectadas na
                  auditoria, o Guia de Estilo foi atualizado com tokens auditados (contraste ≥ 4,5:1),
                  grid responsivo 12/8/4 colunas (padrão Gov.br) e diretrizes de acessibilidade eMAG.
                </p>
                <Link className={styles.btnSecondary} to="/docs/analise-de-requisitosII/guiaDeEstilo">
                  Consultar Guia de Estilo & Tokens
                </Link>
              </div>

              <div className={styles.closingCol}>
                <h2 className={styles.closingTitle}>
                  Próxima iteração: Protótipo Interativo no Figma
                </h2>
                <p className={styles.closingText}>
                  O plano de reprojeto pós-Nível 3 mapeia correções prioritárias no Figma — mapa real
                  de Nova Iorque (MA), remoção de textos placeholder, inclusão de rótulos{' '}
                  <code>&lt;label&gt;</code> em alto contraste e versão responsiva mobile. Assim que
                  publicado, o link interativo poderá ser conectado diretamente aqui e na página de
                  Protótipos.
                </p>
                <Link
                  className={styles.btnSecondary}
                  to="/docs/design-avaliacao-desenvolvimento/nivel03/relatoPrototipoAltaFidelidade#planejamento-de-reprojeto">
                  Ver Plano de Reprojeto
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
