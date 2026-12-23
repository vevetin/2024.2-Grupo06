---
sidebar_position: 3
---

import persona1Img from './assets/persona1.png';
import persona2Img from './assets/persona2.png';
import persona3Img from './assets/persona3.png';
import persona4Img from './assets/CarlosEduardo.png';

# Personas

<ResumoExecutivo title="Resumo Executivo — Elenco de Personas" meta="2 Primárias · 1 Secundária · 1 Antipersona">

O elenco define **quatro representações arquetípicas** derivadas da triangulação entre o [Perfil de Usuário](./perfilDeUsuario.md) e o Censo IBGE de Nova Iorque (MA): **João Ricardo** (professor municipal, acesso à transparência/e-SIC), **Carmen Lúcia / Dona Lúcia** (idosa aposentada, foco em acessibilidade e saúde), **Leonardo Almeida** (empresário varejista, licitações e NF-e) e **Carlos Eduardo** (antipersona para delimitação de escopo).

</ResumoExecutivo>

## Introdução

As personas são representações fictícias criadas para refletir as características e comportamentos dos usuários-alvo de um sistema. Essas representações desempenham um papel crucial no processo de design, proporcionando uma compreensão clara das necessidades e expectativas dos usuários. Ao orientar decisões de design e comunicação com base nas demandas reais do público, as personas tornam o desenvolvimento mais direcionado, permitindo que a equipe de projeto alinhe suas estratégias de forma eficaz.

Paralelamente, as antipersonas servem para identificar quem não pertence ao público-alvo, ajudando a evitar distrações ou desvios no foco do produto. Essa dualidade entre personas e antipersonas assegura que o design se mantenha centrado nos objetivos principais e evite atender a segmentos irrelevantes. Como afirmam Cooper, Reimann e Cronin (2007), "o design exige um alvo — o público ao qual o design é direcionado. Normalmente, quanto mais específico o alvo, melhor. Tentar criar uma solução de design que atenda simultaneamente às necessidades de até três ou quatro personas pode ser uma tarefa bastante difícil" (COOPER; REIMANN; CRONIN, 2007, p. 104, tradução feita pelo grupo).

Dessa forma, trabalhar com personas permite não apenas criar soluções mais precisas e eficientes, mas também priorizar os recursos e esforços do projeto, garantindo que as escolhas atendam às expectativas e resolvam problemas reais dos usuários

## Metodologia

Com base no [Perfil de Usuário](./perfilDeUsuario.md) (triangulação entre o questionário online com *n = 19* respondentes e os dados censitários do IBGE de Nova Iorque - MA), foram elaboradas quatro personas: duas **personas primárias**, uma **persona secundária** e uma **antipersona**. Essa definição está alinhada ao intervalo sugerido por Courage e Baxter (2005), que recomendam um elenco de 3 a 12 personas distintas, e aos critérios de Barbosa et al. (2021).

### Rastreabilidade: Perfil de Usuário → Personas

| Persona | Classificação | Grupo do Perfil de Usuário Representado | Origem dos Dados |
|---|---|---|---|
| **João Ricardo** (35 anos, professor municipal) | Primária | Cidadãos em Geral / Servidores Públicos (faixa ativa 30–45 anos, experiência básica) | IBGE (faixa 35–44 anos) + Questionário (42,1% familiaridade básica; busca por serviços e transparência) |
| **Carmen Lúcia / Dona Lúcia** (68 anos, aposentada) | Primária | Cidadãos Idosos e Usuários com Demandas de Acessibilidade (60+ anos) | IBGE (população 60+) + Questionário (58,8% apontam baixa acessibilidade em sites municipais) |
| **Leonardo Almeida** (60 anos, empresário varejista) | Secundária | Profissionais do Setor Privado (experiência intermediária, foco em licitações e tributos) | Análise documental (`gov.br` — segmento empresas) + Questionário (consulta de taxas/impostos) |
| **Carlos Eduardo** (42 anos, investidor financeiro) | Antipersona | Fora do foco prioritário (não utiliza serviços municipais cotidianos no portal) | Delimitação de escopo conforme Cooper et al. (2007) |

> **Nota de cobertura:** Embora a amostra do questionário tenha concentrado 57,9% de respondentes entre 18 e 24 anos, a equipe optou por priorizar personas que refletem os grupos de maior vulnerabilidade de usabilidade e dependência de serviços municipais na pirâmide demográfica de Nova Iorque (MA), utilizando o perfil jovem/conectado nos testes empíricos de usabilidade.

