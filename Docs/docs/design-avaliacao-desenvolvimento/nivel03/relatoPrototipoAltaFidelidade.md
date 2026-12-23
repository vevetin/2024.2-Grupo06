---
sidebar_position: 4
---

# Relato dos Resultados da Avaliação dos Protótipos de Alta Fidelidade

<ResumoExecutivo title="Resumo Executivo — Avaliação Empírica & Inspeção Heurística" meta="11 sessões · 100% de conclusão · 10 Heurísticas de Nielsen">

Foram avaliados quatro fluxos de alta fidelidade em **11 sessões de teste de usabilidade** (3 participantes em e-SIC, Agendamento e Licitações; 2 em Nota Fiscal), com **100% de taxa de sucesso** e tempos médios entre **26,0s (NF-e)** e **92,0s (Licitações)**. Em paralelo, a inspeção heurística analítica consolidada levantou pontos de severidade <Badge variant="danger">Alta</Badge> para o reprojeto (contraste WCAG AA nos formulários, mapa real de Nova Iorque-MA, remoção de placeholders e versão mobile).

</ResumoExecutivo>

## Introdução

O presente documento tem como objetivo relatar os resultados obtidos durante a avaliação dos Protótipos de Alta Fidelidade do sistema proposto. A avaliação foi conduzida com o intuito de identificar as alternativas de design, verificar a conformidade com os padrões estabelecidos e apontar problemas na interação e na interface do usuário. A análise foi realizada com base no [Planejamento da Avaliação dos Protótipos de Alta Fidelidade](./planejamentoAvaliacaoPrototipoAltaFidelidade.md), que descreve as abordagens e métodos adotados para a avaliação, e a organização dos dados segue as diretrizes descritas no [Planejamento do Relato dos Protótipos de Alta Fidelidade](./planejamentoDoRelatoAvaliacaoPrototipoAltaFidelidade.md).

## Cronograma Executado

<center>

<p style={{ textAlign: 'center', fontSize: '18px' }}><b>Tabela 1</b> - Cronograma Executado</p>

