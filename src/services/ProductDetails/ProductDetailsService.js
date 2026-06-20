import { apiGet } from '../api/apiAxios';

import { getCurrentUserLocation, calculateDistance } from '../Location/LocationService';

export const getProductDetails = async (produtoId) => {
  try {
    if (!produtoId || produtoId === 'undefined') return null;

    const [produto, precosComDetalhes, userLocation] = await Promise.all([
      apiGet(`/660/produtos/${produtoId}`),
      apiGet(`/660/precos?produtoId=${produtoId}&_expand=estabelecimento`),
      getCurrentUserLocation(),
    ]);

    if (!produto) return null;

    const HOJE = new Date();
    const MILISEGUNDOS_EM_15_DIAS = 15 * 24 * 60 * 60 * 1000;

    const precosProcessados = precosComDetalhes
      .filter((p) => HOJE - new Date(p.data_registro) <= MILISEGUNDOS_EM_15_DIAS)
      .map((preco) => {
        const dataRegistro = new Date(preco.data_registro);
        const diferencaMilissegundos = HOJE - dataRegistro;
        const diferencaDias = Math.floor(diferencaMilissegundos / (1000 * 60 * 60 * 24));

        let tempoTexto = '';
        if (diferencaDias === 0) tempoTexto = 'Postado hoje';
        else if (diferencaDias === 1) tempoTexto = 'Postado ontem';
        else tempoTexto = `Postado há ${diferencaDias} dias`;

        let distanciaCalculada = 'Indisponível';

        if (userLocation && preco.estabelecimento?.latitude && preco.estabelecimento?.longitude) {
          const distanciaKm = calculateDistance(
            userLocation.latitude,
            userLocation.longitude,
            parseFloat(preco.estabelecimento.latitude),
            parseFloat(preco.estabelecimento.longitude),
          );

          if (distanciaKm !== null) {
            distanciaCalculada = `${distanciaKm.toFixed(1)} km`;
          }
        }

        return {
          ...preco,
          distancia: distanciaCalculada,
          tempoPostagem: tempoTexto,
        };
      });

    const precosOrdenados = precosProcessados.sort((a, b) => a.valor - b.valor);

    return {
      produto: produto,
      melhorPreco: precosOrdenados.length > 0 ? precosOrdenados[0] : null,
      outrasOpcoes: precosOrdenados.length > 0 ? precosOrdenados.slice(1) : [],
    };
  } catch (error) {
    console.error('Erro no ProductDetailsService (Produto):', error.message);
    throw error;
  }
};

export const getEstabelecimentos = async () => {
  try {
    const response = await apiGet('/660/estabelecimentos');
    return Array.isArray(response) ? response : [];
  } catch (error) {
    console.error('Erro ao buscar estabelecimentos:', error.message);
    return [];
  }
};