Para fortalecer a identificação e facilitar a empatia da equipe de desenvolvimento com os usuários finais, cada persona foi representada visualmente por meio de imagens geradas na ferramenta [This Person Does Not Exist](https://thispersondoesnotexist.com/). Essa abordagem visual complementa a descrição comportamental das personas, promovendo uma conexão mais intuitiva e realista com os perfis definidos.

Ao integrar essas representações no processo de design, as personas tornam-se elementos centrais na criação do sistema, direcionando o desenvolvimento das funcionalidades para atender às expectativas e necessidades reais do público-alvo. Dessa forma, contribuem significativamente para a construção de soluções mais eficazes e orientadas ao usuário.


## Elenco de Personas

<PersonaCard
  name="João Ricardo"
  role="35 anos · Professor da rede municipal de ensino"
  type="Persona Primária"
  badgeVariant="info"
  photo={persona1Img}
  summary="Formado em História e docente do ensino médio na rede municipal. Comprometido com a educação pública, utiliza ferramentas digitais básicas (Google Classroom e redes sociais) e acompanha políticas e eventos educacionais do município."
  goals="Facilitar o acesso a materiais de ensino, acompanhar eventos educacionais e manter-se atualizado sobre políticas públicas e transparência municipal (e-SIC)."
  skills="Experiência básica com tecnologia; busca interfaces diretas e sem jargões administrativos."
  tasks="Prepara aulas, participa de reuniões pedagógicas e realiza solicitações de informação à prefeitura."
  requirements="Informações claras sobre eventos educacionais, acesso direto ao e-SIC e suporte contextual básico."
  origin="IBGE (faixa 35–44 anos) + Questionário (42,1% familiaridade básica) · Cenário 04 / Tarefa 01 (Autor: Necivaldo Amaral)."
/>

<PersonaCard
  name="Carmen Lúcia (Dona Lúcia)"
  role="68 anos · Aposentada, moradora de bairro residencial"
  type="Persona Primária"
  badgeVariant="info"
  photo={persona2Img}
  summary="Aposentada ativa que valoriza sua independência e deseja acessar serviços de saúde, benefícios sociais e eventos comunitários online, contando ocasionalmente com a ajuda dos netos."
  goals="Encontrar informações sobre programas de saúde, agendar consultas médicas em UBS e acompanhar benefícios para idosos."
  skills="Baixa fluência digital; consegue navegar em fluxos simples quando há textos grandes, alto contraste e botões autoexplicativos."
  tasks="Acessa informações de saúde, realiza agendamentos e consulta eventos comunitários."
  requirements="Tipografia legível (≥ 16px), contraste WCAG AA, rótulos explícitos e compatibilidade com leitores de tela."
  origin="IBGE (população 60+) + Questionário (58,8% relatam baixa acessibilidade) · Cenário 01 / Tarefa 02 (Autor: Necivaldo Amaral)."
/>

<PersonaCard
  name="Leonardo Almeida"
  role="60 anos · Empresário do setor de varejo"
  type="Persona Secundária"
  badgeVariant="warning"
  photo={persona3Img}
  summary="Proprietário de loja de roupas com rotina corrida entre gestão de equipe, atendimento e finanças. Precisa de agilidade para cumprir obrigações fiscais e acompanhar licitações municipais."
  goals="Acessar rapidamente editais de licitação, guias de tributos e sistema de emissão de Nota Fiscal Eletrônica (NF-e)."
  skills="Familiaridade intermediária com tecnologia (planilhas e softwares de gestão empresarial)."
  tasks="Acompanha tributos, consulta licitações e emite notas fiscais de serviço."
  requirements="Licitações organizadas com filtros funcionais, acesso direto a NF-e e formulários objetivos com validação."
  origin="Análise documental gov.br (segmento empresas) + Questionário · Cenário 02 / Tarefa 04 (Autor: Necivaldo Amaral)."
/>

<PersonaCard
  name="Carlos Eduardo"
  role="42 anos · Empresário do setor financeiro"
  type="Antipersona"
  badgeVariant="danger"
  photo={persona4Img}
  summary="Proprietário de empresa de investimentos com alta fluência digital voltada exclusivamente a plataformas financeiras especializadas, sem interesse em serviços comunitários ou rotinas do portal municipal."
  goals="Maximizar rendimentos e gerenciar investimentos em ferramentas corporativas próprias."
  skills="Avançado em ferramentas financeiras especializadas."
  tasks="Análise financeira e gestão de carteira corporativa (fora do escopo do portal municipal)."
  requirements="Nenhum requisito prioritário — define fronteiras de escopo para evitar sobrecarga de interface (Cooper et al., 2007)."
  origin="Delimitação de público-alvo (Autor: Pedro Luiz)."
/>



## Referências Bibliográficas
> \- BARBOSA, Simone Diniz Junqueira et al. **Interação Humano-Computador e Experiência do Usuário**. 1. ed. Rio de Janeiro: Autopublicação, 2021. Capítulo 8: Organização do Espaço de Problema (Personas). ISBN 978-65-00-19677-1.

> \- COOPER, Alan; REIMANN, Robert; CRONIN, Dave. **About Face 3: The Essentials of Interaction Design**. 3. ed. Indianapolis: Wiley Publishing, 2007. p. 104.

> \- COURAGE, Catherine; BAXTER, Kathy. **Understanding Your Users: A Practical Guide to User Requirements Methods, Tools, and Techniques**. San Francisco: Morgan Kaufmann, 2005.


## Histórico de Versão
---
| Versão | Data | Autor(es) | Descrição | Data de Revisão | Revisor(es) |
|:---:|:---:|---|---|:---:|---|
| 1.0 | 28/11/2024 | [Pedro Luiz](https://github.com/pedroluizfo), [Necivaldo Amaral](https://github.com/junioramaral22) | Criação do documento, introdução, metodologia e personas| 01/12/2024 | [Paulo Henrique](https://github.com/paulomh) |