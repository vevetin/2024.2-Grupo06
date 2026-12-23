// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Prefeitura Municipal de Nova Iorque',
  tagline: 'Avaliação e Reprojeto de IHC — Portal da Prefeitura Municipal de Nova Iorque (MA)',
  favicon: 'img/favicon.ico',

  url: 'https://vevetin.github.io',
  baseUrl: '/2024.2-Grupo06/',

  organizationName: 'vevetin',
  projectName: '2024.2-Grupo06',
  deploymentBranch: 'gh-pages',

  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  i18n: {
    defaultLocale: 'pt-BR',
    locales: ['pt-BR'],
  },

  stylesheets: [
    {
      href: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap',
      type: 'text/css',
    },
  ],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/ny-logo.png',
      colorMode: {
        defaultMode: 'light',
        disableSwitch: false,
        respectPrefersColorScheme: true,
      },
      docs: {
        sidebar: {
          hideable: true,
          autoCollapseCategories: true,
        },
      },
      navbar: {
        title: 'Nova Iorque · IHC',
        logo: {
          alt: 'Logo da Prefeitura Municipal de Nova Iorque',
          src: 'img/logo.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: 'Documentação',
          },
          {
            to: '/docs/entregaFinal',
            label: 'Relatório Final',
            position: 'left',
          },
          {
            to: '/docs/analise-de-requisitosII/guiaDeEstilo',
            label: 'Guia de Estilo',
            position: 'left',
          },
          {
            to: '/docs/design-avaliacao-desenvolvimento/nivel03/prototipoDeAltaFidelidade',
            label: 'Protótipos',
            position: 'left',
          },
          {
            href: 'https://github.com/vevetin/2024.2-Grupo06',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'light',
        links: [
          {
            title: 'Visão Executiva',
            items: [
              {label: 'Estudo de Caso', to: '/'},
              {label: 'Relatório Final', to: '/docs/entregaFinal'},
              {label: 'Guia de Estilo & WCAG', to: '/docs/analise-de-requisitosII/guiaDeEstilo'},
              {label: 'Protótipo de Alta Fidelidade', to: '/docs/design-avaliacao-desenvolvimento/nivel03/prototipoDeAltaFidelidade'},
            ],
          },
          {
            title: 'Processo IHC (Mayhew)',
            items: [
              {label: 'Perfil de Usuário & Personas', to: '/docs/analise-de-requisitos/perfilDeUsuario'},
              {label: 'Análise de Tarefas', to: '/docs/analise-de-requisitos/analiseTarefas'},
              {label: 'Metas de Usabilidade', to: '/docs/analise-de-requisitosII/metasUsabilidade'},
              {label: 'Relato de Usabilidade (Nível 3)', to: '/docs/design-avaliacao-desenvolvimento/nivel03/relatoPrototipoAltaFidelidade'},
            ],
          },
          {
            title: 'Projeto & Referências',
            items: [
              {label: 'Portal Oficial — Nova Iorque (MA)', href: 'https://www.novaiorque.ma.gov.br/'},
              {label: 'Repositório no GitHub', href: 'https://github.com/vevetin/2024.2-Grupo06'},
              {label: 'Equipe & Introdução', to: '/docs/inicio'},
              {label: 'Verificações & Evidências', to: '/docs/category/verificações'},
            ],
          },
        ],
        copyright: `Prefeitura Municipal de Nova Iorque (MA) — Estudo de IHC · Grupo 06 · FCTE/UnB · ${new Date().getFullYear()}`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
