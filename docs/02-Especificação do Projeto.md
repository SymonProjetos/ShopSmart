# Especificações do Projeto

<span style="color:red">Pré-requisitos: <a href="1-Documentação de Contexto.md"> Documentação de Contexto</a></span>

Os requisitos e as personas apresentadas têm como base entrevistas e experiência pessoal e profissional dos integrantes da equipe, tendo em vista se tratar de uma proposta que visa solucionar o problema de uma categoria com tamanha abrangência não foi necessário simular uma situação, todos os requisitos foram listados como necessidade real do dia a dia desses profissionais. Entretanto as personas são apenas representações gráficas.

## Personas
Clique no nome da persona para expandir os detalhes.
<details>
  <summary><b>Persona 1: Mariana Santos, 42 anos (Assistente Administrativa)</b></summary>
  <br>

| Foto | Identificação | Objetivo |
| :---: | :--- | :--- |
| <img src="./img/MarianaSantos.jpg" width="150"> | **Nome:** Mariana Santos <br> **Idade:** 42 anos <br> **Profissão:** Assistente Administrativa <br> **Localização:** Urbana <br> **Formação:** Ensino Médio | Otimizar a compra mensal através da criação de listas recorrentes e comparação instantânea do valor total entre diferentes redes de supermercados. |
| Descrição | Dores | Expectativas |
| Responsável pelas compras da casa, Mariana foca na reposição mensal do estoque e em pequenas idas ao mercado durante a semana. Ela busca ferramentas que tragam clareza sobre o custo-benefício, permitindo economizar sem abrir mão da qualidade das marcas que sua família confia. | • Perda de tempo e esforço mental ao tentar comparar preços e calcular o custo total da compra manualmente. <br> • Frustração com informações dispersas no WhatsApp. <br> • Dificuldade em consolidar o valor total de listas extensas. | • Que o sistema consolide automaticamente o valor total da lista em diferentes redes, permitindo uma análise comparativa sem esforço manual. <br> •Visualizar de forma explícita a economia real e o diferencial de preço entre os estabelecimentos, facilitando a tomada de decisão. <br> • Interface intuitiva para salvar e reutilizar listas mensais para otimizar o tempo em compras recorrentes. |
</details>


<details>
<summary><b> Persona 2: Rafael Costa, 21 anos (Estagiário de TI)</b></summary>

| Foto | Identificação | Objetivo |
| :---: | :--- | :--- |
| <img src="./img/RafaelCosta.jpg" width="150"> | **Nome:** Rafael Costa <br> **Idade:** 21 anos <br> **Profissão:** Estagiário de TI <br> **Localização:** Mora sozinho (aluguel) <br> **Formação:** Superior Incompleto | Realizar consultas rápidas de itens individuais para validar se o deslocamento até um grande centro de compras oferece uma economia real frente à conveniência dos mercados de bairro. |
| Descrição | Dores | Expectativas |
| Rafael equilibra uma jornada dupla entre estudos e trabalho, o que torna sua rotina altamente dinâmica. Ele realiza compras sob demanda, cerca de 2 a 3 vezes por semana, priorizando a agilidade. Com o orçamento restrito de estagiário, ele busca uma solução que valide rapidamente a economia em compras pontuais, sem demandar muito tempo de planejamento. | • Dúvida se o deslocamento para um mercado fora da rota habitual compensa a economia gerada em compras de baixo volume. <br> • Falta de paciência e tempo para realizar pesquisas manuais ou navegar por interfaces lentas e burocráticas. <br> • Orçamento de estágio extremamente sensível a flutuações de preços, onde pequenas variações impactam diretamente o planejamento financeiro semanal. | • Funcionalidade de busca ultra rápida para comparação imediata de itens individuais, otimizando o tempo de resposta do sistema. <br> • Visualização clara da distância e localização dos pontos de venda em relação à sua rota atual. <br> • Suporte à tomada de decisão para escolher o caminho de volta para casa que combine o menor desvio com a maior economia. |
</details>


