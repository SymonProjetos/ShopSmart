# Plano de Testes de Software

<span style="color:red">Pré-requisitos: <a href="2-Especificação do Projeto.md"> Especificação do Projeto</a></span>, <a href="3-Projeto de Interface.md"> Projeto de Interface</a>

Apresente os cenários de testes utilizados na realização dos testes da sua aplicação. Escolha cenários de testes que demonstrem os requisitos sendo satisfeitos.

Não deixe de enumerar os casos de teste de forma sequencial e de garantir que o(s) requisito(s) associado(s) a cada um deles está(ão) correto(s) - de acordo com o que foi definido na seção "2 - Especificação do Projeto". 

Por exemplo:
 
| **Caso de Teste** 	| **CT01 – Cadastrar usuário** 	|
|:---:	|:---:	|
|	Requisito Associado 	| RF-001 - O sistema deve permitir o cadastro de usuários. |
| Objetivo do Teste 	| Verificar se o usuário consegue se cadastrar com sucesso. |
| Passos 	| - Abrir o aplicativo ShopSmart no smartphone. <br> - Na tela inicial, tocar no botão "Cadastro". <br> - Preencher os campos: Nome, E-mail e Senha <br> - Marcar a caixa de seleção de aceite dos Termos de Uso. <br> - Tocar no botão "Continuar". <br> - Preencher os campos: CEP, Endereço, Número, Bairro, Estado e Cidade. <br> - Tocar no botão "Finalizar". |
|Critério de Êxito | O cadastro é realizado com sucesso e os dados são persistidos na tabela 'Usuarios' do banco de dados. |
|  	|  	|
| Caso de Teste 	| CT02 – Efetuar login	|
|Requisito Associado | RF-002	- O sistema deve permitir login com autenticação segura. |
| Objetivo do Teste 	| Verificar se o usuário consegue realizar login. |
| Passos 	| - Abrir o aplicativo ShopSmart no smartphone. <br> - Preencher o campo de E-mail. <br> - Preencher o campo da Senha. <br> - Tocar no botão "Entrar". |
|Critério de Êxito | - O sistema valida as credenciais contra a tabela 'Usuarios' e redireciona para a tela Home. |
|  	|  	|
| Caso de Teste 	| CT03 – Registrar preço de produto	|
|Requisito Associado | RF-004 - O sistema deve permitir que o usuário registre um valor, vinculado ao produto e estabelecimento. |
| Objetivo do Teste 	| VVerificar se o usuário consegue registrar um valor ao produto vinculado a um estabelecimento. |
| Passos 	| - Estar logado no aplicativo. <br> - Na tela Home, Tocar no botão "Adicionar Produto ou Estabelecimento" <br> - Pesquisar por um produto específico (ex: "Leite Itambé"). <br> -Selecionar o produto de sua escolha. <br> - Preencher os campos: Estabelecimento e Preço <br> - Tocar no botão "Cadastrar Produto" |
|Critério de Êxito | O novo valor é inserido na tabela 'Precos' e passa a ser exibido no ranking de preços do produto.|
|  	|  	|
| Caso de Teste 	| CT04 – Busca textual de itens	|
|Requisito Associado | RF-005 - O sistema deve disponibilizar busca textual por produtos ou estabelecimentos.  |
| Objetivo do Teste 	| Verificar se o motor de busca retorna resultados condizentes com o texto digitado pelo usuário. |
| Passos 	| - Estar logado no aplicativo. <br> - Tocar no ícone de "Lupa" na barra de navegação (navbar). <br> - Na tela Pesquisa, tocar na barra de busca. <br> - Digitar o nome de um produto (ex: "Arroz") ou estabelecimento. <br> - Pressionar "Enter". |
|Critério de Êxito | O sistema exibe uma lista de produtos/estabelecimentos que contenham a palavra-chave informada.  |
|  	|  	|
| Caso de Teste 	| CT05 – Criação de Lista de Produtos	|
|Requisito Associado | RF-007- O sistema deve permitir que o usuário gerencie lista de "Favoritos", com opções de inclusão, exclusão e edição. |
| Objetivo do Teste 	| Verificar a criação de listas personalizadas (ex: Lista de Churrasco). |
| Passos 	| - Estar logado no aplicativo. <br> - Tocar no ícone de "Listas" na barra de navegação (navbar). <br> - Na tela Minhas Listas, tocar no ícone "+" para criar nova lista. <br> - Atribuir um nome à lista (ex: "Festa no Sábado"). <br> - Tocar no botão "Criar". |
|Critério de Êxito | A lista é criada na tabela 'Lista' e fica disponível para a inclusão de itens através da tabela 'ItemLista'. |
|  	|  	|
| Caso de Teste 	| CT06 – Edição de Lista de Produtos	|
|Requisito Associado | RF-007 - O sistema deve permitir que o usuário gerencie lista de "Favoritos", com opções de inclusão, exclusão e edição.  |
| Objetivo do Teste 	| Verificar a edição de listas personalizadas através da alteração de quantidades e exclusão de itens. |
| Passos 	| - Estar logado no aplicativo. <br> - Tocar no ícone de "Listas" na barra de navegação (navbar). <br> - Na tela Minhas Listas, tocar no ícone de "lápis" correspondente à lista que deseja alterar. <br> - Tocar nos botões "-" ou "+" para alterar a quantidade dos produtos. <br> - Tocar no ícone de "lixeira" para remover um produto específico da lista. <br> - Tocar no botão "Salvar alteração". |
|Critério de Êxito | O sistema atualiza as quantidades e remove os itens selecionados, persistindo as mudanças na tabela 'itens_lista'. |
|  	|  	|
| Caso de Teste 	| CT07 – Exclusão de Lista de Produtos	|
|Requisito Associado | RF-007 - O sistema deve permitir que o usuário gerencie lista de "Favoritos", com opções de inclusão, exclusão e edição. |
| Objetivo do Teste 	| Verificar a exclusão definitiva de listas personalizadas e de seus respectivos itens vinculados. |
| Passos 	| - Estar logado no aplicativo. <br> - Tocar no ícone de "Listas" na barra de navegação (navbar). <br> - Na tela Minhas Listas, tocar no ícone de "lixeira" correspondente à lista que deseja apagar. <br> - Tocar no botão "Sim" quando surgir o modal de confirmação de exclusão.  |
|Critério de Êxito | A lista selecionada é removida visualmente da tela e todos os seus dados correspondentes são excluídos das tabelas 'listas' e 'itens_lista' no banco de dados. |
|  	|  	|
| Caso de Teste 	| CT08 – Cálculo de Subtotal e Total Geral da Lista	|
|Requisito Associado | RF-008 - O sistema deve calcular o valor subtotal de cada item com base na sua quantidade, além de exibir o total geral da lista para fins de comparação. |
| Objetivo do Teste 	| Verificar se o aplicativo calcula corretamente os subtotais por item ao alterar quantidades e se atualiza o valor total geral da lista. |
| Passos 	| - Estar logado no aplicativo. <br> - Tocar no ícone de "Listas" na barra de navegação (navbar). <br> - Na tela Minhas Listas, tocar no ícone de "lápis" para editar uma lista que possua produtos. <br> - Tocar nos botões "+" ou "-" para alterar a quantidade de um item e observar a mudança no seu valor subtotal. <br> - Tocar no botão "Salvar alteração". <br> - Verificar o valor total exibido para aquela lista. |
|Critério de Êxito | O aplicativo calcula o subtotal multiplicando o preço unitário pela quantidade informada e, ao salvar, o valor total geral da lista é recalculado e atualizado na interface de forma correspondente às alterações feitas. |
|  	|  	|
| Caso de Teste 	| CT09 – Cadastro de novos produtos	|
|Requisito Associado | RF-012 - O sistema deve permitir o cadastro de novos produtos (com foto e categoria) e novos estabelecimentos (com endereço e nome) pelos usuários.  |
| Objetivo do Teste 	| Verificar se o usuário consegue cadastrar um novo produto associando-o a uma categoria, estabelecimento e preço inicial. |
| Passos 	| - Estar logado no aplicativo. <br> - Na tela Home, tocar no botão "Adicionar Produto ou Estabelecimento". <br> - Tocar no botão "Produto". <br> - Tocar no campo indicado para adicionar uma foto do produto. <br> - Preencher e selecionar os campos: Marca, Nome do Produto e Categoria. <br> - Selecionar o estabelecimento correspondente. <br> - Preencher o campo de Preço. <br> - Tocar no botão "Cadastrar Produto". |
|Critério de Êxito | O item é registrado com sucesso, salvando as informações nas tabelas 'produtos' e 'precos' do banco de dados, tornando o produto visível na busca global do aplicativo. |
|  	|  	|
| Caso de Teste 	| CT10 – Cadastro de novos estabelecimentos	|
|Requisito Associado | RF-012 - O sistema deve permitir o cadastro de novos produtos (com foto e categoria) e novos estabelecimentos (com endereço e nome) pelos usuários. |
| Objetivo do Teste 	| Verificar se o usuário consegue cadastrar um novo estabelecimento na base de dados colaborativa do aplicativo. |
| Passos 	| - Estar logado no aplicativo. <br> - Na tela Home, tocar no botão "Adicionar Produto ou Estabelecimento". <br> - Tocar no botão "Estabelecimento". <br> - Tocar no campo indicado para adicionar uma foto ou logo do estabelecimento. <br> - Preencher os campos obrigatórios: Nome do Estabelecimento, CEP, Endereço, Número, Bairro e Horário de Funcionamento. <br> - Tocar no botão "Cadastrar Estabelecimento". |
|Critério de Êxito | O novo estabelecimento é cadastrado com sucesso, os dados são inseridos na tabela 'estabelecimentos' do banco de dados e o local passa a ficar disponível para seleção no aplicativo. |
|  	|  	|
| Caso de Teste 	| CT11 – Gráficos de Histórico de Preços (Indicadores)	|
|Requisito Associado | RF-013 - O sistema deve gerar gráficos de histórico de preços, permitindo que o usuário visualize a inflação ou deflação de um produto ao longo do tempo.  |
| Objetivo do Teste 	| Verificar se o aplicativo renderiza corretamente o gráfico de variação histórica de valores para um produto específico ao longo do tempo. |
| Passos 	| - Estar logado no aplicativo. <br> - Na tela Home ou Pesquisa, tocar no produto de sua escolha. <br> - Tocar no ícone de "Gráfico". <br> - Na tela "Indicadores de Produto", verificar os gráficos de linha/barras e o ranking de preços exibidos. |
|Critério de Êxito | O aplicativo realiza a leitura dos registros passados na tabela 'precos' para o ID do produto selecionado e plota visualmente o gráfico demonstrando as flutuações de mercado (inflação/deflação) sem erros de renderização. |
|  	|  	|
| Caso de Teste 	| CT12 – Edição de Dados Cadastrais	|
|Requisito Associado | RF-014 - O sistema deve permitir que o usuário edite os seus dados de cadastro. |
| Objetivo do Teste 	| Verificar se o usuário consegue alterar suas informações pessoais registradas e se o sistema reflete essas mudanças. |
| Passos 	| - Estar logado no aplicativo. <br> - Tocar no ícone de "Perfil" na barra de navegação (navbar). <br> - Tocar no ícone de "lápis" para habilitar a edição dos dados. <br> - Modificar as informações do campo desejado (ex: Nome ou Localização). <br> - Tocar no botão "Salvar alteração". |
|Critério de Êxito | O aplicativo atualiza as informações exibidas na interface e altera os dados correspondentes na tabela 'usuarios', modificando a coluna atualizado_em para o timestamp corrente. |
|  	|  	|
| Caso de Teste 	| CT13 – Exclusão Definitiva de Conta (LGPD)	|
|Requisito Associado | RF-015 - O sistema deve permitir a exclusão definitiva da conta do usuário e de seus dados sensíveis, conforme a LGPD. |
| Objetivo do Teste 	| Verificar se o usuário consegue apagar definitivamente a sua conta do aplicativo, garantindo a eliminação segura de seus dados sensíveis em conformidade com a LGPD. |
| Passos 	| - Estar logado no aplicativo. <br> - Tocar no ícone de "Perfil" na barra de navegação (navbar). <br> - Tocar no ícone de "lixeira" (Excluir Conta). <br> - Tocar no botão "Sim" quando surgir o modal de confirmação de exclusão. |
|Critério de Êxito | O usuário é deslogado, redirecionado para a tela de login/boas-vindas e o seu registro é totalmente removido (ou marcado como inativo na coluna ativo = 0) da tabela 'usuarios' no banco de dados, impedindo acessos futuros com as mesmas credenciais. |
|  	|  	|
| Caso de Teste 	| CT14 – Aplicação de Filtros Avançados |
|Requisito Associado | RF-016 - O sistema deve oferecer filtros avançados como por categorias de produtos (ex: limpeza, açougue) e tipos de estabelecimento (ex: atacado, varejo). |
| Objetivo do Teste 	| Verificar se a combinação de filtros de categoria de produto e tipo de estabelecimento refina corretamente a listagem de resultados em tela. |
| Passos 	| - Estar logado no aplicativo. <br> - Tocar no ícone de "Lupa" na barra de navegação (navbar). <br> - Na tela Pesquisa, tocar no botão "Organizar" e selecionar a ordenação de escolha. <br> - Tocar no botão "Filtros", selecionar o "Tipo" (ex: Atacado) e a "Categoria" (ex: Limpeza) da sua escolha. <br> - Tocar no botão "Aplicar". |
|Critério de Êxito | O aplicativo realiza as buscas aplicando os filtros de forma cumulativa, trazendo apenas os registros que correspondam estritamente à categoria selecionada e que estejam vinculados a estabelecimentos do tipo escolhido. |
|  	|  	|
| Caso de Teste 	| CT15 – Exibição da Ficha Técnica do Produto	|
|Requisito Associado | RF-017 - O sistema deve exibir a ficha técnica do produto, contendo imagem, marca e o preços nos estabelecimentos. |
| Objetivo do Teste 	| Verificar se a tela de detalhes do produto exibe corretamente todas as informações da ficha técnica, incluindo a imagem cadastrada, a marca e a listagem comparativa de preços por estabelecimento. |
| Passos 	| - Estar logado no aplicativo. <br> - Na tela Home ou Pesquisa, tocar no produto de sua escolha (ex: "Leite Itambé"). |
|Critério de Êxito | O aplicativo abre a tela de detalhes do produto exibindo de forma clara a imagem (imagem_url), a marca cadastrada e um ranking comparativo contendo todos os estabelecimentos vinculados e seus respectivos preços vigentes. |
|  	|  	|
| Caso de Teste 	| CT16 – Exibição do Perfil do Supermercado|
|Requisito Associado | RF-018 - O sistema deve exibir o perfil do supermercado com endereço completo, horário de funcionamento (se disponível) e distância em km. |
| Objetivo do Teste 	| Verificar se a tela de perfil do estabelecimento apresenta de forma clara e correta as informações institucionais, localização e a distância calculada em relação ao usuário. |
| Passos 	| - Estar logado no aplicativo. <br> - Tocar no ícone de "Lupa" na barra de navegação (navbar). <br> - Na tela Pesquisa, tocar na barra de busca. <br> - Digitar o nome de um estabelecimento de sua escolha. <br> - Pressionar "Enter". <br> - Tocar no estabelecimento correspondente a partir dos resultados retornados. |
|Critério de Êxito | O aplicativo abre a tela de perfil do local exibindo o nome, a imagem, o horário de funcionamento, o endereço completo estruturado (logradouro, número, bairro e cidade) e o cálculo da distância atualizada em quilômetros (km). |
|  	|  	|
| Caso de Teste 	| CT17 – Redirecionamento para Aplicativos de Navegação Externos |
|Requisito Associado | RF-019 - O sistema deve permitir o redirecionamento para aplicativos de navegação externos (Google Maps, Waze). |
| Objetivo do Teste 	| Verificar se o aplicativo envia corretamente as coordenadas do estabelecimento selecionado e abre com sucesso os aplicativos externos de navegação instalados no dispositivo. |
| Passos 	| - Estar logado no aplicativo. <br> - Tocar no ícone de "Lupa" na barra de navegação (navbar). <br> - Na tela Pesquisa, tocar na barra de busca. <br> - Digitar o nome de um estabelecimento de sua escolha. <br> - Pressionar "Enter". <br> - Tocar no estabelecimento correspondente a partir dos resultados retornados. <br> - Tocar no botão "Ver a rota no mapa". |
|Critério de Êxito | O aplicativo ShopSmart deve invocar o sistema operacional móvel, abrindo com sucesso o menu de seleção ou diretamente o aplicativo de GPS escolhido (Google Maps ou Waze), já iniciando o traçado da rota com as coordenadas de latitude e longitude corretas daquele estabelecimento. |
|  	|  	|
| Caso de Teste 	| CT18 – Compartilhamento de Lista de Produtos |
|Requisito Associado | RF-020 - O sistema deve gerar um link ou imagem compartilhável da lista de produtos ou de uma oferta específica, permitindo o envio para redes sociais e aplicativos de mensagem. |
| Objetivo do Teste 	| Verificar se o aplicativo gera corretamente o link ou imagem da lista e aciona o menu de compartilhamento nativo do smartphone. |
| Passos 	| - Estar logado no aplicativo. <br> - Tocar no ícone de "Listas" na barra de navegação (navbar). <br> Na tela Minhas Listas, tocar no ícone de "lápis" correspondente à lista que deseja compartilhar. <br> - Tocar no ícone de "Compartilhar". |
|Critério de Êxito | O aplicativo renderiza a imagem/link correspondente aos dados das tabelas 'listas' e 'itens_lista' e abre com sucesso a gaveta de compartilhamento nativa do sistema operacional (Android/iOS) com opções de envio (WhatsApp, Redes Sociais, etc.). |
|  	|  	|
| Caso de Teste 	| CT19 – Compartilhamento de Oferta Específica |
|Requisito Associado | RF-020 - O sistema deve gerar um link ou imagem compartilhável da lista de produtos ou de uma oferta específica, permitindo o envio para redes sociais e aplicativos de mensagem.  |
| Objetivo do Teste 	| Verificar se o aplicativo gera de forma bem-sucedida os dados de compartilhamento para um produto individual em promoção. |
| Passos 	| - Estar logado no aplicativo. <br> - Na tela Home ou de Pesquisa, tocar no produto em promoção de sua escolha (ex: "Leite Itambé"). <br> - Na tela de detalhes/ficha técnica do produto, tocar no ícone de "Compartilhar".  |
|Critério de Êxito | O sistema unifica os dados do item (nome, marca e menor preço da tabela 'precos') em um formato compartilhável e aciona as opções de mensagens do celular para envio do conteúdo. |
