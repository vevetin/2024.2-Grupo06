---
sidebar_position: 8
---

# Metodologia

## Introdução

Este documento descreve a metodologia adotada pela equipe para conduzir a avaliação e o reprojeto de Interação Humano-Computador (IHC) do site da Prefeitura Municipal de Nova Iorque (MA). O processo combina o ciclo de vida da **Engenharia de Usabilidade de Mayhew** (conforme Barbosa et al., 2021) com práticas ágeis leves de organização, revisão por pares e versionamento documental, adaptadas à cadência das entregas da disciplina e à disponibilidade dos integrantes.

## Processo de Trabalho e Organização das Entregas

Por tratar-se de um projeto de **pesquisa, concepção, prototipação e avaliação de IHC** (e não de desenvolvimento de código de produção), o fluxo de trabalho foi estruturado em **9 etapas iterativas** (Etapas 01 a 08 e Entrega Final), alinhadas às fases de Mayhew e inspiradas em cerimônias enxutas do Scrum:

- **Planejamento por etapa:** ao início de cada etapa, a equipe realiza uma reunião de alinhamento (ou coordenação assíncrona) para dividir a autoria e a revisão de cada artefato conforme o [Cronograma](./cronograma.md) e o [Heatmap](./heatmap.md).
- **Ciclos iterativos de design e avaliação:** cada nível da fase de Design, Avaliação e Desenvolvimento (Nível 1: Análise de Tarefas e Storyboards; Nível 2: Protótipos de Papel; Nível 3: Protótipos de Alta Fidelidade) envolve planejamento da avaliação baseado no **framework DECIDE**, teste piloto, coleta empírica com usuários e inspeção heurística, alimentando o nível seguinte.
- **Revisão por pares e verificação por checklist:** todo artefato produzido passa por revisão de outro integrante da equipe (registrada no Histórico de Versão) e por verificações sistemáticas por lista de verificação (inspeção interna, inspeção pelo monitor e verificação cruzada com o Grupo 07).
- **Apresentação e retrospectiva:** ao final de cada etapa, os artefatos são apresentados em vídeo gravado e os ajustes identificados são registrados para as entregas subsequentes.

## Comunicação

Para manter o alinhamento contínuo e lidar com eventuais imprevistos de agenda, a equipe combina comunicação síncrona e assíncrona por meio de **Microsoft Teams** (reuniões de planejamento, entrevistas remotas e gravações), **WhatsApp** (alinhamentos rápidos do dia a dia) e **GitHub** (versionamento da documentação, revisão via Pull Requests e publicação contínua via GitHub Pages).

## Políticas de Versionamento

### Política de commits

Para manter um histórico claro e rastreável na documentação, adotamos o padrão *Conventional Commits* (1.0.0), seguindo a estrutura:

`git commit -m "tipo: descrição concisa da alteração"`

Exemplos:
- `docs: criação do documento de metodologia` (para [metodologia.md](./metodologia.md))
- `fix: correção de links quebrados na verificação`
- `chore: atualização das dependências do Docusaurus`

### Política de branches

As alterações de cada entrega são organizadas em branches específicas vinculadas à etapa ou ao artefato em construção. Após a produção e a revisão pelos pares, as mudanças são integradas à branch `main`, acionando automaticamente o fluxo de publicação no GitHub Pages.

## Conclusão

A combinação do ciclo de vida de Mayhew com planejamento iterativo por entregas, revisão por pares e políticas claras de versionamento garante rastreabilidade, organização e foco contínuo na qualidade de uso dos artefatos de IHC produzidos pela equipe.

## Referências Bibliográficas

> \- BARBOSA, Simone Diniz Junqueira et al. **Interação Humano-Computador e Experiência do Usuário**. 1. ed. Rio de Janeiro: Autopublicação, 2021. ISBN 978-65-00-19677-1.

> \- CONVENTIONAL COMMITS. **Conventional Commits 1.0.0**. 2019. Disponível em: https://www.conventionalcommits.org/en/v1.0.0/. Acesso em: 06 nov. 2024.

> \- UNIVERSIDADE DE BRASÍLIA (UnB), Campus UnB Gama. **Documentação do projeto de Interação Humano-Computador: Banco Central (2023.1)**. Gama, 2023. Disponível em: https://interacao-humano-computador.github.io/2023.1-BancoCentral/#/. Acesso em: 06 nov. 2024.

## Histórico de Versão
---
| Versão | Data | Autor(es) | Descrição | Data de Revisão | Revisor(es) |
|:---:|:---:|---|---|:---:|---|
| 1.0 | 08/11/2024 | [Pedro Luiz](https://github.com/pedroluizfo) | Criação do documento | 09/11/2024 | [Weverton Rodrigues](https://github.com/vevetin) |
| 1.1 | 23/12/2026 | [Weverton Rodrigues](https://github.com/vevetin) | Adequação metodológica ao processo real de IHC (remoção de XP/TDD e alinhamento às 9 etapas de Mayhew) | 23/12/2026 | [Weverton Rodrigues](https://github.com/vevetin) |