<details>
<summary><b> Persona 3: Roberto "Beto" Almeida, 35 anos (Dono de Food Truck)</b></summary>

| Foto | Identificação | Objetivo |
| :---: | :--- | :--- |
| <img src="./img/RobertoAlmeida.jpg" width="150"> | **Nome:** Roberto "Beto" Almeida <br> **Idade:** 35 anos <br> **Profissão:**  Dono de Food Truck <br> **Localização:**  Atacarejos e Centros <br> **Formação:** Gestão de Negócios | Monitorar a flutuação de preços de insumos críticos em larga escala para otimizar a rota de compras matinal e preservar as margens de lucro do negócio. |  
| Descrição | Dores | Expectativas |
| Com uma rotina invertida, Beto faz compras matinais de alto volume logo após o expediente noturno. Ele opera com margens estreitas, onde qualquer centavo de variação em itens como laticínios e panificação reflete diretamente no lucro do seu Food Truck. | • Dúvida se o deslocamento para um mercado fora da rota habitual compensa a economia gerada em compras de baixo volume. <br> • Falta de paciência e tempo para realizar pesquisas manuais ou navegar por interfaces lentas e burocráticas. <br> • Orçamento de estágio extremamente sensível a flutuações de preços, onde pequenas variações impactam diretamente o planejamento financeiro semanal. | • Receber notificações inteligentes ou acompanhar em tempo real a variação de preço de itens críticos para sua produção (queijo, trigo, carnes). <br> • Que o sistema trace automaticamente o trajeto de compras mais eficiente, priorizando os estabelecimentos com os menores preços para o dia. <br> • Acesso a informações precisas sobre preços por volume e grandes quantidades, permitindo a comparação direta entre fardos e unidades. |
</details>

<details>
<summary><b> Persona 4: Seu Jorge Silva, 68 anos (Aposentado)</b></summary>

| Foto | Identificação | Objetivo |
| :---: | :--- | :--- |
| <img src="./img/JorgeSilva.jpg" width="150"> | **Nome:** Seu Jorge Silva <br> **Idade:** 68 anos <br> **Profissão:** Aposentado <br> **Localização:** Bairro Residencial <br> **Formação:** Técnico| Consultar ofertas diárias por meio de uma interface minimalista para validar a viabilidade do deslocamento, eliminando o custo de oportunidade de visitas a estabelecimentos sem promoções ativas. |  
| Descrição | Dores | Expectativas |
| Seu Jorge mantém o hábito tradicional de pesquisar preços caminhando pelo bairro. Entretanto, a mobilidade reduzida transforma trajetos longos em sacrifício, e a dificuldade de leitura em encartes físicos gera dependência de terceiros para entender as ofertas. | • Dificuldade em interpretar informações em encartes físicos ou digitais devido ao uso de fontes pequenas e layouts poluídos. <br> • Frustração ao realizar deslocamentos físicos improdutivos para estabelecimentos que não possuem ofertas condizentes com a necessidade atual. <br> • Interfaces digitais complexas que dificultam a localização rápida de dados essenciais, gerando fadiga e resistência ao uso do aplicativo. | • Experiência de uso adaptada com tipografia escalável (letras grandes), alto contraste e elementos visuais de fácil distinção. <br> •Funcionalidade simplificada para exibir exclusivamente ofertas em um raio de caminhada confortável, otimizando o esforço físico. <br> • Fluxo de interação direto que permita identificar e validar promoções com o mínimo de cliques e comandos possíveis. |
</details>


<details>
<summary><b> Persona 5: Camila Barros, 28 anos (Fisioterapeuta)</b></summary>

