# Plano de Testes de Usabilidade

---

## Definição dos objetivos

- Verificar se os usuários conseguem concluir as tarefas principais, como busca de produtos, comparação de preços e criação de listas, sem dificuldades.
- Identificar barreiras de navegação no aplicativo.
- Avaliar a clareza e eficiência da interface para consumidores em diferentes cenários de uso (ex: busca rápida vs. planejamento de compras).
- Avaliar a satisfação do usuário ao interagir com as ferramentas de listas de favoritos, visualização de mapas/distância e gráficos de preços.

---

## Seleção dos participantes

**Critérios de seleção:**
- Perfis variados: consumidores frequentes de supermercados e pessoas que costumam comparar preços.
- Diferentes níveis de familiaridade com aplicativos móveis (iniciantes e avançados).
- Idades variadas para verificar a acessibilidade, leitura e clareza das informações.
- Inclusão, se possível, de pessoas com necessidades especiais.

**Quantidade recomendada:**
- Mínimo: 5 participantes.
- Ideal: entre 8 e 12 participantes.

---

## Definição de cenários de teste

### Cenário 1 – Cadastro de Usuário (RF-001)
- **Objetivo:** Avaliar a clareza e facilidade do processo de registro no aplicativo.
- **Contexto:** Um novo usuário deseja criar uma conta para começar a comparar preços.
- **Tarefa:** Acessar a tela inicial, clicar em "Cadastrar", preencher os dados obrigatórios e confirmar.
- **Critério de Sucesso:** Conta criada com sucesso em menos de 2 minutos, sem ajuda.

### Cenário 2 – Login no Sistema (RF-002)
- **Objetivo:** Avaliar se o usuário entende como realizar login corretamente.
- **Contexto:** Usuário já possui cadastro e precisa acessar o app.
- **Tarefa:** Na tela de acesso, inserir e-mail e senha, e clicar em "Entrar".
- **Critério de Sucesso:** Login realizado sem erros em até 1 minuto.

### Cenário 3 – Recuperação de Senha (RF-003)
- **Objetivo:** Recuperar a senha esquecida do usuário.
- **Contexto:** Usuário não lembra sua senha ao tentar fazer login.
- **Tarefa:** Na tela de login, clicar em "Esqueceu a senha?", preencher o e-mail cadastrado, seguir as instruções de redefinição e acessar com a nova senha.
- **Critério de Sucesso:** Senha redefinida e login realizado com sucesso.

### Cenário 4 – Registrar Valor de Produto (RF-004)
- **Objetivo:** Verificar se o usuário consegue registrar o preço de um produto em um estabelecimento.
- **Contexto:** O usuário encontrou um produto no mercado e deseja compartilhar o preço atualizado no app.
- **Tarefa:** Acessar a opção de adicionar produto/preço na Home, selecionar o produto e o estabelecimento, inserir o valor e salvar.
- **Critério de Sucesso:** Preço registrado com sucesso e vinculado corretamente ao produto e local.

### Cenário 5 – Busca Textual (RF-005)
- **Objetivo:** Avaliar a eficiência da ferramenta de busca por texto.
- **Contexto:** O usuário quer encontrar um produto ou supermercado específico rapidamente.
- **Tarefa:** Acessar a barra de pesquisa na Home, digitar o nome de um produto (ex: "Arroz") ou supermercado, e iniciar a busca.
- **Critério de Sucesso:** Resultados relevantes exibidos em tela.

### Cenário 6 – Ranking de Preços (RF-006)
- **Objetivo:** Verificar se a ordenação do menor para o maior preço é clara e intuitiva.
- **Contexto:** O usuário quer saber onde o produto pesquisado está mais barato.
- **Tarefa:** Após pesquisar um produto, visualizar a lista de resultados e identificar o supermercado com o menor preço no topo do ranking.
- **Critério de Sucesso:** Usuário identifica rapidamente o menor e o maior preço da lista.

### Cenário 7 – Gerenciar Favoritos (RF-007)
- **Objetivo:** Adicionar, editar e remover itens de uma lista de favoritos.
- **Contexto:** O usuário deseja criar uma lista de compras para a semana.
- **Tarefa:** Acessar a "Tela Especificação de Produto", clicar em adicionar à lista, criar uma nova lista ou selecionar uma existente. Depois, ir em "Gerenciamento de Lista" e remover um item.
- **Critério de Sucesso:** Item adicionado e removido da lista sem dificuldades.

### Cenário 8 – Cálculo Total da Lista (RF-008)
- **Objetivo:** Comparar o valor total da lista em diferentes supermercados.
- **Contexto:** O usuário quer decidir em qual mercado fará a compra completa da sua lista.
- **Tarefa:** Acessar a lista de favoritos criada e visualizar o somatório total simulado para os diferentes supermercados cadastrados.
- **Critério de Sucesso:** Usuário compreende o valor total e consegue identificar o supermercado mais vantajoso para a compra completa.

### Cenário 9 – Agrupamento por Estabelecimento (RF-009)
- **Objetivo:** Avaliar a visualização de produtos agrupados por local.
- **Contexto:** O usuário quer ver tudo o que precisa comprar que está disponível em um mercado específico.
- **Tarefa:** Dentro de uma busca ou lista, utilizar a visualização que agrupa os itens por estabelecimento.
- **Critério de Sucesso:** Usuário compreende claramente quais produtos pertencem a qual supermercado.

### Cenário 10 – Configurar Localização e Raio (RF-010)
- **Objetivo:** Avaliar o funcionamento do filtro de distância baseado na localização.
- **Contexto:** O usuário quer ver apenas ofertas perto de sua casa.
- **Tarefa:** Permitir o uso do GPS (ou inserir endereço manualmente) e ajustar o filtro de busca para um raio de distância específico (ex: 5 km).
- **Critério de Sucesso:** Resultados da busca atualizados conforme a restrição de distância.

