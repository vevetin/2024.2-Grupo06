---
sidebar_position: 2
---
# Metas de Usabilidade

<ResumoExecutivo title="Resumo Executivo — Prioridades de Usabilidade e UX" meta="Preece, Rogers & Sharp (2013) · Barbosa et al. (2021)">

A avaliação do portal atual apontou deficiências críticas em **Aprendizagem**, **Eficiência**, **Eficácia**, **Segurança** e **Utilidade** — causadas por serviços ocultos em carrossel, busca quebrada e erro 404 em *"Fale Conosco"*. As metas priorizadas orientam critérios mensuráveis (taxa de sucesso ≥ 90%, até 4 passos a partir da home e 0 links críticos 404) complementados por metas de UX de **confiança institucional** e **inclusão/acessibilidade**.

</ResumoExecutivo>

## Introdução

Este documento define critérios essenciais de usabilidade, que são fundamentais para orientar as prioridades no design de produtos. Ele também detalha o processo de avaliação que será implementado durante o desenvolvimento do projeto relacionado ao site da prefeitura municipal de Nova Iorque, estabelecendo quais padrões são aceitáveis e quais não são. A usabilidade é medida pela capacidade de usuários específicos alcançarem objetivos em contextos determinados com eficácia, eficiência e satisfação.