| Foto | Identificação | Objetivo |
| :---: | :--- | :--- |
| <img src="./img/CamilaBarros.jpg" width="150"> | **Nome:** Camila Barros <br> **Idade:** 28 anos <br> **Profissão:** Fisioterapeuta <br> **Localização:** Bairros Variados <br> **Formação:** Ensino Superior | Monitorar preços de itens de dietas restritivas (diet, sem glúten/lactose) para identificar quais estabelecimentos oferecem as menores margens em produtos de alto valor agregado. |  
| Descrição | Dores | Expectativas |
| Camila mantém uma dieta rigorosa por questões de saúde e performance esportiva. Como os produtos que consome são de nicho, ela enfrenta variações de preço discrepantes entre mercados próximos, o que torna sua cesta de compras desproporcionalmente cara. | • Frustração com a discrepância de valores em produtos especializados, onde a falta de um referencial de mercado gera a sensação de preços abusivos. <br> • Ineficiência logística ao visitar estabelecimentos convencionais que não mantêm estoque regular de itens de dietas restritivas ou suplementação. <br> • Desconforto financeiro causado pela ausência de ferramentas que comparem especificamente produtos de nicho, dificultando a identificação de economias reais em itens de alto ticket. | • Rastreamento sistemático de preços para produtos de nicho, permitindo identificar janelas de oportunidade em itens que representam o maior peso no orçamento da dieta. <br> • Identificação precisa de quais estabelecimentos possuem estoque confirmado de produtos específicos, otimizando o tempo e garantindo a adesão ao plano nutricional. <br> • Receber notificações inteligentes quando os itens cadastrados em sua lista de dieta atingirem um preço-alvo ou entrarem em promoção relâmpago. |
</details>

<details>
<summary><b> Persona 6: Bruno Gomes, 31 anos (Analista Financeiro)</b></summary>

| Foto | Identificação | Objetivo |
| :---: | :--- | :--- |
| <img src="./img/BrunoGomes.jpg" width="150"> | **Nome:** Bruno Gomes <br> **Idade:** Bruno Gomes anos <br> **Profissão:** Analista Financeiro <br> **Localização:** Região Central <br> **Formação:** Ensino Superior | Estruturar listas temáticas para eventos e utilizar o sistema para identificar o estabelecimento que oferece o menor custo agregado para o conjunto total de itens, priorizando a conveniência da compra única. |  
| Descrição | Dores | Expectativas |
| Bruno é o organizador oficial dos eventos entre amigos. Ele lida com listas de compras volumosas e caras, sofrendo com a falta de previsibilidade nos preços de cortes de carne e marcas específicas de cerveja. | • Frustração com o aumento oportunista nos preços de carnes e bebidas alcoólicas durante os fins de semana e feriados. <br> • Dificuldade em reduzir o custo do evento devido à falta de uma visão clara sobre onde o conjunto total de itens está mais acessível. <br> • Perda de tempo e combustível ao tentar "caçar" ofertas individuais em múltiplos estabelecimentos, sacrificando a conveniência da compra única. | • Capacidade de criar, salvar e reutilizar listas personalizadas para eventos recorrentes (ex: "Churrasco", "Noite de Pizza"), otimizando o tempo de planejamento. <br> • Funcionalidade que compare o valor total do carrinho entre diferentes estabelecimentos, permitindo identificar onde a compra completa do evento é mais vantajosa. <br> • Ferramenta integrada que calcule automaticamente a divisão de custos por participante com base nas projeções de preço, facilitando a transparência e a economia do grupo. |
</details>


## Histórias de Usuários

Com base na análise das personas foram identificadas as seguintes histórias de usuários:

| ID    | EU COMO... `PERSONA` | QUERO/PRECISO ... `FUNCIONALIDADE` | PARA ... `MOTIVO/VALOR` |
|:------| :--- | :--- | :--- |
| HU-01 | Mariana (Planejadora Familiar) | Criar uma lista de produtos para comparação de preços. | Comparar o custo total da lista 'compra mensal' entre supermercados para identificar a opção mais econômica. | 
| HU-02 | Mariana (Planejadora Familiar) | Visualizar a minha lista organizada por supermercado com base nos menores preços encontrados. | Planejar o local de compra de cada item, visando a redução do custo total da lista. |
| HU-03 | Mariana (Planejadora Familiar) | Editar a quantidade de unidades de um produto na minha lista de comparação (ex: de 1 para 3 unidades de Leite).| Otimizar a estimativa de gastos, garantindo uma previsão  assertiva do desembolso total antes de ir ao supermercado. | 
| HU-04 | Rafael (Comprador de Conveniência) | Buscar um produto específico e visualizar a distância do supermercado. | Otimizar a decisão de compra ao contrastar o valor economizado com o custo e tempo de deslocamento. |
| HU-05 | Rafael (Comprador de Conveniência) | Ordenar os resultados da busca pelo estabelecimento mais próximo da minha localização atual. | Otimizar o trajeto de retorno do trabalho, priorizando o estabelecimento de melhor acesso. |
| HU-06 | Rafael (Comprador de Conveniência) | Integrar a minha localização com aplicações externas de navegação (Google Maps, Waze) para início imediato da rota. | Ser conduzido de forma intuitiva ao estabelecimento que oferece a maior economia. |
| HU-07 | Roberto (Microempreendedor) | Filtrar os resultados de busca de preços exibindo exclusivamente redes atacadistas. | Otimizar a busca dos melhores preços para compras em grandes volumes para proteger a margem de lucro do meu negócio. | 
| HU-08 | Roberto (Microempreendedor) | Acompanhar a variação de preços de um insumo específico (ex: queijo) através de análise histórica e gráficos. | Realizar a análise preditiva dos custos operacionais do Food Truck para antecipar as variações de mercado no mês.|
| HU-09 | Roberto (Microempreendedor) | Cadastrar um novo supermercado ou atacarejo que ainda não está no aplicativo. | Registrar e monitorar os preços do meu fornecedor local favorito. |
| HU-10 | Seu Jorge (Aposentado Metódico) | Visualizar as promoções do dia em uma interface limpa e com letras grandes. | Planejar em quais mercados visitarei a pé no bairro, sem dificuldade para ler as ofertas na tela do celular. | 
| HU-11 | Seu Jorge (Aposentado Metódico) | Visualizar apenas ofertas de supermercados num raio curto (ex: até 2km) da minha casa. | Validar a viabilidade do trajeto a pé, priorizando estabelecimentos dentro de um raio de caminhada confortável. |
| HU-12 | Camila (Consumidora Fitness) | Refinar a pesquisa de produtos através de filtros de categorias específicas (ex: Diet, Sem Glúten). | Otimizar a compra de itens específicos sujeitos a grandes oscilações de mercado, identificando a melhor oferta local. |
| HU-13 | Camila (Consumidora Fitness) | Compartilhar um produto/oferta do aplicativo em outras redes sociais (ex: WhatsApp). | Notificar pacientes e amigos sobre oportunidades de aquisição de produtos saudáveis com preços competitivos. |
| HU-14 | Bruno (Organizador de Eventos) | Gerenciar listas personalizadas por eventos (ex: Churrasco de Sábado), permitindo a comparação de preços para ocasiões específicas. | Facilitar a cotação recorrente de itens para eventos. |
| HU-15 | Mariana (Planejadora Familiar) | Criar uma conta e realizar login com autenticação segura. | Garantir que minhas listas fiquem salvas e protegidas, permitindo o acesso de diferentes aparelhos. |
| HU-16 | Rafael (Comprador de Conveniência) | Registrar e atualizar o preço de um produto encontrado em um estabelecimento. | Alimentar a base de dados colaborativa e validar ofertas em tempo real para a comunidade. |
| HU-17 | Mariana (Planejadora Familiar) | Recuperar minha senha de acesso e editar meus dados de cadastro. | Manter meu perfil atualizado e garantir que eu não perca o acesso às minhas listas de compras mensais. |
| HU-18 | Seu Jorge (Aposentado Metódico) | Que o sistema remova automaticamente preços cadastrados há mais de 15 dias. | Evitar o esforço físico de caminhar até um mercado para encontrar uma oferta que já expirou. |
| HU-19 | Rafael (Comprador de Conveniência) | Excluir definitivamente minha conta e todos os meus dados pessoais coletados. | Ter a tranquilidade de saber que nada meu ficará guardado no sistema se eu decidir parar de usar o aplicativo. |
| HU-20 | Camila (Consumidora Fitness) | Visualizar a ficha técnica completa do produto (imagem e marca). | Garantir a compra do item correto para minha dieta restritiva sem precisar ler letras miúdas na prateleira. |
| HU-21 | Desenvolvedor / QA (Equipe Técnica) | Acessar um "Modo Desenvolvedor" oculto para visualização em tempo real dos registros. | Validar, testar e debugar os fluxos de cadastro sem poluir a interface ou afetar o usuário final. |
---