### Cenário 11 – Verificação de Preços Recentes (RF-011)
- **Objetivo:** Garantir a confiança do usuário quanto à atualização dos dados.
- **Contexto:** O usuário quer ter certeza de que os preços exibidos não são antigos.
- **Tarefa:** Visualizar as informações de um produto e identificar a data em que o preço foi registrado, confirmando que é recente (inferior a 15 dias).
- **Critério de Sucesso:** Usuário entende que os preços na tela são atuais e confiáveis.

### Cenário 12 – Cadastrar Novo Produto/Estabelecimento (RF-012)
- **Objetivo:** Avaliar o fluxo de cadastro de novos itens na base de dados.
- **Contexto:** O usuário tentou buscar um produto ou mercado que não está no app e deseja adicioná-lo.
- **Tarefa:** Acessar a tela de cadastro a partir da Home, inserir a foto e categoria (para produto) ou nome e endereço (para estabelecimento), e salvar.
- **Critério de Sucesso:** Novo cadastro realizado e aprovado pelo sistema.

### Cenário 13 – Visualizar Histórico de Preços (RF-013)
- **Objetivo:** Interpretar gráficos de variação de preços.
- **Contexto:** O usuário quer saber se o preço de um item subiu ou desceu recentemente.
- **Tarefa:** Na "Tela Especificação de Produto", acessar a opção de indicadores/inflação e visualizar o gráfico de histórico.
- **Critério de Sucesso:** Usuário compreende a tendência (inflação/deflação) apresentada no gráfico.

### Cenário 14 – Editar Dados de Cadastro (RF-014)
- **Objetivo:** Editar informações pessoais no perfil.
- **Contexto:** O usuário mudou de e-mail ou quer atualizar seu nome.
- **Tarefa:** Na Home, acessar a Tela Perfil, alterar as informações desejadas e salvar.
- **Critério de Sucesso:** Dados cadastrais atualizados com sucesso.

### Cenário 15 – Excluir Conta (RF-015)
- **Objetivo:** Avaliar o fluxo de exclusão definitiva de conta.
- **Contexto:** O usuário não deseja mais utilizar o aplicativo e quer apagar seus dados.
- **Tarefa:** Acessar a Tela Perfil, solicitar a exclusão da conta, ler os avisos sobre dados sensíveis (LGPD) e confirmar a exclusão.
- **Critério de Sucesso:** Conta deletada permanentemente e usuário redirecionado para a tela inicial/login.

### Cenário 16 – Aplicar Filtros Avançados (RF-016)
- **Objetivo:** Refinar as buscas usando categorias e tipos de estabelecimento.
- **Contexto:** O usuário deseja buscar apenas ofertas em "Açougues" ou "Atacados".
- **Tarefa:** Realizar uma busca e abrir os filtros avançados, selecionando categorias de produtos e tipos de estabelecimentos específicos.
- **Critério de Sucesso:** Lista de resultados é atualizada respeitando os filtros aplicados.

### Cenário 17 – Visualizar Ficha Técnica (RF-017)
- **Objetivo:** Conferir detalhes do produto.
- **Contexto:** O usuário quer ter certeza da marca e gramatura do produto antes de decidir.
- **Tarefa:** Na lista de resultados, clicar em um produto para abrir a "Tela Especificação de Produto" e conferir imagem, marca e os preços listados.
- **Critério de Sucesso:** Informações técnicas lidas e compreendidas sem dificuldade.

### Cenário 18 – Visualizar Perfil do Supermercado (RF-018)
- **Objetivo:** Consultar informações sobre o estabelecimento.
- **Contexto:** O usuário quer saber se o mercado está aberto no momento e a que distância se encontra.
- **Tarefa:** Clicar no nome do estabelecimento para abrir a "Tela Especificação de Estabelecimento" e conferir endereço, horário de funcionamento e distância em km.
- **Critério de Sucesso:** Informações do mercado localizadas com facilidade.

### Cenário 19 – Redirecionamento de Rota (RF-019)
- **Objetivo:** Abrir o GPS externo para navegar até o local.
- **Contexto:** O usuário decidiu ir ao mercado, mas não sabe como chegar.
- **Tarefa:** Na "Tela Especificação de Estabelecimento", clicar no botão de "Traçar Rota" para abrir a integração com o Google Maps ou Waze.
- **Critério de Sucesso:** Aplicativo de navegação externo abre corretamente com o destino pré-carregado.

### Cenário 20 – Compartilhar Oferta/Lista (RF-020)
- **Objetivo:** Avaliar a função de compartilhamento externo.
- **Contexto:** O usuário encontrou uma ótima oferta ou quer mandar sua lista de compras para um familiar.
- **Tarefa:** Na "Tela Especificação de Produto" ou na lista de favoritos, clicar no botão de compartilhar e selecionar o WhatsApp (ou outro mensageiro) para enviar um link ou imagem.
- **Critério de Sucesso:** Informação compartilhada corretamente via aplicativo mensageiro.

---

## Métodos de coleta de dados

- **Métricas quantitativas:** tempo gasto em cada tarefa, número de cliques, erros cometidos, taxa de conclusão de tarefa.
- **Métricas qualitativas:** dificuldades percebidas, dúvidas durante o uso, comentários espontâneos (metodologia de *Thinking Aloud*).
- **Questionário pós-teste:** escala de satisfação, clareza da interface, facilidade de uso geral e sugestões de melhoria.

⚠️ De acordo com a LGPD, nenhum dado sensível dos participantes será registrado ou armazenado durante as sessões de teste.
