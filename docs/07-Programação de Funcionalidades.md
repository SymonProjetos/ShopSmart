# Programação de Funcionalidades

<span style="color:red">Pré-requisitos: <a href="2-Especificação do Projeto.md">Especificação do Projeto</a></span>, <a href="3-Projeto de Interface.md">Projeto de Interface</a>, <a href="4-Metodologia.md">Metodologia</a>, <a href="5-Arquitetura da Solução.md">Arquitetura da Solução</a>

## Implementações desenvolvidas

| ID (RF-Principal) | Descrição do Requisito                                                                                                                     | Artefatos produzidos                                                                                                                                                                                                                                                                                                                                                                                    | Aluno(a) responsável | ID's (RF-Secundários                   |
| :---------------- | :----------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | :------------------- | :------------------------------------- |
| RF-001            | O sistema deve permitir o cadastro de novos usuários. | Tela de cadastro integrada em [src/screens/Register](../src/screens/Register). Lida com a validação completa do formulário, consumindo o backend (json-server) via Axios através do `authService.js` na rota `POST /register`, garantindo persistência no `db.json` e auto-login. | Gustavo Herreira | RF-002 |
| RF-002            | O sistema deve permitir login com autenticação segura.  | Tela de login integrada em [src/screens/Login](../src/screens/Login), com autenticação por e-mail e senha, indicador de carregamento, mensagens de erro, validação via `authService` com comparação de senha criptografada, contexto compartilhado de autenticação (`AuthContext`) com método reutilizável para login externo e navegação para a tela de recuperação de senha. | Arthur Chagas | RF-003 |
| RF-004            | O sistema deve permitir que o usuário registre um valor, vinculado ao produto e estabelecimento. | Implementado na tela de cadastro de produtos [`src/screens/ProductEstablishmentCreation`](../src/screens/ProductEstablishmentCreation), permitindo o vínculo de preço por produto e estabelecimento. | Ana Beatriz | RF-012 |
| RF-003            | O sistema deve permitir que o usuário recupere sua senha de acesso. | Tela de recuperação de senha integrada em [src/screens/ForgotPassword](../src/screens/ForgotPassword) consumindo as rotas backend `POST /forgot-password` e `POST /reset-password` expostas pelo [start-server.js](../src/start-server.js) (json-server) através do [`passwordRecoveryService`](../src/services/auth/passwordRecoveryService.js). O backend gera um código numérico de 6 dígitos com expiração de 10 minutos, persiste o código no `db.json`, valida o código informado pelo usuário e atualiza a senha com hash bcrypt. O envio do código por e-mail continua sendo realizado via EmailJS quando as variáveis de ambiente estão configuradas. | Arthur Chagas |
| RF-005            | O sistema deve disponibilizar busca textual por produtos ou estabelecimentos. | Tela de pesquisa integrada em [src/screens/Search](../src/screens/Search), com busca em tempo real filtrando produtos e estabelecimentos, filtros por tipo (Produtos / Estabelecimentos) e por categoria (Bebidas, Mercearia, Limpeza), ordenação alfabética A→Z e Z→A com estado visual ativo nos botões, seção "Visto pela última vez" com navegação direta ao produto, pesquisas recentes com remoção individual e redirecionamento inteligente ao toque. | Érico Augusto | RF-016 |
| RF-006 | O sistema deve gerar um ranking comparativo de preços para um produto específico, ordenado de forma crescente (do menor para o maior). | Tela de produto e indicadores em [src/screens/ProductDetails](../src/screens/ProductDetails), [`src/services/ProductDetails`](../src/services/ProductDetails), [src/screens/ProductIndicators](../src/screens/ProductIndicators) e [`src/services/ProductIndicators`](../src/services/ProductIndicators) . | Symon | RF-009, RF-013, RF-017, RF-020 |
| RF-007            | O sistema deve permitir que o usuário gerencie lista de "Favoritos", com opções de inclusão, exclusão e edição. | Tela de gerenciamento em [src/screens/ListManagement](../src/screens/ListManagement). A interface apresenta o nome da lista, valor total e botões de ação (criação, exclusão e edição). | Luisa Guimarães |
| RF-008            | O sistema deve calcular o valor total da lista de favoritos para cada supermercado cadastrado, exibindo o somatório simultâneo em diferentes supermercados e permitindo a comparação do "total". | Telas de gerenciamento [src/screens/ListManagement](../src/screens/ListManagement) e detalhes [`src/screens/ListDetails`](../src/screens/ListDetails), exibem o somatório total das listas. | Luisa Guimarães | RF-007
| RF-012            | O sistema deve permitir o cadastro de novos produtos (com foto e categoria) | Tela de cadastro de estabelecimento integrada em [src/screens/ProductEstablishmentCreation](https://github.com/ICEI-PUC-Minas-PMV-ADS/pmv-ads-2026-1-e3-proj-mov-t1-shopsmart/tree/main/src/screens/ProductEstablishmentCreation) | Ana Beatriz   |
| RF-012            | O sistema deve permitir o cadastro de um novo estabelecimento, incluindo informações como nome, tipo, horário de funcionamento e endereço. | Tela de cadastro de estabelecimento integrada em [src/screens/ProductEstablishmentCreation](../src/screens/ProductEstablishmentCreation), consumindo a API (`POST /estabelecimentos`) via Axios para persistir fisicamente os dados no `db.json`. | Gustavo Herreira |
| RF-013 | O sistema deve gerar gráficos de histórico de preços, permitindo que o usuário visualize a inflação ou deflação de um produto ao longo do tempo. | Tela de indicadores de produto em [src/screens/ProductIndicators](../src/screens/ProductIndicators) e [`src/services/ProductIndicators`](../src/services/ProductIndicators), com implementação de gráficos de tendência e histórico. | Symon | RF-006, RF-017 |
| RF-014            | O sistema deve permitir que o usuário edite os seus dados de cadastro. | Protótipo estático da tela de perfil desenvolvido em Expo, representando a visualização e edição dos dados cadastrais do usuário de forma organizada e intuitiva em [src/screens/Profile](https://github.com/ICEI-PUC-Minas-PMV-ADS/pmv-ads-2026-1-e3-proj-mov-t1-shopsmart/tree/feat/my-profile/src/screens/Profile)  | Ana Beatriz  |
| RF-015            | O sistema deve permitir a exclusão definitiva da conta do usuário e de seus dados sensíveis, conforme a LGPD. | Implementação da funcionalidade de exclusão de conta integrada à tela Meu Perfil em React Native, permitindo o gerenciamento e remoção dos dados do usuário em [src/screens/EditProfile](https://github.com/ICEI-PUC-Minas-PMV-ADS/pmv-ads-2026-1-e3-proj-mov-t1-shopsmart/tree/feat/my-profile/src/screens/EditProfile) | Ana Beatriz  |
| RF-016            | O sistema deve oferecer filtros avançados como por categorias de produtos (ex: limpeza, açougue) e tipos de estabelecimento (ex: atacado, varejo). | Tela de pesquisa integrada em [src/screens/Search](../src/screens/Search), com modal de filtros contendo chips de seleção por tipo (Todos / Produtos / Estabelecimentos) e por categoria (Bebidas / Mercearia / Limpeza), aplicados simultaneamente às seções de resultados, itens recentes e pesquisas anteriores. | Érico Augusto | RF-005 |
| RF-017           | O sistema deve exibir a ficha técnica do produto, contendo imagem, marca e os preços nos estabelecimentos. | Tela de produto em [src/screens/ProductDetails](../src/screens/ProductDetails) e [`src/services/ProductDetails`](../src/services/ProductDetails), com integração visual de marca, preço e agrupamento por estabelecimento. | Symon | RF-006, RF-007, RF-009, RF-020 |
| RF-018            | O sistema deve exibir o perfil do supermercado com endereço completo, horário de funcionamento (se disponível) e distância em km. | Tela de detalhamento do estabelecimento integrada em [src/screens/EstablishmentDetails](../src/screens/EstablishmentDetails), consumindo o backend (json-server) através do [`EstablishmentDetailsService`](../src/services/EstablishmentDetails/EstablishmentDetailsService.js) na rota `GET /660/estabelecimentos/:id`. O serviço integra o [`LocationService`](../src/services/Location/LocationService.js) para calcular a distância real em km (ou em metros quando menor que 1 km) via fórmula de Haversine a partir do GPS do usuário, deriva o status `Aberto Agora` / `Fechado Agora` interpretando o `horario_funcionamento` do estabelecimento e monta o endereço completo a partir dos campos persistidos no `db.json`. | Arthur Chagas | RF-019 |
| RF-019            | O sistema deve permitir o redirecionamento para aplicativos de navegação externos (Google Maps, Waze). | Tela de detalhamento do estabelecimento integrada em [src/screens/EstablishmentDetails](../src/screens/EstablishmentDetails), com ação `Ver a rota no mapa` que abre um seletor cross-platform (Modal) com as opções Google Maps, Waze e, no iOS, Apple Maps. A abertura usa `expo-linking` no nativo e `window.open` na web, e o botão de compartilhamento do estabelecimento utiliza `Share` no nativo e `navigator.share` / cópia para área de transferência como fallback na web, incluindo nome, endereço e link do mapa para reforçar o RF-020. | Arthur Chagas | RF-020 |
| RF-021            | O sistema deve disponibilizar um modo de desenvolvedor (Dev Mode) com uma tela oculta para visualização e validação dos dados em memória.  | Tela secundária (DevTools) de mock localizada em [src/screens/DevTools/DevMockItemsScreen.js](../src/screens/DevTools/DevMockItemsScreen.js) ativada apenas através de variável de ambiente.| Equipe Técnica |

## Referências das entregas 
<details> 
   <summary><b> Ana Beatriz - Tela Cadastro de Produto, Perfil e Edição de Perfil </b></summary>

#### Pastas da Implementação
  - [`src/screens/ProductEstablishmentCreation`](../src/screens/ProductEstablishmentCreation)
  - [`src/screens/Profile`](../src/screens/Profile)
  - [`src/screens/EditProfile`](../src/screens/EditProfile)

#### Descrição 
A entrega da Ana Beatriz contempla a tela Meu Perfil integrada ao aplicativo, permitindo a visualização e edição dos dados cadastrais do usuário, incluindo atualização de informações pessoais e gerenciamento da conta, cobrindo o RF-014. Contempla ainda a funcionalidade de exclusão de conta integrada à tela de perfil, permitindo a remoção dos dados do usuário conforme as diretrizes da LGPD, cobrindo o RF-015. Também inclui a tela de Cadastro de Produto, permitindo o registro de novos produtos com imagem, categoria e informações adicionais, cobrindo o RF-012.

#### Demonstração

<table align="left">
    <tr>
      <th align="left">Perfil do Usuário</th>
      <th align="left">Edição de Perfil</th>
    </tr>
    <tr>
      <td valign="top"><img src="https://github.com/user-attachments/assets/2a0fd836-fe8a-4538-ba6c-acf9e077b345" width="280px"></td>
      <td valign="top"><img src="https://github.com/user-attachments/assets/87427bf4-c6ae-4fe2-96da-5d413e4af82a" width="280px"></td>
    </tr>
</table>

<br clear="all">

<table align="left">
    <tr>
      <th colspan="2" align="left">Cadastro de Produtos (Fluxo)</th>
    </tr>
    <tr>
      <td><img src="https://github.com/user-attachments/assets/f227557a-c925-445a-b6d1-9231d1a3d58f" width="280px"></td>
      <td><img src="https://github.com/user-attachments/assets/4be4722a-ee94-4008-8d72-8dc23d72b635" width="280px"></td>
    </tr>
</table>

<br clear="all">
</details>

<details> 
   <summary><b> Arthur - Tela de Autenticação e Detalhes de Estabelecimento </b></summary>

#### Pastas da Implementação
  - [`src/screens/EstablishmentDetails`](../src/screens/EstablishmentDetails)
  - [`src/screens/Login`](../src/screens/Login)
  - [`src/screens/ForgotPassword`](../src/screens/ForgotPassword)
  - [`src/services/auth/passwordRecoveryService.js`](../src/services/auth/passwordRecoveryService.js)
  - [`src/services/EstablishmentDetails`](../src/services/EstablishmentDetails)
  - [`src/utils/serverHelpers.js`](../src/utils/serverHelpers.js)
  - [`src/start-server.js`](../src/start-server.js)

#### Descrição
- A entrega do Arthur contempla a tela integrada de especificação do estabelecimento, usada para exibir nome, status de funcionamento (`Aberto Agora` / `Fechado Agora` derivado do horário cadastrado), endereço completo, horário, distância real em km/m e identidade visual do supermercado, cobrindo o RF-018 e o fluxo relacionado ao RF-019. Os dados do estabelecimento são consumidos do backend (json-server) através do `EstablishmentDetailsService`, que combina a rota `GET /660/estabelecimentos/:id` com o `LocationService` para calcular a distância real do usuário até o estabelecimento via Haversine. A ação `Ver a rota no mapa` abre um seletor cross-platform (Modal) com Google Maps, Waze e, no iOS, Apple Maps, e o botão de compartilhamento divulga o estabelecimento via `Share` nativo e `navigator.share` / clipboard na web. Contempla ainda a tela de login integrada ao aplicativo, com autenticação por e-mail e senha, estado de carregamento, exibição de credenciais de demonstração, feedback visual para tentativas inválidas e fluxo compartilhado de autenticação via `AuthContext`, permitindo reaproveitar os métodos `login`, `logout` e `loginWithCredentials` em outras telas. Também inclui a tela de recuperação de senha, agora 100% integrada ao backend via rotas dedicadas `POST /forgot-password` e `POST /reset-password` expostas no `start-server.js`, com geração de código numérico de 6 dígitos, expiração de 10 minutos, persistência no `db.json`, validação do código informado pelo usuário, atualização da senha com hash bcrypt e envio do código por e-mail via EmailJS quando configurado.

#### Demonstração

<table align="left">
    <tr>
      <th colspan="2">Login e Recuperação de Senha</th>
    </tr>
    <tr>
      <td align="center"><img src="https://github.com/user-attachments/assets/f059000e-5ce5-413a-ab9c-62a8fca62024" width="250px"><br>Login</td>
      <td align="center"><img src="https://github.com/user-attachments/assets/e3a3e1ac-fc36-4457-8c57-980fe0eb40e2" width="280px"><br>Recuperação (Etapa 1)</td>
    </tr>
    <tr>
      <td colspan="2" align="center"><img src="https://github.com/user-attachments/assets/39c7c60d-62bf-488a-960d-188955293d14" width="280px"><br>Recuperação (Etapa 2)</td>
    </tr>
</table>

<br clear="all"> 

<table align="left">
    <tr>
      <th colspan="2">Establishment Details</th>
    </tr>
    <tr>
      <td><img src="https://github.com/user-attachments/assets/bedb79cf-53d9-4ff8-b885-4dc46a77dcc7" width="280px"></td>
    </tr>
</table>

<br clear="all">
</details>

<details> 
   <summary><b> Érico - Tela de Pesquisa e Indicadores </b></summary>

#### Pastas da Implementação
  - [`src/screens/Search`](../src/screens/Search)
  - [`src/screens/Indicators`](../src/screens/Indicators)

#### Descrição 
A entrega do Érico contempla duas telas integradas ao aplicativo ShopSmart, cobrindo os requisitos **RF-005** e **RF-016**.
- **Tela de Pesquisa:** atende ao **RF-005** (busca textual por produtos ou estabelecimentos) com filtro em tempo real sobre o banco mock, e ao **RF-016** (filtros avançados por categoria e tipo de estabelecimento) por meio do modal "Filtros", que oferece chips de seleção por tipo (Todos / Produtos / Estabelecimentos) e por categoria (Bebidas / Mercearia / Limpeza). O modal "Organizar" adiciona ordenação A→Z e Z→A. Ambos os controles afetam simultaneamente as seções "Visto pela última vez", "Pesquisas recentes" e "Resultados", com navegação correta para `ProductDetails` e `EstablishmentDetails`.
- **Tela de Dashboard de Indicadores:** exibe dois KPIs calculados dinamicamente (Engajamento Colaborativo e Índice de Atualização) em gráficos de anel, um gráfico de barras agrupadas com volume semanal de cadastros de preços e estabelecimentos, e uma seção de Insights automáticos com cobertura de preços, estabelecimento mais barato e variação de preço por produto — todos derivados em tempo de execução dos dados reais do banco mock.

#### Demonstração
### Tela de Pesquisa
<table align="left">
    <tr>
      <td align="center"><img src="https://github.com/user-attachments/assets/434e004e-019a-4a27-9a66-2c954ac80afc" width="280px"><br>Pesquisa Geral</td>
      <td align="center"><img src="https://github.com/user-attachments/assets/79cc291a-5997-47ef-95ab-416711ac65cb" width="280px"><br>Organizador</td>
    </tr>
    <tr>
      <td align="center"><img src="https://github.com/user-attachments/assets/2fa097ec-0fc1-4834-90a5-6e41edc63fa5" width="280px"><br>Filtros</td>
      <td align="center"><img src="https://github.com/user-attachments/assets/d0112902-4c8b-4d3b-b265-c76f41e85f1d" width="280px"><br>Busca Ativa</td>
    </tr>
</table>

<br clear="all">

### Dashboard de Indicadores
<table align="left">
    <tr>
      <td align="center"><img src="https://github.com/user-attachments/assets/3cb98bc9-f9e6-4497-a1fd-f5627ba924d5" width="280px"><br>Indicadores de Desempenho</td>
    </tr>
</table>

<br clear="all">
</details>
<details> 
   <summary><b> Gustavo - Tela de Cadastro de Usuário, Cadastro de Produto, DevTools e Auth </b></summary>
  
#### Pastas da Implementação
  - [`src/screens/Register`](../src/screens/Register)
  - [`src/screens/EstablishmentCreation`](../src/screens/EstablishmentCreation)
  - [`src/screens/DevTools`](../src/screens/DevTools)
  - [`src/screens/auth`](../src/screens/auth)

#### Descrição  
A entrega do Gustavo contempla toda a base estrutural de cadastro de Entidades principais do aplicativo, cobrindo o registro de Usuários. O processo cria o usuário consumindo a API (json-server) via Axios no `authService`, persistindo os dados fisicamente no `db.json` com conformidade imediata ao mapa planejado em SQLite (conversão de booleanos) e efetua o auto-login imediato na plataforma após cadastro. Contempla ainda o desenvolvimento do protótipo estático da tela de cadastro de novos estabelecimentos com feedback visual minimalista, bem como a criação de uma tela secundária de apoio (DevTools), estritamente voltada para os desenvolvedores/equipe de QA, que facilita o rastreamento do banco mock sem impactar a arquitetura ou ambiente de exploração do usuário comum.

#### Demonstração
### Register
<table align="left">
  <tr>
    <td align="center"><img src="./img/Register.jpeg" width="280px"><br>Tela de Cadastro</td>
  </tr>
</table>

<br clear="all">

### Establishment Creation
<table align="left">
  <tr>
    <td><img src="./img/Establishment_Creation_1.jpeg" width="280px"></td>
    <td><img src="./img/Establishment_Creation_2.jpeg" width="280px"></td>
  </tr>
</table>

<br clear="all">

### Dev Mode
<table align="left">
  <tr>
    <td align="center"><img src="./img/Dev_Mode.png" width="280px"><br>Modo Desenvolvedor</td>
  </tr>
</table>
<br clear="all">
</details>

<details> 
   <summary><b> Luisa Guimarães - Tela de Gerenciamento de Lista, Detalhes de Lista e Home </b></summary>

#### Pastas da Implementação
  - [`src/screens/ListManagement`](../src/screens/ListManagement)
  - [`src/screens/ListDetails`](../src/screens/ListDetails)
  - [`src/screens/Home`](../src/screens/Home)
  - [`src/routes/`](../src/routes/)

#### Descrição 
A entrega da Luisa Guimarães foca em três telas e ao navbar:
- Tela Home: Atende ao RF-006 e RF-016, exibindo um grid de ofertas com filtros rápidos por categoria e acesso direto para o cadastro de novos itens (RF-012).
- Navbar (Navegação Inferior): Centraliza o acesso às funções core do app, como Busca (RF-005), Listas (RF-007) e Perfil (RF-014), garantindo a transição rápida entre os módulos.
- Tela de Gerenciamento de Listas: Atende ao RF-007, permitindo a visualização organizada de todas as listas de favoritos criadas pelo usuário para facilitar o controle e acesso.
- Tela de Detalhes da Lista: Atende aos RF-008 e RF-009, exibindo a ficha técnica dos produtos com fotos e marcas.

#### Demonstração
### Home
<table align="left">
    <tr>
      <td align="center"><img src="https://github.com/user-attachments/assets/bb3f99b2-26c5-407b-bfec-8d2b1b8d1b61" width="280px"><br>Tela Inicial (Home)</td>
    </tr>
</table>

<br clear="all">

### Gerenciamento e Detalhes de Listas
<table align="left">
    <tr>
      <th align="left">Gerenciamento</th>
      <th align="left">Detalhes da Lista</th>
    </tr>
    <tr>
      <td valign="top"><img src="https://github.com/user-attachments/assets/330a191e-6bec-40f4-8900-64425bbbce86" width="280px"></td>
      <td valign="top"><img src="https://github.com/user-attachments/assets/0646db32-0586-4031-8191-3380b54c9f03" width="280px"></td>
    </tr>
</table>
<br clear="all">
</details>

<details> 
   <summary><b> Symon - Tela de Detalhes do Produto e Indicadores de Produtos </b></summary>

#### Pastas da Implementação
  - [`src/screens/ProductDetails`](../src/screens/ProductDetails)
  - [`src/services/ProductDetails`](../src/services/ProductDetails)
  - [`src/screens/ProductIndicators`](../src/screens/ProductIndicators)
  - [`src/services/ProductIndicators`](../src/services/ProductIndicators)

#### Descrição 
A entrega do Symon compreende a arquitetura completa da jornada do produto, incluindo a Ficha Técnica (RF-017) com integração visual de marca e preço, o Ranking Comparativo de Preços (RF-06) com lógica de ordenação crescente e a tela de Indicadores de Produto, que utiliza gráficos de tendência e histórico (RF-013) para apoiar a decisão de compra do usuário.

#### Demonstração
### Detalhes do Produto
<table align="left">
    <tr>
      <td><img src="./img/ProductDetails_1.jpg" width="280px"></td>
      <td><img src="./img/ProductDetails_2.jpg" width="280px"></td>
    </tr>
    <tr>
      <td><img src="./img/ProductDetails_List.jpg" width="280px"><br align="center">Adição à Lista</td>
    </tr>
</table>

<br clear="all">

### Indicadores do Produto
<table align="left">
    <tr>
      <td align="center"><img src="./img/ProductIndicators.jpg" width="280px"><br>Gráficos e Histórico de Preços</td>
    </tr>
</table>
<br clear="all">
</details>

---

### Avaliação Por Pares
* <b>Ana Beatriz:</b> Demonstrou grande senso de responsabilidade ao assumir o desenvolvimento de telas adicionais após a saída do Guilherme. Além de realizar a formatação rigorosa da documentação, mantém uma comunicação ativa e constante no grupo, mostrando-se sempre disponível para colaborar com os demais colegas.

* <b>Arthur:</b> Atua como um pilar na organização do projeto, sendo fundamental na definição de papéis e na estruturação das entregas. Destaca-se pelo apoio técnico em programação fornecido à equipe e pela proatividade na implementação do modelo empresarial no GitHub, garantindo a integridade dos artefatos entregues.

* <b>Érico:</b> Responsável pela execução das frentes mais complexas e técnicas do projeto. Demonstrou domínio técnico ao estruturar a arquitetura do banco de dados e ao desenvolver a tela de indicadores, garantindo que as funcionalidades mais críticas do sistema fossem implementadas com sucesso.

* <b>Gustavo:</b> Teve papel decisivo na fundação técnica do projeto através da modelagem do banco de dados. Inovou ao implementar a cultura de testes no ambiente de desenvolvimento, elevando a qualidade do código, além de entregar com excelência a tela de cadastro de estabelecimentos.
  
* <b>Luísa:</b> Atua de forma multidisciplinar, unindo design de interface ao desenvolvimento das telas de Home e Gerenciamento de Listas. É a peça-chave na gestão de prazos e qualidade, sendo responsável pela revisão final dos entregáveis. Demonstra alto comprometimento, liderança operacional e comunicação assertiva.

* <b>Symon:</b> Destaca-se pela iniciativa e liderança em momentos de tomada de decisão e apresentações. Contribui ativamente para a padronização da documentação e enriquece o projeto com sugestões criativas e novas ideias. É um comunicador nato, facilitando o alinhamento do grupo durante as reuniões.

### Autoavaliações
* <b>Ana Beatriz:</b> A minha contribuição esteve concentrada no desenvolvimento das telas Meu Perfil, Editar Perfil e Cadastro de Produto, atuando na implementação das interfaces, organização visual e integração das funcionalidades relacionadas ao gerenciamento de dados do usuário e cadastro de produtos. Também participei da correção de erros, testes e ajustes de usabilidade da aplicação, colaborando com a equipe para manter o projeto funcional e alinhado aos requisitos definidos.

* <b>Arthur:</b> A minha contribuição esteve concentrada na integração da autenticação e das telas de acesso do aplicativo, cobrindo login, recuperação de senha e detalhamento de estabelecimento com foco em reaproveitamento de lógica e consistência visual. Além da implementação dessas funcionalidades, também atuei no apoio técnico ao time e na organização dos fluxos de entrega, buscando manter o projeto estável, documentado e alinhado com os requisitos funcionais realmente atingidos.

* <b>Érico:</b> A minha contribuição esteve concentrada nas frentes de busca e inteligência de dados do aplicativo. Desenvolvi a Tela de Pesquisa com busca textual em tempo real, ordenação e filtragem dinâmica por tipo e categoria, aplicadas simultaneamente a todas as seções da tela, além de navegação integrada às telas de produto e estabelecimento. Implementei também a Tela de Dashboard de Indicadores com KPIs calculados dinamicamente a partir dos dados reais do banco mock, gráfico de barras agrupadas e seção de insights automáticos que analisam cobertura de preços, variação entre estabelecimentos e frequência de atualização. Contribuí ainda com a estruturação do banco de dados mock e com a integração dessas telas ao fluxo de navegação principal do aplicativo.

* <b>Gustavo:</b> Atuei de ponta a ponta focado na tomada de decisões que moldaram a base estrutural do projeto. Fui o principal responsável por desenhar toda a arquitetura do Banco de Dados Relacional e criar o seu esquema `SQL` físico, garantindo durabilidade na Etapa 5. Para as interfaces e funcionalidades da Etapa 3, assumi o desenvolvimento das telas de Cadastro de Estabelecimentos e **Cadastro de Usuários**, onde identifiquei e refatorei severos gargalos de UI para React Native Web aplicando YAGNI, DRY e KISS, além de integrar o sistema de registro com o backend via json-server. Harmonizei a comunicação das variáveis com a tipagem do SQLite, concebi o conceito de Dev Tools ocultas visando apoiar todo o time de testes, e consolidei os requisitos da aplicação.

* <b>Luísa:</b> Atuei como UI/UX Designer, sendo a responsável pela concepção visual e estruturação de todos os wireframes do projeto. No desenvolvimento, realizei a implementação das telas de Home, Gerenciamento de Listas e Detalhes da Lista. Além do código, eu desempenho um papel de Gestão de Qualidade, realizando as revisões de entrega (Code Review) e garantindo a padronização, organização e legibilidade da documentação no GitHub. Atuo como facilitadora na comunicação da equipe, aplicando proatividade para garantir entregas de alto nível técnico e organizacional.

* <b>Symon:</b> A minha contribuição tem sido pautada pela proatividade técnica e pelo compromisso com a qualidade, sendo reconhecido pelos pares pela agilidade em resolver problemas complexos de layout e compatibilidade multiplataforma. Além de entregar os módulos de comparação de preços e indicadores, estou ajudando na implementação do arquivo JSON para leitura ainda na Etapa 3. Essa iniciativa visa antecipar a lógica de consumo de API e validar o fluxo real de informações, garantindo que o ShopSmart possua uma estrutura funcional, integrada e estável antes do prazo final.