## Modelagem do Processo de Negócio 

### Análise da Situação Atual

Atualmente, o processo de pesquisa de preços e decisão de compra ocorre de maneira analógica, fragmentada e não estruturada. O fluxo comum atual envolve a busca manual por encartes impressos deixados em caixas de correio, a verificação de arquivos em PDF enviados em grupos de redes sociais, ou, no pior dos cenários, visitas "cegas" aos estabelecimentos. 

Além disso, não existe uma plataforma colaborativa eficiente onde a própria comunidade possa registrar e compartilhar as ofertas encontradas em tempo real. Essa ausência de visibilidade de dados centralizados e colaborativos resulta em um processo decisório primariamente baseado na conveniência geográfica (ir ao mercado mais próximo) em detrimento da economia real. Consequentemente, isso gera perdas financeiras sistêmicas ao longo do mês para as famílias. O sistema atual, por não utilizar tecnologia computacional agregadora focada em *crowdsourcing* (colaboração dos usuários), força o consumidor a gastar tempo e recursos de mobilidade para comparar preços apenas quando já está nas gôndolas dos supermercados. 

### Descrição Geral da Proposta

A proposta consiste no desenvolvimento de uma plataforma móvel colaborativa voltada para a centralização e comparação de preços de itens de supermercado em tempo real. O sistema permite que o próprio consumidor registre e consulte ofertas, transformando o processo de compra — hoje analógico e fragmentado — em uma experiência digital baseada em dados.

#### Ligações com as Estratégias e Objetivos do Negócio:
A solução está diretamente ligada à estratégia de otimização do orçamento doméstico e transparência de mercado. Ao consolidar o valor total de uma lista de compras em diferentes estabelecimentos, a aplicação atende ao objetivo de reduzir a ineficiência financeira das famílias, combatendo a assimetria de informação entre varejistas e consumidores.

### Processo 1 – CADASTRO COLABORATIVO DE PREÇO, PRODUTO E LOCAL.

#### Cenário Atual
![Processo 1 - Cenário Atual](img/DiagramaProcessoDivulgacaoDePreco.png)

#### Melhoria
![Processo 1 - Melhoria](img/DiagramaProcessoCadastroColaborativo.png)

### Processo 2 – VISUALIZAÇÃO E CONSULTA DE PREÇO POR PRODUTO

#### Cenário Atual
![Processo 2 - Cenário Atual](img/DiagramaProcessoVisualizacaoManual.png)

#### Melhoria
![Processo 2 - Melhoria](img/DiagramaProcessoVisualizacaoItem.png)

---

## Indicadores de Desempenho

Os indicadores abaixo permitem monitorar a eficiência da plataforma em atingir seus objetivos de economia e engajamento colaborativo. As métricas utilizam dados que estarão presentes na estrutura de dados da aplicação (preços, datas e usuários).

