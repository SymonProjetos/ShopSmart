
# Metodologia

Antes do início do desenvolvimento, o grupo elaborou a <a href="02-Especifica%C3%A7%C3%A3o%20do%20Projeto.md"> Documentação de Especificação</a></span> que serviu como base para definir os requisitos funcionais e não funcionais, as regras de negócio e os fluxos principais da aplicação. Esse documento norteou todo o planejamento da equipe, garantindo alinhamento desde o início do projeto.

## Controle de Versão

A ferramenta de controle de versão adotada no projeto foi o **Git**, sendo que o **GitHub** foi utilizado para hospedagem do repositório.

### Estrutura de Branches

O projeto adota uma estrutura simples de branches:

- **main**: contém sempre a versão estável do software.  

Para cada alteração, é criada uma nova branch **filha da `main`**, seguindo o padrão de nomenclatura baseado no **Conventional Commits**. Exemplos:

- `feat/login-page`  
- `fix/cart-bug`  
- `docs/readme-update`  

Essas branches temporárias passam pelo seguinte fluxo:  
1. Desenvolvimento e commits seguindo o padrão **Conventional Commits**.  
2. Criação de Pull Request (PR) direcionado à `main`.  
3. Testes manuais são executados.  
4. Revisão e aprovação por pelo menos um revisor.  
5. Realização do **merge** na `main` somente após aprovação e validação.  

### Padrão de Commits

O padrão adotado é o **[Conventional Commits](https://www.conventionalcommits.org/)**, garantindo clareza e rastreabilidade no histórico do repositório. Exemplos:  

- `feat: adiciona página de cadastro de usuário`  
- `fix: corrige bug no cálculo do carrinho`  
- `docs: atualiza README com instruções de instalação`  

### Gerência de Merges

- **Merges diretos na `main` não são permitidos** sem aprovação prévia.  
- As integrações são realizadas por **Pull Requests**, garantindo que haja:  
  - Revisão de código;  
  - Testes executados com sucesso;  
  - Aprovação antes da fusão.  

### Gerência de Commits

- Commits devem ser pequenos, claros e relacionados a uma única mudança.  
- O histórico deve ser limpo e organizado, evitando commits genéricos como `update` ou `fixes`.  
- Sempre seguir o padrão **Conventional Commits**.  

### Gerência de Issues

As **issues** no GitHub são utilizadas para rastrear melhorias, correções e novas funcionalidades.  
A convenção de etiquetas adotada é a seguinte:  

- **documentation**: melhorias ou acréscimos à documentação.  
- **bug**: uma funcionalidade encontra-se com problemas.  
- **enhancement**: uma funcionalidade precisa ser melhorada.  
- **feature**: uma nova funcionalidade precisa ser introduzida.  

Cada issue deve ser vinculada a um commit ou Pull Request relacionado, permitindo rastreabilidade completa da alteração.

---

### Referências Úteis

- [Tutorial GitHub](https://docs.github.com/pt/get-started)  
- [Git e GitHub](https://git-scm.com/book/pt-br/v2)  
- [Comparando fluxos de trabalho](https://www.atlassian.com/git/tutorials/comparing-workflows)  
- [Understanding the GitHub flow](https://guides.github.com/introduction/flow/)  
- [The Gitflow workflow - in less than 5 mins](https://www.youtube.com/watch?v=1SXpE08hvGs)  

## Gerenciamento de Projeto

### Divisão de Papéis

A equipe utiliza o Scrum como base para definição do processo de desenvolvimento. Desta forma, a equipe está organizada da seguinte maneira:
- Scrum Master: Symon Lima 
- Product Owner: Arthur Gomes Chagas.
- Equipe de Desenvolvimento: Ana Beatriz Rodrigues de Araújo, Arthur Gomes Chagas, Érico Augusto Silva Souza, Guilherme Henrique Parreira de Oliveira, Gustavo Gomes Pereira Herreira, Symon Lima e Luísa Helena Reis Guimarães.
- Equipe de Design: Ana Beatriz Rodrigues de Araújo, Luísa Helena Reis Guimarães e Guilherme Henrique Parreira de Oliveira.
  
### Processo

Para organização e distribuição das tarefas do projeto, a equipe está utilizando o GitHub, estruturado com as seguintes listas:

- Backlog: Lista de todas as tarefas identificadas para o projeto. Representa o Product Backlog e centraliza atividades que ainda não foram priorizadas para execução.
- To Do: Corresponde ao Sprint Backlog. Contém as tarefas planejadas para o Sprint atual, mas que ainda não foram iniciadas.
- Doing: Reúne as tarefas em andamento, já iniciadas pela equipe.
- In Review: Contém as tarefas concluídas pelo time de desenvolvimento que ainda precisam passar por avaliação, testes ou revisão antes de serem finalizadas.
- Done: Lista de tarefas totalmente concluídas, testadas e aprovadas. Representa entregas prontas, sem necessidade de edições adicionais.


O quadro kanban do grupo no GitHub está disponível no link [GitHub Project](https://github.com/orgs/ICEI-PUC-Minas-PMV-ADS/projects/2605/views/1) e é apresentado, no estado atual, na figura abaixo:

<img width="1347" height="490" alt="image" src="https://github.com/user-attachments/assets/e7ba5154-40db-42ee-9652-0bd8a9a124a6" />


### Ferramentas

As ferramentas adotadas foram escolhidas considerando praticidade, integração e acessibilidade:

**Editor de código**: Visual Studio, escolhido pela ampla gama de recursos, suporte a múltiplas linguagens e integração fluida com Git/GitHub, o que facilita tanto o desenvolvimento quanto o gerenciamento de versões.

**Ferramenta de versionamento**: Git + GitHub, para colaboração e controle de versões.

**Comunicação**: Grupo no WhatsApp para mensagens rápidas e Microsoft Teams para alinhamentos e discussões mais detalhadas.

**Ferramentas de wireframing e diagramas**: Figma e Miro, por oferecerem recursos colaborativos que permitem desenhar interfaces e diagramas em tempo real.

Essa combinação possibilitou um fluxo de trabalho ágil, colaborativo e transparente, com todos os membros acompanhando o progresso do projeto em tempo real.