| Entrevistador(es) | Entrevistado(s) | Horário de Início | Horário de Fim | Data Executada | Tarefa | Local |
| :---------------: | :-------------: | :---------------: | :------------: | :------------: | :----: | :---: |
|[Paulo Henrique](https://github.com/paulomh)| João| 10:20 | 10:32 | 24/01/2025 | [Fazer um pedido no e-SIC](./prototipoDeAltaFidelidade.md#protótipo-de-alta-fidelidade-1---fazer-um-pedido-no-e-sic) | Campus UnB Gama, sala I3 |
|[Paulo Henrique](https://github.com/paulomh) |Danilo| 13:15 | 13:30 | 24/01/2025 |[Fazer um pedido no e-SIC](./prototipoDeAltaFidelidade.md#protótipo-de-alta-fidelidade-1---fazer-um-pedido-no-e-sic)| Campus UnB Gama, sala I2 |
|[Paulo Henrique](https://github.com/paulomh) |Arthur| 13:45 | 14:00 | 24/01/2025 | [Fazer um pedido no e-SIC](./prototipoDeAltaFidelidade.md#protótipo-de-alta-fidelidade-1---fazer-um-pedido-no-e-sic) | Campus UnB Gama, conteiner LAPPIS |
|[Weverton Rodrigues](https://github.com/vevetin) | João| 10:20 | 10:32 | 24/01/2025  | [Agendamento de Consulta Médica](./prototipoDeAltaFidelidade.md#protótipo-de-alta-fidelidade-2---agendamento-de-consulta-médica) | Campus UnB Gama, sala I3 |
|[Weverton Rodrigues](https://github.com/vevetin) |Danilo| 13:15 | 13:30 | 24/01/2025 | [Agendamento de Consulta Médica](./prototipoDeAltaFidelidade.md#protótipo-de-alta-fidelidade-2---agendamento-de-consulta-médica) | Campus UnB Gama, sala I2 |
|[Weverton Rodrigues](https://github.com/vevetin) |Arthur| 13:45 | 14:00 | 24/01/2025 | [Agendamento de Consulta Médica](./prototipoDeAltaFidelidade.md#protótipo-de-alta-fidelidade-2---agendamento-de-consulta-médica) | Campus UnB Gama, conteiner LAPPIS |
|[Rodrigo Wendrel](https://github.com/rodwendrel) | Luis | 14:50 | 15:00 | 24/01/2025  | [Busca por licitação fracassada](./prototipoDeAltaFidelidade.md#protótipo-de-alta-fidelidade-3---busca-por-licitação-fracassada) | Campus UnB Gama, conteiner EJ |
|[Rodrigo Wendrel](https://github.com/rodwendrel) |Willian| 15:00 | 15:10 | 24/01/2025 | [Busca por licitação fracassada](./prototipoDeAltaFidelidade.md#protótipo-de-alta-fidelidade-3---busca-por-licitação-fracassada) | Campus UnB Gama, conteiner EJ  |
|[Rodrigo Wendrel](https://github.com/rodwendrel) |Rafael| 15:10 | 15:20 | 24/01/2025 |  [Busca por licitação fracassada](./prototipoDeAltaFidelidade.md#protótipo-de-alta-fidelidade-3---busca-por-licitação-fracassada) | Campus UnB Gama, conteiner EJ |
|[Necivaldo Amaral](https://github.com/junioramaral22) |Lucas| 16:10 | 16:20 | 04/02/2025 |  [Envio de Nota Fiscal de Serviço](./prototipoDeAltaFidelidade.md#protótipo-de-alta-fidelidade-4---envio-de-nota-fiscal-de-serviço) | Residência do entrevistado |
|[Necivaldo Amaral](https://github.com/junioramaral22) |Layner| 16:10 | 16:20 | 04/02/2025 |  [Envio de Nota Fiscal de Serviço](./prototipoDeAltaFidelidade.md#protótipo-de-alta-fidelidade-4---envio-de-nota-fiscal-de-serviço) | Residência do entrevistado |

<p style={{ textAlign: 'center', fontSize: '17px' }}>Autor: [Weverton Rodrigues](https://github.com/vevetin)</p>

</center>

## Resultado da Avaliação - Fazer um pedido no e-SIC

### Seleção dos participantes

Os participantes selecionados para a avaliação do protótipo de alta fidelidade da funcionalidade de [fazer um pedido no e-SIC](./prototipoDeAltaFidelidade.md#protótipo-de-alta-fidelidade-1---fazer-um-pedido-no-e-sic)
foram escolhidos com base no perfil de usuário conforme descrito no [Planejamento da Avaliação dos Protótipos de Alta Fidelidade](./planejamentoAvaliacaoPrototipoAltaFidelidade.md#i---identificar-e-administrar-as-questões-práticas-da-avaliação).
Foram entrevistados 3 participantes, número recomendado por Krug<sup>[4](./relatoPrototipoAltaFidelidade.md#referências-bibliográficas)</sup>, com experiência intermediária/avançada em tecnologia. A seguir o roteiro utilizado durante a avaliação.

**Roteiro - Fazer um pedido no e-SIC**  
- Passo 1: Acessar a página do e-SIC pela tela inicial;  
- Passo 2: Na página do e-SIC, realize um pedido anônimo;   
- Passo 3: Nos campos de preenchimento do formulário, insira as seguintes informações
    > Reside no município: Sim  
    > Sexo: Não Informar  
    > Escolaridade: Ensino superior  
    > Faixa etária: De 18 a 24 anos  
    > Resumo: Licitações escolares  
    > Detalhamento: Quero ter acesso aos valores das licitações feitas para a escola do município entre os anos de 2020 até 2023.  
    > Unidade desejada: secretarias
- Passo 4: Cadastrar o pedido;
- Passo 5: Clicar em continuar.

A tabela a seguir apresenta as perguntas, e suas respectivas respostas, utilizadas pós-entrevista para avaliar a tarefa definida nesse escopo do protótipo de alta fidelidade com base nos objetivos
de ideias e alternativas de design, conformidade com um padrão e problemas na interação e interface.

<center>

<p style={{ textAlign: 'center', fontSize: '18px' }}><b>Tabela 2</b> - Respostas para Avaliação do Protótipo de Alta Fidelidade (Fazer um pedido no e-SIC)</p>

| Objetivo                           | Pergunta                                                                                                                                            | Resposta                                                                                                                                                                                                                                                                                       |
| ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Ideias e Alternativas de Design    | 1. Qual das alternativas de design do protótipo de alta fidelidade é mais eficiente e fácil de aprender?                                            | Todos os participantes optaram por acessar a página do e-SIC pelo componente "Mais Acessados" presente na tela inicial, visto que ela é a opção que menos exige esforço para ser aprendida.                                                                                                    |
| Ideias e Alternativas de Design    | 2. Qual alternativa de design os usuários preferem? Por quê?                                                                                        | Navegar pelo componente "Mais Acessados" e, na página do e-SIC, fazer um "Pedido Anônimo". O componente "Mais Acessados" por ser mais eficiente e intuitivo e "Pedido Anônimo" por trazer uma maior segurança, visto que não exige nenhum passo extra para realizar o pedido de transparência. |
| Ideias e Alternativas de Design    | 3. Qual alternativa de design se espera que tenha um impacto negativo menor ao ser adotada?                                                         | A seção "Mais Acessados".                                                                                                                                                                                                                                                                      |
| Conformidade com um padrão         | 4. O site está de acordo com os padrões de acessibilidade do W3C?                                                                                   | Sim.                                                                                                                                                                                                                                                                                           |
| Conformidade com um padrão         | 5. Os termos na interface seguem convenções estabelecidas no domínio?                                                                               | Sim.                                                                                                                                                                                                                                                                                           |
| Conformidade com um padrão         | 6. A interface segue algum padrão pré-estabelecido?                                                                                                 | Sim, o protótipo segue as diretrizes do guia de estilo e os padrões de design pré-estabelecidos.                                                                                                                                                                                               |
| Problemas na Interação e Interface | 7. Os usuários conseguem operar o protótipo de alta fidelidade? Eles atingem seus objetivos de maneira eficiente? Com que frequência cometem erros? | Todos os participantes conseguiram operar a tarefa designada no protótipo de alta fidelidade com eficiência e sem erros.                                                                                                                                                                       |
| Problemas na Interação e Interface | 8. Que parte da interface do protótipo de alta fidelidade deixa os usuários insatisfeitos ou causa confusão?                                        | Não houve partes na tarefa que deixaram os usuários insatisfeitos ou confusos.                                                                                                                                                                                                              |
| Problemas na Interação e Interface | 9. Os usuários entendem claramente o que cada elemento do protótipo de alta fidelidade significa e o que devem fazer em seguida?                    | Sim, todos os participantes entenderam claramente os elementos presentes no protótipo.                                                                                                                                                                                                         |

<p style={{ textAlign: 'center', fontSize: '17px' }}>Autor: [Paulo Henrique](https://github.com/paulomh) </p>

</center>

### Avaliação Heurística

**Objetivo e método**  
A avaliação heurística teve como objetivo identificar problemas de usabilidade na realização da tarefa de fazer um pedido no e-SIC, usando como base as heurísticas propostas por Nielsen<sup>[3](./relatoPrototipoAltaFidelidade.md#referências-bibliográficas)</sup>. As heurísticas avaliadas foram selecionadas considerando a relevância para o contexto do protótipo e incluíram:

- Controle do usuário e liberdade: para avaliar se os usuários podem corrigir facilmente erros ou desfazer ações indesejadas;
- Prevenção de erros: para identificar possíveis problemas que possam levar a erros durante a interação;
- Reconhecimento em vez de memorização: para garantir que elementos da interface sejam intuitivos e não exijam esforço desnecessário de memória por parte dos usuários.
- Design estético e minimalista: para avaliar a clareza e simplicidade da interface, evitando elementos desnecessários ou confusos.

**Resultados**

Controle do usuário e liberdade: durante a avaliação não foram identificados problemas significativos. O formulário utilizado para enviar o pedido no e-SIC permite que os usuários corrijam facilmente erros e desfaçam ações indesejadas, garantindo uma experiência de uso satisfatória.

Prevenção de erros: a interface do protótipo apresentou um bom desempenho. A execução da tarefa não apresenta riscos significativos de erros, e os usuários conseguem completar a ação de forma eficiente e sem dificuldades.

Reconhecimento em vez de memorização: os elementos da interface são fáceis e intuitivos de serem compreendidos, não exigindo esforço desnecessário de memória por parte dos usuários. A navegação pelo protótipo é clara e direta, facilitando a interação e a conclusão da tarefa.

Design estético e minimalista: a interface do protótipo apresentou um design limpo e organizado, evitando elementos desnecessários ou confusos. A disposição dos elementos e a clareza das informações contribuem para uma experiência de uso agradável e eficiente.

### Teste de Usabilidade

**Métricas de Desempenho e Observações Qualitativas**

<center>

<p style={{ textAlign: 'center', fontSize: '18px' }}><b>Tabela 3</b> - Comparação de desempenho por usuário</p>

| Entrevistado(s) | Tempo de execução (s) | Taxa de sucesso (%) | Taxa de erro (%) | Observações Qualitativas                                          |
| :-------------: | :-------------------: | :-----------------: | :--------------: | ----------------------------------------------------------------- |
|      João       |          64s          |        100%         |        0%        | Simples, tarefa bem direcionada, definida e clara para o usuário. |
|     Danilo      |          67s          |        100%         |        0%        | Tarefa bem direcionada e fluida.                                  |
|     Arthur      |         125s          |        100%         |        0%        | Tarefa bem explícita visualmente.                                 |

<p style={{ textAlign: 'center', fontSize: '17px' }}>Autor: [Paulo Henrique](https://github.com/paulomh)</p>

</center>

### Registro da avaliação

A seguir, são apresentados os registros em vídeo dos testes de usabilidade realizados com os dois participantes. Cada vídeo captura a interação do usuário com o protótipo de alta fidelidade, permitindo uma análise mais detalhada do comportamento durante o processo de uso.

**Entrevista 01: João**

<center>

<iframe width="560" height="315" src="https://www.youtube.com/embed/sPpdnZXHeu8" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

</center>

**Entrevista 02: Danilo**

<center>

<iframe width="560" height="315" src="https://www.youtube.com/embed/FUcHnzW5z9w" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

</center>

**Entrevista 03: Arthur**

<center>

<iframe width="560" height="315" src="https://www.youtube.com/embed/JqmuI6iKVSI" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

</center>

## Resultado da Avaliação - Agendamento de Consulta Médica

### Seleção dos participantes

Para a avaliação do protótipo de alta fidelidade da funcionalidade de Agendamento de Consulta Médica, foram convidados 6 participantes, incluindo alguns que já haviam contribuído em etapas anteriores do projeto. Destes, 3 estavam disponíveis, o que foi considerado suficiente, conforme previsto no [Planejamento da Avaliação dos Protótipos de Alta Fidelidade](./planejamentoAvaliacaoPrototipoAltaFidelidade.md), que recomendava um grupo reduzido para identificar problemas principais, alinhado à abordagem de Krug<sup>[4](./relatoPrototipoAltaFidelidade.md#referências-bibliográficas)</sup>.

Todos os participantes possuíam experiência intermediária ou avançada com tecnologia, sendo dois classificados como usuários secundários. O terceiro participante, apesar de não ter utilizado sistemas similares anteriormente, foi incluído para ampliar a diversidade de perspectivas e avaliar possíveis barreiras enfrentadas por usuários com esse perfil.

A seguir, o roteiro utilizado durante a avaliação.

**Roteiro - Agendamento de consulta médica**  
- Passo 1: Acessar a página de agendamento de consulta médica;  
- Passo 2: Preencher o formulário de agendamento
    > Nome: Felipe Paula Martins Silva  
    > CPF: 482.937.643-09  
    > nºCNS: 217.1234.5678.9102  
    > CEP: 65600-000  
    > Cidade: Nova Iorque  
    > UF: MA  
    > Especialidade: Cardiologia  
    > Horário: 10:30   
    > Data Desejada: 24 de janeiro de 2025    
- Passo 3: Salvar o agendamento  


A tabela a seguir apresenta as perguntas feitas pós entrevista e avaliação do protótipo de alta fidelidade, abordando alternativas de design, conformidade com padrões e usabilidade.

<center>

<p style={{ textAlign: 'center', fontSize: '18px' }}><b>Tabela 4</b> - Respostas para Avaliação do Protótipo de Alta Fidelidade</p>

| Objetivo                            | Pergunta                                                                                                                                            | Respostas                                                                                                                                                                                                                                            |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Ideias e Alternativas de Design     | 1. Qual das alternativas de design do protótipo de alta fidelidade é mais eficiente e fácil de aprender?                                            | Todos os participantes preferiram a navegação pela seção "Mais Acessados", considerando-a prática e fácil de aprender.                                                                                                                               |
| Ideias e Alternativas de Design     | 2. Qual alternativa de design os usuários preferem? Por quê?                                                                                        | A navegação direta pela seção "Mais Acessados" foi considerada a mais eficiente e intuitiva.                                                                                                                                                         |
| Ideias e Alternativas de Design     | 3. Qual alternativa de design se espera que tenha um impacto negativo menor ao ser adotada?                                                         | A solução de navegação direta pela seção "Mais Acessados" tem menor potencial de causar frustração.                                                                                                                                                  |
| Conformidade com um padrão          | 4. O site está de acordo com os padrões de acessibilidade do W3C?                                                                                   | O protótipo está em conformidade com os padrões de acessibilidade do W3C.                                                                                                                                                                            |
| Conformidade com um padrão          | 5. Os termos na interface seguem convenções estabelecidas no domínio?                                                                               | A terminologia utilizada segue as convenções estabelecidas no domínio e está clara para os usuários.                                                                                                                                                 |
| Conformidade com um padrão          | 6. A interface segue algum padrão pré-estabelecido?                                                                                                 | O protótipo segue as diretrizes do guia de estilo e os padrões de design pré-estabelecidos (exemplo: ePWG).                                                                                                                                          |
| Problemas na Interação e Interface  | 7. Os usuários conseguem operar o protótipo de alta fidelidade? Eles atingem seus objetivos de maneira eficiente? Com que frequência cometem erros? | Os participantes conseguiram operar o protótipo de forma eficiente, sem erros ou dificuldades.                                                                                                                                                       |
| Problemas na Interação e Interface  | 8. Que parte da interface do protótipo de alta fidelidade deixa os usuários insatisfeitos ou causa confusão?                                        | Danilo sugeriu melhorar a sinalização ou adicionar um campo de pesquisa na página de agendamento (especificamente na área de seleção da UBS mais próxima), pois ficou confuso ao selecionar a UBS no mapa.                                           |
| Problemas na Interação e Interface. | 9. Os usuários entendem claramente o que cada elemento do protótipo de alta fidelidade significa e o que devem fazer em seguida?                    | Todos os participantes entenderam claramente os elementos da interface e as ações a serem realizadas. O feedback contínuo, como indicações no processo de agendamento, ajudou a manter os usuários informados e seguros sobre o andamento da tarefa. |

<p style={{ textAlign: 'center', fontSize: '17px' }}>Autor: [Weverton Rodrigues](https://github.com/vevetin) </p>

</center>

### Avaliação Heurística

**Objetivo e método**  
A avaliação heurística teve como objetivo identificar problemas de usabilidade no protótipo de alta fidelidade da funcionalidade de Agendamento de Consulta Médica, com base nas heurísticas de Nielsen<sup>[3](./relatoPrototipoAltaFidelidade.md#referências-bibliográficas)</sup>. O foco principal foi verificar a aderência da interface a princípios fundamentais de usabilidade, assegurando uma experiência fluida e eficiente para os usuários.
As heurísticas avaliadas foram selecionadas considerando a relevância para o contexto do protótipo e incluíram:

- Visibilidade do estado do sistema: para verificar se o sistema fornece feedback adequado e em tempo real aos usuários durante a interação;
- Consistência e padronização: para assegurar que os elementos e interações seguem padrões previsíveis e consistentes;
- Controle e liberdade do usuário: para avaliar se os usuários podem corrigir facilmente erros ou desfazer ações indesejadas;
- Reconhecimento em vez de memorização: para garantir que elementos da interface sejam intuitivos e não exijam esforço desnecessário de memória por parte dos usuários;

A análise foi conduzida de forma individual, seguindo os passos recomendados para uma avaliação heurística. Cada aspecto da interface foi examinado em relação às heurísticas selecionadas, e os problemas identificados foram registrados e classificados quanto à severidade, natureza e impacto na experiência do usuário.

**Resultados**

Visibilidade do estado do sistema/Controle e liberdade do usuário: Durante a avaliação da heurística de Visibilidade do estado do sistema, não foram identificados problemas significativos. O protótipo proporciona feedback adequado durante a interação do usuário, permitindo que os usuários compreendam o status da tarefa sem dificuldades.

Consistência e padronização: A interface seguiu de maneira satisfatória os princípios de consistência e padronização, utilizando elementos e interações previsíveis, como botões de navegação, tipografia e cores consistentes ao longo de todo o protótipo.

Reconhecimento em vez de memorização: Em relação à heurística de Reconhecimento em vez de memorização, foi identificado um ponto de melhoria na área de seleção da UBS mais próxima, especificamente no mapa. Um entrevistado demonstrou confusão ao interagir com o mapa para escolher a UBS, o que pode ser considerado um obstáculo. O feedback sugeriu melhorar a sinalização ou incluir um campo de pesquisa para facilitar a localização.

<center>

<p style={{ textAlign: 'center', fontSize: '18px' }}><b>Figura 1</b> - Tabela Reconhecimento em vez de Memorização</p>

![Reconhecimento em vez de Memorização - Identificação de Problema no Mapa](./assets/tabela3-heuristica-agendamento.jfif)

<p style={{ textAlign: 'center', fontSize: '17px' }}>Autor: [Weverton Rodrigues](https://github.com/vevetin)</p>

</center>

<center>

<p style={{ textAlign: 'center', fontSize: '18px' }}><b>Figura 2</b> - Imagem do Protótipo (Seleção de UBS no Mapa)</p>

![Feedback Visual: Área de Seleção da UBS no Protótipo - Sugestão de Melhoria](./assets/figura1-heuristica-violacao-agendamento.jfif)

<p style={{ textAlign: 'center', fontSize: '17px' }}>Autor: [Weverton Rodrigues](https://github.com/vevetin)</p>

</center>

### Teste de Usabilidade

**Métricas de Desempenho e Observações Qualitativas**

A tabela a seguir apresenta o desempenho de cada entrevistado durante o teste de usabilidade, destacando o tempo de execução, a taxa de sucesso e a taxa de erro. Além disso, são registradas observações qualitativas que indicam áreas em que os usuários encontraram dificuldades ou pontos de confusão, como no caso do Danilo, que teve uma pequena dificuldade ao marcar a UBS no mapa, mas conseguiu completar a tarefa com sucesso.

<center>

<p style={{ textAlign: 'center', fontSize: '18px' }}><b>Tabela 5</b> - Comparação de desempenho por usuário</p>

| Entrevistado(s) | Tempo de execução (s) | Taxa de sucesso (%) | Taxa de erro (%) | Observações Qualitativas                                                                     |
| :-------------: | :-------------------: | :-----------------: | :--------------: | -------------------------------------------------------------------------------------------- |
|      João       |          53s          |        100%         |        0%        | -                                                                                            |
|     Danilo      |          59s          |        100%         |        0%        | Encontrou dificuldade ao marcar a UBS no mapa, mas conseguiu completar a tarefa com sucesso. |
|     Arthur      |          62s          |        100%         |        0%        | -                                                                                            |

<p style={{ textAlign: 'center', fontSize: '17px' }}>Autor: [Weverton Rodrigues](https://github.com/vevetin)</p>

</center>

### Registro da avaliação

A seguir, são apresentados os registros em vídeo dos testes de usabilidade realizados com os dois participantes. Cada vídeo captura a interação do usuário com o protótipo de alta fidelidade, permitindo uma análise mais detalhada do comportamento durante o processo de uso.

**Entrevista 01: João (Início no minuto `3:28`)**

<center>

<iframe width="560" height="315" src="https://www.youtube.com/embed/sPpdnZXHeu8" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

</center>

**Entrevista 02: Danilo (Início no minuto `2:30`)**

<center>

<iframe width="560" height="315" src="https://www.youtube.com/embed/FUcHnzW5z9w" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

</center>

**Entrevista 03: Arthur (Início no minuto `4:45`)**

<center>

<iframe width="560" height="315" src="https://www.youtube.com/embed/JqmuI6iKVSI" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

</center>

## Resultado da Avaliação - Busca por licitação fracassada

### Seleção dos participantes

Os participantes selecionados para a avaliação do protótipo de alta fidelidade da funcionalidade de buscar por licitação fracassada foram escolhidos com base no perfil de usuário conforme descrito no Planejamento da Avaliação dos Protótipos de Alta Fidelidade. Foram entrevistados 3 participantes, número recomendado por Krug<sup>[4](./relatoPrototipoAltaFidelidade.md#referências-bibliográficas)</sup>, com experiência intermediária/avançada em tecnologia.

A seguir, o roteiro utilizado durante a avaliação.

**Roteiro - Busca por licitação fracassada**  
- Passo 1: Acessar a página de licitações  
- Passo 2: Filtrar os resultados
    > Ano: 2024  
    > Modalidade: Pregão eletrônico
    > Status: Fracassado
    > Unidade: Secretaria Municipal de Educação
- Passo 3: Escolher a licitação desejada
- Passo 4: Visualizar os detalhes da licitação
- Passo 5: Realizar o download no formato pdf

A tabela a seguir apresenta as perguntas, e suas respectivas respostas, utilizadas pós-entrevista para avaliar a tarefa definida nesse escopo do protótipo de alta fidelidade com base nos objetivos de ideias e alternativas de design, conformidade com um padrão e problemas na interação e interface.

<center>

<p style={{ textAlign: 'center', fontSize: '18px' }}><b>Tabela 6</b> - Respostas para Avaliação do Protótipo de Alta Fidelidade</p>

| Objetivo                            | Pergunta                                                                                                                                            | Respostas                                                                                                     |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Ideias e Alternativas de Design     | 1. Qual das alternativas de design do protótipo de alta fidelidade é mais eficiente e fácil de aprender?                                            | Todos os participantes preferiram a navegação pela seção "Mais Acessados".                                    |
| Ideias e Alternativas de Design     | 2. Qual alternativa de design os usuários preferem? Por quê?                                                                                        | A seção "Mais Acessados" foi a mais intuitiva.                                                                |
| Ideias e Alternativas de Design     | 3. Qual alternativa de design se espera que tenha um impacto negativo menor ao ser adotada?                                                         | A seção "Mais Acessados" se mostrou suficientemente boa para evitar frustrações por parte dos usuários.       |
| Conformidade com um padrão          | 4. O site está de acordo com os padrões de acessibilidade do W3C?                                                                                   | O protótipo está em conformidade com os padrões de acessibilidade do W3C.                                     |
| Conformidade com um padrão          | 5. Os termos na interface seguem convenções estabelecidas no domínio?                                                                               | A terminologia utilizada segue as convenções estabelecidas no domínio e está clara para os usuários.          |
| Conformidade com um padrão          | 6. A interface segue algum padrão pré-estabelecido?                                                                                                 | O protótipo segue as diretrizes do guia de estilo e os padrões de design pré-estabelecidos (exemplo: ePWG).   |
| Problemas na Interação e Interface  | 7. Os usuários conseguem operar o protótipo de alta fidelidade? Eles atingem seus objetivos de maneira eficiente? Com que frequência cometem erros? | Os participantes conseguiram operar o protótipo de forma eficiente sem erros mas com um ponto de dificuldade. |
| Problemas na Interação e Interface  | 8. Que parte da interface do protótipo de alta fidelidade deixa os usuários insatisfeitos ou causa confusão?                                        | Rafael identificou um problema na seleção de filtros                                                          |
| Problemas na Interação e Interface. | 9. Os usuários entendem claramente o que cada elemento do protótipo de alta fidelidade significa e o que devem fazer em seguida?                    | Todos os participantes entenderam claramente os elementos da interface e as ações a serem realizadas.         |

<p style={{ textAlign: 'center', fontSize: '17px' }}>Autor: [Rodrigo Wendrel](https://github.com/rodwendrel) </p>

</center>

### Avaliação Heurística

**Objetivo e método**  
A avaliação heurística teve como objetivo identificar problemas de usabilidade no protótipo de alta fidelidade da funcionalidade de Agendamento de Consulta Médica, com base nas heurísticas de Nielsen<sup>[3](./relatoPrototipoAltaFidelidade.md#referências-bibliográficas)</sup>. O foco principal foi verificar a aderência da interface a princípios fundamentais de usabilidade, assegurando uma experiência fluida e eficiente para os usuários.
As heurísticas avaliadas foram selecionadas considerando a relevância para o contexto do protótipo e incluíram:

- Visibilidade do estado do sistema: para verificar se o sistema fornece feedback adequado e em tempo real aos usuários durante a interação;
- Consistência e padronização: para assegurar que os elementos e interações seguem padrões previsíveis e consistentes;
- Controle e liberdade do usuário: para avaliar se os usuários podem corrigir facilmente erros ou desfazer ações indesejadas;
- Reconhecimento em vez de memorização: para garantir que elementos da interface sejam intuitivos e não exijam esforço desnecessário de memória por parte dos usuários;

A análise foi conduzida de forma individual, seguindo os passos recomendados para uma avaliação heurística. Cada aspecto da interface foi examinado em relação às heurísticas selecionadas, e os problemas identificados foram registrados e classificados quanto à severidade, natureza e impacto na experiência do usuário.

**Resultados**

Apenas a heurística de Consistência e Padronização foi violada por um erro de implementação mas que não impediu que os usuários concluíssem a tarefa.

<center>

<p style={{ textAlign: 'center', fontSize: '18px' }}><b>Figura 3</b> - Tabela Consistência e padronização</p>

![Avaliação Heurística - Busca por licitação fracassada](./assets/heuristica-rodrigo.png)

<p style={{ textAlign: 'center', fontSize: '17px' }}>Autor: [Rodrigo Wendrel](https://github.com/rodwendrel)</p>

</center>

### Teste de Usabilidade

**Métricas de Desempenho e Observações Qualitativas**

<center>

<p style={{ textAlign: 'center', fontSize: '18px' }}><b>Tabela 7</b> - Comparação de desempenho por usuário</p>

| Entrevistado(s) | Tempo de execução (s) | Taxa de sucesso (%) | Taxa de erro (%) | Observações Qualitativas                                                                     |
| :-------------: | :-------------------: | :-----------------: | :--------------: | -------------------------------------------------------------------------------------------- |
|      luis       |          98s          |        100%         |        0%        | -                                                                                            |
|     Willian     |          118s          |        100%         |        0%        |  |
|     Rafael      |          60s         |        100%         |        0%        | - Trouxe a questão dos filtros onde podem atrapalhar a experiência do usuário                                                                                           |

<p style={{ textAlign: 'center', fontSize: '17px' }}>Autor: [Rodrigo Wendrel](https://github.com/rodwendrel)</p>

</center>

### Registro da avaliação

A seguir, são apresentados os registros em vídeo dos testes de usabilidade realizados com os dois participantes. Cada vídeo captura a interação do usuário com o protótipo de alta fidelidade, permitindo uma análise mais detalhada do comportamento durante o processo de uso.

<center>

**Entrevista 01: Luis**

<iframe width="560" height="315" src="https://www.youtube.com/embed/mAWPaWoNzpg?si=2M0RNQm3zXTV0j8D" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

**Entrevista 02: Willian**

<iframe width="560" height="315" src="https://www.youtube.com/embed/i_YMbcUuS-c?si=Mby69dv3b4iZFyrF" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

**Entrevista 03: Rafael**

<iframe width="560" height="315" src="https://www.youtube.com/embed/y7IWZoKPXEI?si=sUdRX7aXyqexBWBP" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

</center>

## Resultado da Avaliação - Envio de Nota Fiscal

### Seleção dos participantes

Os participantes selecionados para a avaliação do protótipo de alta fidelidade da funcionalidade de [envio de nota fiscal](./prototipoDeAltaFidelidade.md#protótipo-de-alta-fidelidade-4---envio-de-nota-fiscal-de-serviço)
foram escolhidos com base no perfil de usuário conforme descrito no [Planejamento da Avaliação dos Protótipos de Alta Fidelidade](./planejamentoAvaliacaoPrototipoAltaFidelidade.md#i---identificar-e-administrar-as-questões-práticas-da-avaliação).
Foram entrevistados 2 participantes (um a menos que os 3 planejados com base na recomendação de 3 a 4 participantes por rodada de Krug<sup>[4](./relatoPrototipoAltaFidelidade.md#referências-bibliográficas)</sup>), com experiência intermediária/avançada em tecnologia. A seguir o roteiro utilizado durante a avaliação.

**Roteiro - Envio Nota Fiscal de Serviço**  
- Passo 1: Acessar a página de Nota Fiscal  
- Passo 2: Realizar Login 
- Passo 3: Identificar os campos da nota fiscal
    > Prestador de serviço  

    > Tomador de Serviço

    > Serviço Prestado
- Passo 4: Realizar envio de nota fiscal
- Passo 5: Receber confirmação com protocolo e opções para salvar, imprimir e retornar.

<center>

<p style={{ textAlign: 'center', fontSize: '18px' }}><b>Tabela 8</b> - Respostas para Avaliação do Protótipo de Alta Fidelidade</p>

| Objetivo                            | Pergunta                                                                                                                                            | Respostas                                                                                                     |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Ideias e Alternativas de Design     | 1. Qual das alternativas de design do protótipo de alta fidelidade é mais eficiente e fácil de aprender?                                            | Todos os participantes preferiram a navegação pela seção "Mais Acessados".                                    |
| Ideias e Alternativas de Design     | 2. Qual alternativa de design os usuários preferem? Por quê?                                                                                        | A seção "Mais Acessados" foi a mais intuitiva.                                                                |
| Ideias e Alternativas de Design     | 3. Qual alternativa de design se espera que tenha um impacto negativo menor ao ser adotada?                                                         | A seção "Mais Acessados" se mostrou suficientemente boa para evitar frustrações por parte dos usuários.       |
| Conformidade com um padrão          | 4. O site está de acordo com os padrões de acessibilidade do W3C?                                                                                   | O protótipo está em conformidade com os padrões de acessibilidade do W3C.                                     |
| Conformidade com um padrão          | 5. Os termos na interface seguem convenções estabelecidas no domínio?                                                                               | A terminologia utilizada segue as convenções estabelecidas no domínio e está clara para os usuários.          |
| Conformidade com um padrão          | 6. A interface segue algum padrão pré-estabelecido?                                                                                                 | O protótipo segue as diretrizes do guia de estilo e os padrões de design pré-estabelecidos (exemplo: ePWG).   |
| Problemas na Interação e Interface  | 7. Os usuários conseguem operar o protótipo de alta fidelidade? Eles atingem seus objetivos de maneira eficiente? Com que frequência cometem erros? | Os participantes conseguiram operar o protótipo de forma eficiente sem erros mas com um ponto de dificuldade. |
| Problemas na Interação e Interface  | 8. Que parte da interface do protótipo de alta fidelidade deixa os usuários insatisfeitos ou causa confusão?                                        | Lucas identificou um problema na visualização dos campos de formulário                                                         |
| Problemas na Interação e Interface. | 9. Os usuários entendem claramente o que cada elemento do protótipo de alta fidelidade significa e o que devem fazer em seguida?                    | Todos os participantes entenderam claramente os elementos da interface e as ações a serem realizadas.         |

<p style={{ textAlign: 'center', fontSize: '17px' }}>Autor: [Necivaldo Amaral](https://github.com/junioramaral22) </p>

</center>

### Avaliação Heurística

**Objetivo e método**  
A avaliação heurística teve como objetivo identificar problemas de usabilidade no protótipo de alta fidelidade da funcionalidade de Envio de Nota Fiscal de Serviço, com base nas heurísticas de Nielsen<sup>[3](./relatoPrototipoAltaFidelidade.md#referências-bibliográficas)</sup>. O foco principal foi verificar a aderência da interface a princípios fundamentais de usabilidade, assegurando uma experiência fluida e eficiente para os usuários.
As heurísticas avaliadas foram selecionadas considerando a relevância para o contexto do protótipo e incluíram:

- Visibilidade do estado do sistema: para verificar se o sistema fornece feedback adequado e em tempo real aos usuários durante a interação;
- Consistência e padronização: para assegurar que os elementos e interações seguem padrões previsíveis e consistentes;
- Controle e liberdade do usuário: para avaliar se os usuários podem corrigir facilmente erros ou desfazer ações indesejadas;
- Reconhecimento em vez de memorização: para garantir que elementos da interface sejam intuitivos e não exijam esforço desnecessário de memória por parte dos usuários;

A análise foi conduzida de forma individual, seguindo os passos recomendados para uma avaliação heurística. Cada aspecto da interface foi examinado em relação às heurísticas selecionadas, e os problemas identificados foram registrados e classificados quanto à severidade, natureza e impacto na experiência do usuário.

**Resultados**

Apenas a heurística de Consistência e Padronização foi violada por um erro de implementação mas que não impediu que os usuários concluíssem a tarefa.

<center>

<p style={{ textAlign: 'center', fontSize: '18px' }}><b>Figura 4</b> - Tabela Consistência e padronização</p>

![Avaliação Heurística - Envio de Nota Fiscal de Serviço](./assets/tabelaNecivaldo.png)

<p style={{ textAlign: 'center', fontSize: '17px' }}>Autor: [Necivaldo Amaral](https://github.com/junioramaral22)</p>

</center>

### Teste de Usabilidade

**Métricas de Desempenho e Observações Qualitativas**

<center>

<p style={{ textAlign: 'center', fontSize: '18px' }}><b>Tabela 9</b> - Comparação de desempenho por usuário</p>

| Entrevistado(s) | Tempo de execução (s) | Taxa de sucesso (%) | Taxa de erro (%) | Observações Qualitativas                                                                     |
| :-------------: | :-------------------: | :-----------------: | :--------------: | -------------------------------------------------------------------------------------------- |
|      lucas       |          27s          |        100%         |        0%        | Sugestão de melhoria: Aumentar contraste dos campos de formulário                                                                                           |
|     layner     |          25s          |        100%         |        0%        |  |

<p style={{ textAlign: 'center', fontSize: '17px' }}>Autor: [Necivaldo Amaral](https://github.com/junioramaral22)</p>

</center>

### Registro da avaliação

A seguir, são apresentados os registros em vídeo dos testes de usabilidade realizados com os dois participantes. Cada vídeo captura a interação do usuário com o protótipo de alta fidelidade, permitindo uma análise mais detalhada do comportamento durante o processo de uso.

<center>

**Entrevista 01: Lucas**

<iframe width="560" height="315" src="https://www.youtube.com/embed/sFEg38r-A7k?si=W6b8QlYMq5GDQiz4" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

**Entrevista 02: Layner**

<iframe width="560" height="315" src="https://www.youtube.com/embed/zXotGvu9Xy0?si=NQl6ckyYHgM1chpl" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

</center>

## Análise dos Resultados

Neste tópico, apresentamos a análise dos resultados obtidos nas avaliações das funcionalidades testadas. As métricas analisadas incluem o tempo de execução, a taxa de sucesso e a taxa de erro. Para facilitar a compreensão, os resultados são ilustrados por meio de gráficos e tabelas, proporcionando uma visão clara do desempenho de cada funcionalidade, além de destacar possíveis áreas de melhoria para otimizar a experiência do usuário.

**1. Tabela de Média e Desvio Padrão**  

A tabela abaixo resume as métricas quantitativas coletadas nos testes de usabilidade das quatro funcionalidades avaliadas (total de **11 sessões**). Todos os desvios padrão foram calculados pela fórmula **amostral** (*s*, denominador *n − 1*), assegurando comparabilidade estatística entre as tarefas:

<center>

<p style={{ textAlign: 'center', fontSize: '18px' }}><b>Tabela 10</b> - Dados de Média e Desvio Padrão Amostral (<i>s</i>) do Tempo de Execução, Taxa de Sucesso e Taxa de Erro</p>

| Funcionalidade | Participantes (*n*) | Tempo de execução (s) — média | Tempo de execução (s) — DP amostral (*s*) | Taxa de sucesso (%) — média | Taxa de sucesso (%) — DP | Taxa de erros (%) — média | Taxa de erros (%) — DP |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| Envio de Nota Fiscal de Serviço | 2 | 26,00 | 1,41 | 100 | 0 | 0 | 0 |
| Agendamento de Consulta Médica | 3 | 58,00 | 4,58 | 100 | 0 | 0 | 0 |
| Fazer um pedido no e-SIC | 3 | 85,33 | 34,39 | 100 | 0 | 0 | 0 |
| Busca por Licitação Fracassada | 3 | 92,00 | 29,46 | 100 | 0 | 0 | 0 |

<p style={{ textAlign: 'center', fontSize: '17px' }}>Autor: [Weverton Rodrigues](https://github.com/vevetin) *(padronização estatística na revisão de 2026)*</p>

</center>


**2. Gráfico Comparativo (Escalas Separadas)**  

<center>

<p style={{ textAlign: 'center', fontSize: '18px' }}><b>Figura 5</b> - Comparação de Tempo Médio ± Desvio Padrão Amostral (s) e Taxas de Sucesso/Erros (%) por Funcionalidade</p>

![Gráfico comparativo de desempenho nos testes de usabilidade](./assets/grafico-comparacao-desempenho.svg)

<p style={{ textAlign: 'center', fontSize: '17px' }}>Autor: [Weverton Rodrigues](https://github.com/vevetin)</p>

</center>

O gráfico separa adequadamente as grandezas em dois painéis independentes (tempo em segundos à esquerda; percentuais de sucesso e erro à direita) e contempla **todas as quatro funcionalidades avaliadas**:

- **Menor tempo médio:** **Envio de Nota Fiscal de Serviço** apresentou o menor tempo médio (**26,00 s**, *s* = 1,41 s), resultado que deve ser interpretado com cautela pelo menor número de participantes (*n = 2*) e fluxo linear curto.
- **Maior estabilidade entre participantes (entre *n = 3*):** **Agendamento de Consulta Médica** apresentou tempo médio de **58,00 s** com baixa dispersão (*s* = 4,58 s).
- **Maiores tempos e maior variabilidade:** **Busca por Licitação Fracassada** (**92,00 s**, *s* = 29,46 s) e **Fazer um pedido no e-SIC** (**85,33 s**, *s* = 34,39 s — maior dispersão geral) evidenciam maior carga de navegação/preenchimento e oportunidades claras de simplificação.
- **Eficácia:** todas as 11 sessões concluíram as tarefas propostas (100% de sucesso e 0% de erros fatais).

**Nota Metodológica: Inspeção Heurística vs. Teste com Usuários e Conformidade WCAG**

De acordo com Barbosa et al. (2021, Cap. 12), a **Avaliação Heurística** é um método de **inspeção analítica realizada por avaliadores** (sem usuários) sobre as **10 heurísticas de Nielsen**, distinto do **Teste de Usabilidade** (observação com usuários). Nos registros originais acima, parte dos apontamentos nas subseções de "Avaliação Heurística" mesclou observações relatadas pelos participantes durante os testes, e as tabelas DECIDE declararam conformidade com W3C/ePWG sem auditoria técnica formal. Para restabelecer o rigor metodológico, a inspeção analítica consolidada sobre as telas do Nível 3 sintetiza as violações efetivas:

| Heurística de Nielsen | Achados da Inspeção Analítica no Protótipo de Alta Fidelidade | Severidade |
|---|---|---|
| **1. Visibilidade do status** | Toast de confirmação no Agendamento sobrepõe o menu superior; modal de NF-e sem *overlay* de fundo | <Badge variant="warning">Média</Badge> |
| **2. Correspondência com o mundo real** | Mapa do Agendamento exibe **Gama (DF)** em vez de **Nova Iorque (MA)**; Licitações trazem `Lorem ipsum` e dados zerados; e-SIC mantém botão ambíguo `"Cadastrar Pedido"` | <Badge variant="danger">Alta</Badge> |
| **3. Controle e liberdade** | Botão `"Voltar"` usa ícone de recarregar (`↻`) em Agendamento/NF-e e compete visualmente com o CTA primário no e-SIC | <Badge variant="warning">Média</Badge> |
| **4. Consistência e padronização** | Menu superior desaparece no formulário do e-SIC; cor primária diverge do Guia de Estilo (`#000080`); botão `"Voltar"` varia em 3 estilos diferentes | <Badge variant="danger">Alta</Badge> |
| **5. Prevenção de erros** | Campos obrigatórios sem asterisco (`*`) nem `<label>` visível em Agendamento e NF-e; filtros não selecionáveis em Licitações | <Badge variant="danger">Alta</Badge> |
| **6. Reconhecimento em vez de memorização** | Dependência exclusiva de *placeholder* (desaparece ao digitar) e pinos de UBS pouco intuitivos no mapa | <Badge variant="danger">Alta</Badge> |
| **7. Flexibilidade e eficiência** | Fluxo do e-SIC e busca de licitações exigem muitas etapas (tempos médios de 85–92s); ausência de versão **mobile** (apesar de 82,4% do perfil usar celular) | <Badge variant="warning">Média</Badge> |
| **8. Design estético e minimalista** | Contraste insuficiente em inputs cinza claro (Agendamento e NF-e) e texto branco sobre amarelo em Licitações — **violação WCAG 2.1 AA (1.4.3)**; erros de grafia na UI (`protoclo`, `Desccrição`, `sobra`) | <Badge variant="danger">Alta</Badge> |
| **9. Reconhecer, diagnosticar e recuperar erros** | Ausência de telas/mensagens de validação e recuperação de erro nos formulários prototipados | <Badge variant="warning">Média</Badge> |
| **10. Ajuda e documentação** | Falta de dicas contextuais ou ajuda rápida para usuários com baixa familiaridade digital (ex.: persona Dona Lúcia) | <Badge variant="warning">Média</Badge> |

## Planejamento de reprojeto

Com base nos problemas identificados nas avaliações dos protótipos de alta fidelidade, ficam planejadas as seguintes ações de reprojeto para a próxima iteração do protótipo no Figma:

| Funcionalidade | Problema Identificado | Ação de Reprojeto Planejada |
|---|---|---|
| Fazer um pedido no e-SIC | Tempo médio mais elevado (85,3s) e botão "Cadastrar Pedido" ainda ambíguo | Simplificar etapas do formulário, restaurar menu superior e renomear CTA para "Enviar Pedido" |
| Agendamento de Consulta Médica | Seleção de UBS no mapa pouco intuitiva; mapa exibindo região incorreta (Gama-DF) e ausência de rótulos `<label>` | Substituir pelo mapa de Nova Iorque (MA), tornar pinos/lista de UBS claramente selecionáveis e adicionar `<label>` com alto contraste |
| Busca por Licitação Fracassada | Filtros não interativos no protótipo e textos placeholder (`Lorem ipsum`) | Tornar filtros clicáveis/selecionáveis, substituir placeholders por dados realistas e ajustar contraste do botão "Detalhes" |
| Envio de Nota Fiscal de Serviço | Baixo contraste nos campos do formulário (dificuldade de leitura reportada por participante) | Aumentar contraste de textos, bordas e labels conforme WCAG 2.1 AA (≥ 4,5:1) e adicionar overlay ao modal de confirmação |

## Referências Bibliográficas

> 1. BARBOSA, Simone Diniz Junqueira et al. Interação humano-computador e experiência do usuário. 1. ed. Rio de Janeiro: Simone Diniz Junqueira Barbosa, 2021. Capítulo 12: Métodos de Avaliação de IHC. Páginas 301-304. Autopublicação. ISBN: 978-65-00-19677-1.

> 2. ROSA, José Guilherme Santa. Avaliação e Projeto no Design de Interfaces. 1. ed. Rio de Janeiro: Elsevier, 2010. Capítulo 8: Teste de Usabilidade.

> 3. BARBOSA, Simone Diniz Junqueira et al. Interação humano-computador e experiência do usuário. 1. ed. Rio de Janeiro: Simone Diniz Junqueira Barbosa, 2021. Capítulo 12: Métodos de Avaliação de IHC, página 282. ISBN: 978-65-00-19677-1.

> 4. KRUG, Steve. **Não me faça pensar (atualizado): uma abordagem de bom senso à usabilidade na web e em dispositivos móveis**. 3. ed. Rio de Janeiro: Alta Books, 2014.

> 5. NIELSEN, Jakob. **10 Usability Heuristics for User Interface Design**. Nielsen Norman Group, 1994 (atualizado em 2024). Disponível em: https://www.nngroup.com/articles/ten-usability-heuristics/. Acesso em: 25 jan. 2025.

## Histórico de Versão

| Versão |    Data    | Autor(es)                                        | Descrição                                        | Data de Revisão | Revisor(es)                                           |
| :----: | :--------: | ------------------------------------------------ | ------------------------------------------------ | :-------------: | ----------------------------------------------------- |
|  1.0   | 24/01/2025 | [Weverton Rodrigues](https://github.com/vevetin) | Criação do documento                             |   25/01/2025    | [Paulo Henrique](https://github.com/paulomh)          |
|  1.1   | 26/01/2025 | [Paulo Henrique](https://github.com/paulomh)     | Adicionando Resultado - Fazer um pedido no e-SIC |   26/01/2025    | [Necivaldo Amaral](https://github.com/junioramaral22) |
|  1.2   | 26/01/2025 | [Rodrigo Wendrel](https://github.com/rodwendrel) | Adicionando - Licitação Fracassada               |  26/01/2025     |  [Weverton Rodrigues](https://github.com/vevetin) |
|  1.3   | 07/02/2025 | [Necivaldo Amaral](https://github.com/junioramaral22) | Adicionando - Envio de nota fiscal              |  07/02/2025     |  [Rodrigo Wendrel](https://github.com/rodwendrel) |