| Indicador | Objetivos | Descrição | Cálculo | Fonte dados | Perspectiva |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Economia Média por Lista** | Auxiliar o usuário na identificação da melhor opção financeira. | Mede a diferença percentual entre a lista total mais cara e a mais barata cadastrada. | ((Lista Max - Lista Min) / Lista Max) * 100 | db.json (Listas e Preços) | Financeira / Cliente |
| **Índice de Atualização** | Garantir que os preços exibidos não estejam obsoletos. | Percentual de preços na base de dados atualizados nos últimos 7 dias. | (Preços Atualizados < 7 dias / Total de Preços) * 100 | db.json (Tabela de Preços) | Processos Internos |
| **Densidade de Ofertas** | Garantir que o usuário encontre mercados próximos em sua localidade. | Quantidade média de mercados com preços ativos em um raio de 5km do usuário. | Contagem de Mercados com Preços por Localização | db.json (Mercados e Preços) | Cliente |
| **Taxa de Novos Cadastros** | Medir a expansão e o crescimento da base de dados. | Monitora o volume de novos produtos e estabelecimentos registrados pela comunidade mensalmente (RF-012). | Soma de novos IDs (Produtos + Lojas) / Mês | db.json (Produtos e Lojas) | Aprendizado e Crescimento |
| **Engajamento Colaborativo** |Validar o índice de colaraboração da plataforma (RP-03). | Porcentagem de usuários ativos que realizaram ao menos uma contribuição (preço ou cadastro) no mês. | (Usuários Colaboradores / Total de Usuários Ativos) * 100 | db.json (Usuários e Preços) | Cliente / Processos |

---

# Requisitos

Este documento detalha o escopo do projeto, apresentando os requisitos funcionais, não funcionais e as restrições de desenvolvimento, utilizando a técnica MoSCoW para garantir a entrega do **Produto Mínimo Viável (MVP)**.


### Técnica de Priorização: Método MoSCoW

Para este projeto, aplicamos o método **MoSCoW**, que permite classificar os requisitos de forma objetiva com base no valor de negócio e nos prazos acadêmicos:

* **Must Have (Tenho que fazer):** Funcionalidades vitais para o funcionamento básico.
* **Should Have (Devo fazer):** Requisitos importantes, mas não críticos para a primeira versão.
* **Could Have (Poderia fazer):** Funcionalidades desejáveis que aumentam o valor, mas podem ser adiadas.
* **Won't Have (Não farei agora):** Funcionalidades fora do escopo deste ciclo.

### Por que essa técnica foi escolhida?
A escolha do MoSCoW justifica-se pela **Restrição de Tempo** (entrega até o final do semestre) e pela **Restrição Tecnológica** (uso de JSON Server). Ao categorizar os requisitos, a equipe foca esforços no que é essencial para a comparação de preços e alimentação colaborativa da base de dados, garantindo que o núcleo do sistema esteja operacional mesmo que funcionalidades de conveniência fiquem para um segundo momento.


## Requisitos Funcionais

