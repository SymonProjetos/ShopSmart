import db from './../db.json';

// Exportação individual de cada tabela do banco de dados
export const USUARIOS = db.usuarios;
export const CATEGORIAS = db.categorias;
export const ESTABELECIMENTOS = db.estabelecimentos;
export const PRODUTOS = db.produtos;
export const PRECOS = db.precos;
export const LISTAS = db.listas;
// Exportação de um objeto único contendo todo o banco, se necessário
/*export default {
    USUARIOS,
    CATEGORIAS,
    ESTABELECIMENTOS,
    PRODUTOS,
    PRECOS,
    LISTAS,
    ITENS_LISTA
};*/

// Mapeamento dos itens da lista para incluir informações do produto
export const ITENS_LISTA = db.itens_lista.map((item) => {
  const produtoInfo = db.produtos.find((p) => p.id === item.produto_id);
  const precoInfo = db.precos.find((p) => p.produto_id === item.produto_id);

  return {
    ...item,
    nome: produtoInfo?.nome || 'Produto não encontrado',
    marca: produtoInfo?.marca || '',
    imagem: produtoInfo?.imagem_url || '',
    valor: precoInfo ? precoInfo.valor.toFixed(2).replace('.', ',') : '0,00',
    quantidade: item.quantidade || 0,
  };
});