A definição de metas de usabilidade durante a Análise de Requisitos ajuda a orientar decisões de projeto e critérios objetivos de avaliação, buscando melhorar a produtividade, reduzir erros e facilitar o aprendizado do sistema<sup>[1](#referências-bibliográficas)</sup>. Neste projeto, adotamos as **6 metas de usabilidade propostas por Preece, Rogers e Sharp (2013)** e discutidas em **Barbosa et al. (2021)**<sup>[1](#referências-bibliográficas)</sup><sup>[2](#referências-bibliográficas)</sup> — que ampliam os 5 atributos clássicos de usabilidade definidos por Jakob Nielsen (1993: *aprendizagem, eficiência, memorização, erros e satisfação*)<sup>[3](#referências-bibliográficas)</sup>: 

- <strong>Aprendizagem:</strong> referente à facilidade de aprendizado do sistema. O objetivo é que o usuário consiga aprender a utilizar o sistema rapidamente e se torne competente na realização das tarefas; 
- <strong>Eficiência:</strong> forma como o sistema ajuda o usuário a realizar determinadas atividades de desejo do usuário. E se o caminho realizado para determinada atividade possui a menor quantidade de etapas possível;
- <strong>Eficácia:</strong> capacidade do produto em desempenhar efetivamente as funções esperadas, ou seja, se ele é eficaz em cumprir o propósito para o qual foi projetado.
- <strong>Memorização:</strong> é a capacidade do usuário de lembrar como se utiliza o sistema após já ter aprendido a usá-lo. Quando se tem um sistema que não é requisitado com frequência é essencial que o usuário se lembre como utilizá-lo;
- <strong>Segurança:</strong> diz respeito à proteção do usuário de condições perigosas e situações indesejáveis, por exemplo, prevenir que o usuário cometa erros graves e no caso do acontecimento, o sistema deve ter maneiras de o usuário recuperar ou desfazer;
- <strong>Utilidade:</strong> são as  medidas e funcionalidades concedidas ao usuário para realização da atividade de interesse.

## Metodologia

Cada meta será avaliada detalhadamente definindo quais possuem uma implementação problemática e que deverão ser priorizadas no projeto. Nesse sentido, será feita a simulação do comportamento dos usuários durante o uso do site baseando-se no [perfil do usuário](../analise-de-requisitos/perfilDeUsuario.md) coletado anteriormente. Isso nos permitirá avaliar como cada uma das metas está sendo incorporada ao site. 

Além disso, durante a avaliação, cada meta possuirá uma <strong>pergunta chave</strong> que servirá de base para a avaliação daquela meta em específico. Como resultado, as metas serão classificadas com base em seu cumprimento pelo site, determinando quais foram alcançadas e quais não.

## Das metas utilizadas

### Aprendizagem

<strong>Pergunta Chave:</strong> O site é fácil de aprender?

<strong>Avaliação:</strong> De modo geral, o site possui um certo nível de dificuldade para ser aprendido. A navegação é contraintuitiva, tendo muitas informações na página inicial que não justificam uma tarefa específica. Além disso, também na página inicial, é utilizado um carousel que acaba ofuscando funcionalidades importantes do site, como acesso ao cidadão, como cidadão ou funcionário, e até mesmo avisos e licitações que se encontram ao final da página inicial. Assim, para que a meta de aprendizagem seja satisfeita, é necessário reorganizar os componentes do site de modo que fiquem visíveis e sejam autoexplicativos.

<center>

<p><strong>Figura 1:</strong> Página inicial do site</p>

![Página Inicial do Site](../analise-de-requisitosII/assets/carousel.png)

Autor: [Paulo Henrique](https://github.com/paulomh) | Fonte: BRASIL. Prefeitura Municipal de Nova Iorque

</center> 

### Eficiência

<strong>Pergunta Chave:</strong> O site ajuda o usuário a realizar as tarefas de forma eficiente?

<strong>Avaliação:</strong> Como mencionado na meta de aprendizagem, muitas tarefas são ofuscadas pela organização do site ser mal formulada. A eficiência do site é prejudicada pela falta de organização e clareza das informações. Dessa forma, até usuários mais experientes precisarão gastar um esforço adicional para realizar determinadas tarefas. A seção [análise de tarefas](../analise-de-requisitos/analiseTarefas.md) detalha algumas dessas tarefas que são prejudicadas pela falta de eficiência do site. Para que essa meta seja satisfeita, e consequentemente a de aprendizagem, é necessário reorganizar o site de modo que as informações sejam claras e acessíveis.

### Eficácia

<strong>Pergunta Chave:</strong> O site faz o que se espera que ele faça?

<strong>Avaliação:</strong> O site apresenta eficácia baixa a moderada. Embora algumas consultas simples possam ser concluídas após esforço adicional de navegação, funcionalidades críticas — como a barra de pesquisa da página inicial e o canal "Fale Conosco" (erro 404) — falham em cumprir o propósito esperado, impedindo ou dificultando que o cidadão conclua suas tarefas. Para elevar a eficácia, é necessário corrigir os fluxos quebrados e reorganizar a arquitetura de informação.

### Memorização

<strong>Pergunta Chave:</strong> O usuário consegue lembrar como utilizar o site após já ter aprendido?

<strong>Avaliação:</strong> A memorização do site é consideravelmente boa, dado o fato que as funcionalidades não mudam de local, evitando que o usuário tenha que reaprender a utilizá-las. Porém, a falta de um suporte adequado para aprendizagem inicial prejudica a memorização, exigindo um esforço inicial maior. Para que essa meta seja satisfeita, é necessário implementar uma seção de perguntas e respostas mais consistente com guias de uso do site, além do mapa do site que já é disponibilizado.

### Segurança

<strong>Pergunta Chave:</strong> O usuário consegue recuperar-se de erros com facilidade?

<strong>Avaliação:</strong> A segurança do site é considerada baixa, pois não há mecanismos de recuperação de erros. O site não possui uma seção de ajuda ou um FAQ que possa auxiliar o usuário em caso de dúvidas ou erros. Além disso, na página inicial, a barra de pesquisa não funciona, impedindo que o usuário consiga digitar o que deseja procurar. Para driblar esse problema, o usuário precisa clicar na lupa de pesquisa, que o redireciona para uma página de busca, sendo considerado um erro gravíssimo que impede a recuperação de erros. Para que essa meta seja satisfeita, é necessário implementar uma seção de ajuda e um FAQ, além de corrigir a barra de pesquisa e possíveis funcionalidades com problemas semelhantes.

<center>

<p><strong>Figura 2a:</strong> Pesquisa página inicial (quebrada)</p>

![Pesquisa página inicial (quebrada)](../analise-de-requisitosII/assets/pesquisaA.png)

Autor: [Paulo Henrique](https://github.com/paulomh) | Fonte: BRASIL. Prefeitura Municipal de Nova Iorque

</center> 

<center>

<p><strong>Figura 2b:</strong> Barra de pesquisa funcional</p>

![Barra de pesquisa funcional](../analise-de-requisitosII/assets/pesquisaB.png)

Autor: [Paulo Henrique](https://github.com/paulomh) | Fonte: BRASIL. Prefeitura Municipal de Nova Iorque

</center> 

### Utilidade

<strong>Pergunta Chave:</strong> O site oferece as funcionalidades necessárias para o usuário realizar as tarefas desejadas?

<strong>Avaliação:</strong> A utilidade do site é considerada baixa, pois muitas funcionalidades são ofuscadas ou encontram-se ausentes. Além disso, algumas funcionalidades não funcionam corretamente, como a barra de pesquisa, quebrando a utilidade do site. Para que essa meta seja satisfeita, é necessário corrigir as funcionalidades quebradas e reorganizar o site de modo que as funcionalidades sejam claras e acessíveis.


## Metas de Experiência do Usuário (UX) e Critérios Verificáveis

Além das metas de usabilidade (focadas no desempenho e na ausência de barreiras), Barbosa et al. (2021) e Preece, Rogers e Sharp (2013) recomendam explicitar **metas de experiência do usuário (UX)** e **critérios verificáveis** que orientem as avaliações dos protótipos:

- **Confiança institucional:** interface consistente, livre de links quebrados (404) e com confirmação clara (número de protocolo/comprovante) após ações críticas;
- **Inclusão e acessibilidade:** suporte a leitores de tela, contraste adequado (WCAG 2.1 AA ≥ 4,5:1) e linguagem simples para cidadãos com diferentes níveis de letramento digital;
- **Satisfação e tranquilidade:** fluxo direto e previsível, reduzindo ansiedade e retrabalho em serviços públicos essenciais.

| Meta Priorizada | Critério / Métrica Verificável nas Avaliações |
|---|---|
| **Eficácia** | Taxa de conclusão bem-sucedida ≥ 90% nas tarefas críticas testadas |
| **Eficiência** | Conclusão das tarefas essenciais em até 4 cliques/passos a partir da página inicial e tempo compatível com o fluxo |
| **Aprendizagem** | Novos usuários (sem treinamento prévio) conseguem localizar o serviço desejado sem auxílio do avaliador |
| **Segurança** | 0 links críticos retornando erro 404; validação clara de campos obrigatórios e confirmação/protocolo nas submissões |
| **Utilidade** | 100% dos serviços prioritários acessíveis na barra fixa / seção "Mais Acessados", sem ocultamento em carrossel |

## Conclusão

É notório que o site da Prefeitura Municipal de Nova Iorque não satisfaz de forma adequada a maioria das metas de usabilidade. A organização confusa das informações, somada a funcionalidades quebradas (barra de pesquisa e "Fale Conosco"), prejudica diretamente a experiência do usuário e a eficácia do portal.

Assim, as metas priorizadas para orientar o reprojeto são: **aprendizagem, eficiência, eficácia, segurança e utilidade**, complementadas pelas metas de UX de **confiança institucional e inclusão/acessibilidade**.

## Referências Bibliográficas

> 1. BARBOSA, Simone Diniz Junqueira et al. **Interação Humano-Computador e Experiência do Usuário**. 1. ed. Rio de Janeiro: Autopublicação, 2021. Capítulo 2 e Capítulo 8. ISBN 978-65-00-19677-1.

> 2. PREECE, Jenny; ROGERS, Yvonne; SHARP, Helen. **Design de Interação: Além da Interação Humano-Computador**. 3. ed. Porto Alegre: Bookman, 2013. Capítulo 1: O que é Design de Interação?

> 3. NIELSEN, Jakob. **Usability Engineering**. San Francisco: Morgan Kaufmann, 1993.

> 4. BRASIL. Prefeitura Municipal de Nova Iorque (MA). Portal Oficial da Prefeitura Municipal de Nova Iorque. Disponível em: https://www.novaiorque.ma.gov.br/. Acesso em: 03 dez. 2024.

## Bibliografia

> \- FOURNIER, Diana. As 6 metas de Usabilidade. Medium, 2016. Disponível em: https://medium.com/vivareal-ux-chapter/as-6-metas-de-usabilidade-9491442fd56a. Acesso em: 02 dez. 2024.

> \- UNIVERSIDADE DE BRASÍLIA (UnB), Campus UnB Gama. Metas de Usabilidade — Projeto Banco Central (2023.1). Disponível em: https://interacao-humano-computador.github.io/2023.1-BancoCentral/#/analise_requisitos/metas_usabilidade. Acesso em: 02 dez. 2024.

## Histórico de Versão
---
| Versão | Data | Autor(es) | Descrição | Data de Revisão | Revisor(es) |
|:---:|:---:|---|---|:---:|---|
| 1.0 | 02/12/2024 | [Paulo Henrique](https://github.com/paulomh) | Criação do documento | 02/12/2024 | [Weverton Rodrigues](https://github.com/vevetin) |
| 1.1 | 03/12/2024 | [Paulo Henrique](https://github.com/paulomh) | Finalizando as metas de usabilidade faltantes | 03/12/2024 | [Pedro Luiz](https://github.com/pedroluizfo) |
| 1.2 | 23/12/2026 | [Weverton Rodrigues](https://github.com/vevetin) | Correção da atribuição teórica (Preece, Rogers & Sharp / Barbosa vs. Nielsen), inclusão de metas de UX, critérios verificáveis e referências primárias | 23/12/2026 | [Weverton Rodrigues](https://github.com/vevetin) |