| ID | Descrição do Requisito | Prioridade |
| :--- | :--- | :--- |
| RF-001 | O sistema deve permitir o cadastro de usuários. | **ALTA** (Must Have) |
| RF-002 | O sistema deve permitir login com autenticação segura. | **ALTA** (Must Have) |
| RF-003 | O sistema deve permitir que o usuário recupere sua senha de acesso. | **ALTA** (Must Have) |
| RF-004 | O sistema deve permitir que o usuário registre um valor, vinculado ao produto e estabelecimento. | **ALTA** (Must Have) |
| RF-005 | O sistema deve disponibilizar busca textual por produtos ou estabelecimentos. | **ALTA** (Must Have) |
| RF-006 | O sistema deve gerar um ranking comparativo de preços para um produto específico, ordenado de forma crescente (do menor para o maior). | **ALTA** (Must Have) |
| RF-007 | O sistema deve permitir que o usuário gerencie as listas de produtos, com opções de inclusão, exclusão e edição. | **ALTA** (Must Have) |
| RF-008 | O sistema deve calcular o valor subtotal de cada item com base na sua quantidade, além de exibir o total geral da lista para fins de comparação. | **ALTA** (Must Have) |
| RF-009 | O sistema deve agrupar visualmente os produtos por estabelecimento, facilitando a visualização por local. | **ALTA** (Must Have) |
| RF-010 | O sistema deve registrar a localização do usuário (via GPS ou entrada manual) para filtrar resultados por raio de distância. | **ALTA** (Must Have) |
| RF-011 | O sistema deve ocultar ou excluir automaticamente da listagem preços de produtos cadastrados há mais de 15 dias. | **ALTA** (Must Have) |
| RF-012 | O sistema deve permitir o cadastro de novos produtos (com foto e categoria) e novos estabelecimentos (com endereço e nome) pelos usuários. | **ALTA** (Must Have) |
| RF-013 | O sistema deve gerar gráficos de histórico de preços, permitindo que o usuário visualize a inflação ou deflação de um produto ao longo do tempo. | **MÉDIA** (Should Have) |
| RF-014 | O sistema deve permitir que o usuário edite os seus dados de cadastro. | **MÉDIA** (Should Have) |
| RF-015 | O sistema deve permitir a exclusão definitiva da conta do usuário e de seus dados sensíveis, conforme a LGPD. | **MÉDIA** (Should Have) |
| RF-016 | O sistema deve oferecer filtros avançados como por categorias de produtos (ex: limpeza, açougue) e tipos de estabelecimento (ex: atacado, varejo). | **MÉDIA** (Should Have) |
| RF-017 | O sistema deve exibir a ficha técnica do produto, contendo imagem, marca e o preços nos estabelecimentos. | **MÉDIA** (Should Have) |
| RF-018 | O sistema deve exibir o perfil do supermercado com endereço completo, horário de funcionamento (se disponível) e distância em km. | **MÉDIA** (Should Have) |
| RF-019 | O sistema deve permitir o redirecionamento para aplicativos de navegação externos (Google Maps, Waze). | **BAIXA** (Could Have) |
| RF-020 | O sistema deve gerar um link ou imagem compartilhável da lista de produtos ou de uma oferta específica, permitindo o envio para redes sociais e aplicativos de mensagem. | **BAIXA** (Could Have) |
| RF-021 | O sistema deve disponibilizar um modo de desenvolvedor (Dev Mode) oculto dos usuários finais, ativado via variável de ambiente, contendo uma tela para visualização de cadastros e validação de testes em memória. | **MÉDIA** (Should Have) |


## Requisitos Não Funcionais

| ID | Descrição do Requisito | Prioridade |
| :--- | :--- | :--- |
| RNF-001 | O aplicativo deve ser desenvolvido em arquitetura híbrida (iOS/Android) utilizando o framework React Native. | **ALTA** (Must Have) |
| RNF-002 | O sistema deve garantir a privacidade dos dados de geolocalização, solicitando permissão explícita apenas durante o uso e tratando a ausência de sinal sem interrupção do app. | **ALTA** (Must Have) |
| RNF-003 | O sistema deve estar em conformidade com a Lei Geral de Proteção de Dados (LGPD). | **ALTA** (Must Have) |
| RNF-004 | O sistema deve permitir a criptografia dos dados sensíveis. | **ALTA** (Must Have) |
| RNF-005 | A interface gráfica deve seguir heurísticas de acessibilidade (tamanho de fonte e alto contraste). | **MÉDIA** (Should Have) |
| RNF-006 | O sistema deve processar as interações e renderizar as telas em um tempo máximo de 3 segundos. | **BAIXA** (Could Have) |


## Restrições

| ID | Restrição |
| :--- | :--- |
| RP-01 | O projeto deverá ser entregue e estar em pleno estado de operação até o encerramento do semestre letivo vigente. |
| RP-02 | O sistema não possuirá um módulo de backend real, sendo esta concentrada na camada de frontend (Mobile). A persistência de dados será realizada estritamente via JSON Server, utilizando um arquivo db.json local |
| RP-03 | A aplicação operará estritamente com dados colaborativos, sem integração com APIs reais de supermercados. |

---

