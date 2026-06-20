# Arquitetura da Solução

<span style="color:red">Pré-requisitos: <a href="3-Projeto de Interface.md"> Projeto de Interface</a></span>

Definição de como o software é estruturado em termos dos componentes que fazem parte da solução e do ambiente de hospedagem da aplicação.

![Arquitetura da Solução](img/02-mob-arch.png)

## Diagrama de Classes

<img width="1639" height="612" alt="image" src="https://github.com/user-attachments/assets/b88aa4f5-5501-4902-96e6-89f3c6ddc5db" />


O diagrama de classes ilustra graficamente como será a estrutura do software, e como cada uma das classes da sua estrutura estarão interligadas. Essas classes servem de modelo para materializar os objetos que executarão na memória.

As referências abaixo irão auxiliá-lo na geração do artefato “Diagrama de Classes”.

> - [Diagramas de Classes - Documentação da IBM](https://www.ibm.com/docs/pt-br/rational-soft-arch/9.6.1?topic=diagrams-class)
> - [O que é um diagrama de classe UML? | Lucidchart](https://www.lucidchart.com/pages/pt/o-que-e-diagrama-de-classe-uml)

## Modelo ER

O Modelo ER representa através de um diagrama como as entidades (coisas, objetos) se relacionam entre si na aplicação interativa.

<img width="695" height="643" alt="modelo_er_logico" src="https://github.com/user-attachments/assets/7c92eccb-5b7b-4bfe-8a9d-3aaa81c4acaa" />

## Esquema Relacional

O Esquema Relacional corresponde à representação dos dados em tabelas com as restrições de integridade e chave primária.

<img width="1495" height="1200" alt="ShopSmart(1)" src="https://github.com/user-attachments/assets/fff478be-ae97-4f6b-8a54-da39448e33d8" />

## Modelo Físico

O script de banco de dados foi desenvolvido especificamente para o engine **SQLite**. O arquivo `banco.sql`, contendo os comandos DDL (Data Definition Language), encontra-se na pasta `src/bd`.

> **Nota**: Este script utiliza tipos de dados e cláusulas exclusivas do SQLite (como `AUTOINCREMENT` e `DATETIME DEFAULT CURRENT_TIMESTAMP`). Não é garantido o funcionamento correto em outros SGBDs sem adaptações prévias.

```sqlite
-- Script de Criação das Tabelas (SQLite)

CREATE TABLE IF NOT EXISTS usuarios (
   id INTEGER PRIMARY KEY AUTOINCREMENT,
   nome TEXT NOT NULL,
   email TEXT NOT NULL UNIQUE,
   senha TEXT NOT NULL,
   ativo INTEGER DEFAULT 1, -- 1 para ativo, 0 para inativo
   criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
   atualizado_em DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS categorias (
   id INTEGER PRIMARY KEY AUTOINCREMENT,
   nome TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS estabelecimentos (
   id INTEGER PRIMARY KEY AUTOINCREMENT,
   nome TEXT NOT NULL,
   tipo TEXT NOT NULL DEFAULT 'Supermercado',
   imagem_url TEXT,
   cep TEXT,
   logradouro TEXT,
   numero TEXT,
   bairro TEXT,
   cidade TEXT,
   latitude REAL,
   longitude REAL,
   horario_funcionamento TEXT,
   criado_por INTEGER,
   criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
   atualizado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
   FOREIGN KEY (criado_por) REFERENCES usuarios(id)
);

CREATE TABLE IF NOT EXISTS produtos (
   id INTEGER PRIMARY KEY AUTOINCREMENT,
   nome TEXT NOT NULL,
   marca TEXT,
   imagem_url TEXT,
   categoria_id INTEGER NOT NULL,
   criado_por INTEGER,
   criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
   atualizado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
   FOREIGN KEY (categoria_id) REFERENCES categorias(id),
   FOREIGN KEY (criado_por) REFERENCES usuarios(id)
);

CREATE TABLE IF NOT EXISTS precos (
   id INTEGER PRIMARY KEY AUTOINCREMENT,
   produto_id INTEGER NOT NULL,
   estabelecimento_id INTEGER NOT NULL,
   valor REAL NOT NULL,
   registrado_por INTEGER,
   data_registro DATETIME DEFAULT CURRENT_TIMESTAMP,
   FOREIGN KEY (produto_id) REFERENCES produtos(id),
   FOREIGN KEY (estabelecimento_id) REFERENCES estabelecimentos(id),
   FOREIGN KEY (registrado_por) REFERENCES usuarios(id)
);

CREATE TABLE IF NOT EXISTS listas (
   id INTEGER PRIMARY KEY AUTOINCREMENT,
   usuario_id INTEGER NOT NULL,
   nome TEXT NOT NULL,
   criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
   atualizado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
   FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
);

CREATE TABLE IF NOT EXISTS itens_lista (
   id INTEGER PRIMARY KEY AUTOINCREMENT,
   lista_id INTEGER NOT NULL,
   produto_id INTEGER NOT NULL,
   quantidade REAL NOT NULL DEFAULT 1,
   FOREIGN KEY (lista_id) REFERENCES listas(id),
   FOREIGN KEY (produto_id) REFERENCES produtos(id)
);
```

## Tecnologias Utilizadas

Para o desenvolvimento da solução proposta, serão utilizadas diversas tecnologias que auxiliam tanto na organização do projeto quanto na implementação e entrega do produto final.

### Comunicação e Gestão

- **WhatsApp**: Utilizado para comunicação rápida entre os membros da equipe.
- **Microsoft Teams**: Utilizado para reuniões, alinhamentos e comunicação mais estruturada.
- **GitHub Projects (Kanban)**: Utilizado para organização das tarefas, acompanhamento do progresso e gerenciamento do fluxo de desenvolvimento.

### Versionamento de Código

- **GitHub**: Utilizado para versionamento de código, controle de alterações e colaboração entre os desenvolvedores.

### Desenvolvimento

- **Visual Studio Code (VS Code)**: IDE principal para desenvolvimento da aplicação.
- **React Native**: Framework utilizado para o desenvolvimento da aplicação mobile, permitindo criar interfaces modernas e performáticas.
- **Expo Go**: Utilizado para execução, testes e distribuição das builds da aplicação durante o desenvolvimento.

### Design e Modelagem

- **Figma**: Ferramenta utilizada para criação de protótipos de interface (UI) e definição da experiência do usuário (UX).
- **Draw.io**: Ferramenta utilizada para criação do diagrama de fluxo.
- **dbdiagram.io**: Utilizado para modelagem do esquema relacional e do modelo físico do banco de dados.
- **PlantUML**: Utilizado para criação do diagrama de classes do sistema.

### Arquitetura e Fluxo da Solução

A seguir está representado o fluxo de interação do usuário com o sistema, bem como a relação entre as tecnologias utilizadas:

```mermaid
flowchart TD
    A[Usuario] --> B[Aplicacao Mobile React Native]
    B --> C[Expo Go]
    B --> D[Prototipo UI UX no Figma]
    B --> E[Repositorio no GitHub]

    E --> F[Versionamento de Codigo]
    F --> G[Equipe de Desenvolvimento]

    G --> H[Comunicacao via WhatsApp e Teams]
    G --> I[Gestao de Tarefas no GitHub Projects]
```

## Hospedagem

A hospedagem e distribuição da aplicação serão realizadas utilizando o **Expo**, uma plataforma que facilita o desenvolvimento, build e publicação de aplicações mobile.

### Estratégia de Hospedagem

- **Expo (Expo Go e EAS)**: Será utilizado para gerenciar as builds da aplicação, permitindo testar facilmente em dispositivos físicos durante o desenvolvimento e gerar versões para distribuição.
- A aplicação poderá ser executada diretamente pelo **Expo Go**, sem necessidade de instalação via loja, facilitando testes rápidos e validações.
- Para publicação oficial, o Expo permite gerar arquivos **AAB/IPA**, que podem ser distribuídos ou publicados nas lojas (Google Play e App Store).

### Acesso à Aplicação

A aplicação pode ser acessada através do seguinte link:

- https://shopsmart.expo.app

### Processo de Deploy

1. O código é versionado e mantido no **GitHub**.
2. A cada nova funcionalidade ou correção, a equipe realiza commits e atualizações no repositório.
3. Utilizando o **Expo (EAS Build)**, são geradas novas versões da aplicação.
4. Essas versões podem ser:
   - Testadas diretamente no **Expo Go**;
   - Compartilhadas via link para testes;
   - Publicadas nas lojas de aplicativos.

### Vantagens da Abordagem

- Rapidez no ciclo de desenvolvimento e testes;
- Facilidade na distribuição de builds;
- Menor complexidade na configuração de ambiente;
- Integração direta com o ecossistema React Native.

## Qualidade de Software

Para garantir a qualidade do sistema, foram selecionadas características da norma ISO/IEC 25010, considerando o contexto de um aplicativo mobile colaborativo de comparação de preços.

## 1. Usabilidade

Subcaracterísticas:Facilidade de uso, Acessibilidade e Aprendizado

Justificativa: O sistema será utilizado por diferentes perfis (jovens, adultos e idosos), exigindo uma interface intuitiva e acessível.

Métricas: Tempo médio para criar uma lista ≤ 2 minutos
Taxa de erro do usuário ≤ 5%
Avaliação de satisfação ≥ 4/5

## 2. Eficiência de Desempenho

Subcaracterísticas: Tempo de resposta e Utilização de recursos

Justificativa: O usuário precisa obter rapidamente os preços para tomar decisões durante compras.

Métricas: Tempo de resposta ≤ 3 segundos
Busca de produtos ≤ 2 segundos
Baixo consumo de memória

## 3. Confiabilidade

Subcaracterísticas: Disponibilidade, Tolerância a falhas e Recuperabilidade

Justificativa: O sistema depende de dados colaborativos, sendo essencial garantir funcionamento estável e consistente.

Métricas:Disponibilidade ≥ 95%
Taxa de falhas ≤ 2%
Percentual de preços atualizados ≥ 80%

## 4. Segurança

Subcaracterísticas: Confidencialidade, Integridade e Autenticação

Justificativa: O sistema utiliza dados de usuários e localização, exigindo proteção conforme a LGPD.

Métricas: Criptografia de dados sensíveis (sim/não)
Autenticação segura implementada
Incidentes de segurança = 0

## 5. Compatibilidade

Subcaracterísticas: Interoperabilidade e Coexistência

Justificativa: O sistema integra com aplicativos externos como navegação (GPS).

Métricas: Integração com apps externos ≥ 95% sucesso
Compatibilidade Android/iOS = 100%

## 6. Manutenibilidade

Subcaracterísticas: Modularidade, Testabilidade e Modificabilidade

Justificativa: O sistema poderá evoluir com novas funcionalidades no futuro.

Métricas: Tempo médio de correção de bugs
Número de erros por versão
Facilidade de testes após alterações
