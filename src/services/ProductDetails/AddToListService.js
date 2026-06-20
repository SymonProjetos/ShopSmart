import { apiPost, apiGet, apiPatch } from '../api/apiAxios';

export const getUserLists = async (userId) => {
  try {
    const response = await apiGet(`/600/listas?userId=${userId}`);
    return Array.isArray(response) ? response : [];
  } catch (error) {
    console.error('Erro ao buscar listas no serviço:', error.message);
    return [];
  }
};

export const addProductToList = async (listaId, produtoId, quantidade) => {
  try {
    const itens = await apiGet(`/itens_lista?lista_id=${listaId}&produto_id=${produtoId}`);
    const itemExistente = Array.isArray(itens) ? itens[0] : itens?.data?.[0];

    if (itemExistente) {
      const novaQtd = Number(itemExistente.quantidade || 1) + Number(quantidade);
      return await apiPatch(`/itens_lista/${itemExistente.id}`, { quantidade: novaQtd });
    } else {
      return await apiPost('/itens_lista', {
        lista_id: String(listaId),
        produto_id: String(produtoId),
        quantidade: Number(quantidade),
      });
    }
  } catch (error) {
    console.error('Erro ao adicionar:', error);
    throw error;
  }
};
