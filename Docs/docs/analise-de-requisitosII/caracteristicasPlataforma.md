---
sidebar_position: 4
---

# Características da Plataforma

## Introdução

Na Engenharia de Usabilidade de Mayhew (Barbosa et al., 2021), o levantamento das **características da plataforma** — suas capacidades e restrições técnicas, ambientais e regulatórias — é uma atividade essencial da fase de Análise de Requisitos. Compreender em quais dispositivos, navegadores, condições de conectividade e marcos legais o sistema opera permite projetar interfaces viáveis, responsivas e acessíveis para a realidade dos cidadãos de Nova Iorque (MA).

## Metodologia

O levantamento combinou **inspeção técnica do portal atual** (`novaiorque.ma.gov.br`), análise dos dados de dispositivos coletados no [Perfil de Usuário](../analise-de-requisitos/perfilDeUsuario.md) e consulta às diretrizes obrigatórias para portais públicos brasileiros (eMAG, WCAG 2.1, Lei de Acesso à Informação e LGPD).

## Capacidades da Plataforma

- **Natureza e arquitetura:** portal web institucional público acessível via protocolo HTTPS em navegadores modernos (Chrome, Firefox, Safari e Edge) sem necessidade de instalação de aplicativos nativos.
- **Serviços e integrações disponíveis:** centraliza acesso a notícias municipais, Portal da Transparência, e-SIC (Sistema Eletrônico do Serviço de Informação ao Cidadão), Licitações e Contratos, Diário Oficial, Ouvidoria Digital e serviços ao cidadão/empresas (como emissão de NF-e e certidões via portais integrados).
- **Alcance multiplataforma potencial:** por ser baseado em padrões web (HTML5, CSS3 e JavaScript), suporta em princípio desktops, notebooks, tablets e smartphones, além de tecnologias assistivas (leitores de tela como NVDA, VoiceOver e TalkBack) quando implementado com semântica adequada.

## Restrições Técnicas, Ambientais e Legais

| Dimensão | Restrições e Requisitos Decorrentes para o Projeto |
|---|---|
| **Dispositivos e Telas** | No [Perfil de Usuário](../analise-de-requisitos/perfilDeUsuario.md), **82,4%** dos respondentes acessam sites municipais pelo **celular**. A interface precisa ser responsiva (*mobile-first*), com alvos de toque adequados (≥ 44×44 px) e sem rolagem horizontal. |
| **Conectividade Local** | Município de pequeno porte no interior do Maranhão, sujeito a conexões móveis 3G/4G instáveis (ponto inclusive relatado por participante no Nível 1). Páginas devem priorizar carregamento leve, imagens otimizadas e feedbacks claros durante envios/downloads. |
| **Navegadores e Desempenho** | Compatibilidade com navegadores móveis e desktop atualizados, sem dependência de plugins proprietários ou scripts pesados que travem aparelhos de entrada. |
| **Acessibilidade Legal (eMAG / WCAG 2.1)** | Como portal governamental, deve observar o **eMAG** e a **WCAG 2.1 (nível AA)**: contraste ≥ 4,5:1, `<label>` visível em formulários, navegação por teclado, barra de alto contraste/ajuste de fonte e suporte a VLibras. |
| **Transparência e Privacidade (LAI / LGPD)** | Conformidade com a **Lei nº 12.527/2011 (LAI)** para transparência ativa e pedidos no e-SIC (incluindo pedidos anônimos) e com a **LGPD (Lei nº 13.709/2018)** no tratamento seguro de dados pessoais em formulários. |

## Limitações Observadas na Implementação Atual do Portal

Durante a inspeção da versão vigente do portal, identificaram-se falhas concretas que restringem o aproveitamento das capacidades da plataforma web:

- Dependência excessiva de um **carrossel visual** na página inicial, ocultando serviços essenciais e prejudicando usuários menos experientes e telas pequenas;
- **Funcionalidades quebradas**, incluindo barra de busca inoperante na home e links que retornam **erro 404** (como *"Fale Conosco"*);
- Ausência de validação em tempo real, de orientação contextual de preenchimento e de sistema consistente de notificações/acompanhamento;
- Falta de adaptação responsiva adequada em dispositivos móveis e ausência de evidências de conformidade plena com eMAG/WCAG.

## Referências Bibliográficas

> 1. BARBOSA, Simone Diniz Junqueira et al. **Interação Humano-Computador e Experiência do Usuário**. 1. ed. Rio de Janeiro: Autopublicação, 2021. Capítulo 6 (Engenharia de Usabilidade de Mayhew) e Capítulo 8 (Organização do Espaço de Problema). ISBN 978-65-00-19677-1.

> 2. BRASIL. Prefeitura Municipal de Nova Iorque (MA). Portal Oficial da Prefeitura Municipal de Nova Iorque. Disponível em: https://www.novaiorque.ma.gov.br/. Acesso em: 03 dez. 2024.

> 3. BRASIL. Ministério da Gestão e da Inovação em Serviços Públicos. **eMAG — Modelo de Acessibilidade em Governo Eletrônico**. Disponível em: https://emag.governoeletronico.gov.br/. Acesso em: 03 dez. 2024.

> 4. BRASIL. **Lei nº 12.527, de 18 de novembro de 2011** (Lei de Acesso à Informação — LAI). Brasília, DF: Presidência da República, 2011.

## Histórico de Versão

| Versão | Data | Autor(es) | Descrição | Data de Revisão | Revisor(es) |
|:---:|:---:|---|---|:---:|---|
| 1.0 | 01/12/2024 | [Paulo Henrique](https://github.com/paulomh) | Criação do documento | 01/12/2024 | [Necivaldo Amaral](https://github.com/junioramaral22) |
| 1.1 | 03/12/2024 | [Pedro Luiz](https://github.com/pedroluizfo) | Adicionando as seções de características, requisitos e limites | 03/12/2024 | [Necivaldo Amaral](https://github.com/junioramaral22) |
| 1.2 | 23/12/2026 | [Weverton Rodrigues](https://github.com/vevetin) | Aprofundamento conforme Mayhew (capacidades vs. restrições técnicas/ambientais/legais: mobile 82,4%, conectividade, eMAG/WCAG, LAI e LGPD) e correção de referências | 23/12/2026 | [Weverton Rodrigues](https://github.com/vevetin) |