## Diagrama de Casos de Uso
<img width="834" height="891" alt="Caso de Uso - ShopSmart" src="https://github.com/user-attachments/assets/b6bf6b3a-82cc-4f83-a551-2accc2ce3285" />

---

## Matriz de Rastreabilidade
A Matriz de Rastreabilidade de Requisitos do projeto ShopSmart foi estruturada sob uma perspectiva bidirecional (cruzada). Esta abordagem garante a rastreabilidade vertical, permitindo o mapeamento da origem de cada funcionalidade a partir das Personas e Histórias de Usuário, e a rastreabilidade horizontal, que evidencia as interdependências lógicas entre os próprios requisitos e componentes do sistema.

Para otimizar a legibilidade da matriz e evitar redundâncias visuais, os seguintes itens foram definidos como premissas sistêmicas, aplicando-se integralmente a todos os Requisitos Funcionais (RF-001 a RF-021) e Casos de Uso (UC-01 a UC-07):
* RNF-001 (React Native): Por se tratar da base tecnológica de toda a interface e lógica de negócio (arquitetura híbrida), sua aplicação é implícita em todos os módulos do sistema.
* RP-02 (JSON Server): Como método centralizado de persistência de dados (arquivo db.json), esta restrição impacta todas as operações de criação, leitura e atualização de informações da plataforma.

Dessa forma, a rastreabilidade desses itens é tratada como implícita, permitindo que a matriz bidirecional foque nas conexões específicas de valor de negócio e regras de fluxo de cada módulo.

<img width="1638" height="692" alt="Matriz de Rastreabilidade" src="./img/MatrizRastreabilidade.png" />

---

# Gerenciamento de Projeto

De acordo com o PMBoK v6 as dez áreas que constituem os pilares para gerenciar projetos, e que caracterizam a multidisciplinaridade envolvida, são: Integração, Escopo, Cronograma (Tempo), Custos, Qualidade, Recursos, Comunicações, Riscos, Aquisições, Partes Interessadas. Para desenvolver projetos um profissional deve se preocupar em gerenciar todas essas dez áreas. Elas se complementam e se relacionam, de tal forma que não se deve apenas examinar uma área de forma estanque. É preciso considerar, por exemplo, que as áreas de Escopo, Cronograma e Custos estão muito relacionadas. Assim, se eu amplio o escopo de um projeto eu posso afetar seu cronograma e seus custos.

## Gerenciamento de Tempo

Abaixo, apresenta-se o Cronograma de Atividades estruturado sob o modelo de Gráfico de Gantt. Este detalhamento visual permite o acompanhamento das etapas do projeto, definindo claramente as durações, as janelas temporais de execução e a sequência lógica das entregas, conforme os princípios de Gerenciamento de Cronograma do PMBOK

<p align="center"> <img src="./img/GerenciamentoTempo.png" alt="Gerenciamento de tempo"> </p>

## Gerenciamento de Equipe

O gerenciamento adequado de tarefas contribuirá para que o projeto alcance altos níveis de produtividade. Foi utilizada a ferramenta **GitHub Projects** para a gestão da equipe e distribuição das tarefas através de um quadro Kanban. A comunicação ocorre via WhatsApp e reuniões semanais pelo Microsoft Teams.

### Equipe
<p align="center"> <img src="./img/DivisaoEquipes.png" alt="Equipe"> </p>

### Gerenciamento
<p align="center"> <img src="./img/QuadroKanban.png" alt="Kanban"> </p>

<a href="https://github.com/orgs/ICEI-PUC-Minas-PMV-ADS/projects/2605">Acesse o Kanban</a>

## Gestão de Orçamento

O processo de determinar o orçamento do projeto é uma tarefa que depende, além dos produtos (saídas) dos processos anteriores do gerenciamento de custos, também de produtos oferecidos por outros processos de gerenciamento, como o escopo e o tempo.

<p align="center"> <img src="./img/TabelaGestaoOrcamento.png" alt="Gestão de orçamento"> </p>
