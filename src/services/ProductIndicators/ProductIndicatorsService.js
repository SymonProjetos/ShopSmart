import { apiGet } from '../api/apiAxios';

export const getProductIndicatorsData = async (produtoId, filtro) => {
  try {
    if (!produtoId || produtoId === 'undefined') return null;

    const [produto, precos] = await Promise.all([
      apiGet(`/660/produtos/${produtoId}`),
      apiGet(`/660/precos?produtoId=${produtoId}&_expand=estabelecimento`),
    ]);

    if (!produto || precos.length === 0) return null;

    const filtrosDias = { '7 dias': 7, '30 dias': 30, '6 meses': 180, '1 ano': 365 };
    const limiteDias = filtrosDias[filtro] || 180;
    const HOJE = new Date();

    const precosFiltrados = precos.filter(
      (p) => HOJE - new Date(p.data_registro) <= limiteDias * 24 * 60 * 60 * 1000,
    );

    // Se não houver preços no período, retornamos apenas o produto e arrays vazios
    if (precosFiltrados.length === 0) {
      return {
        produto,
        rankingPrecos: [],
        metricas: {
          melhorPreco: 0,
          tendencia: 0,
          isPositiva: true,
        },
        historico: {
          labels: ['N/A', 'N/A'],
          datasets: [{ data: [0, 0] }],
        },
      };
    }

    const rankingOrdenado = [...precosFiltrados]
      .sort((a, b) => a.valor - b.valor)
      .map((p) => {
        const dataReg = new Date(p.data_registro);
        const dias = Math.floor((HOJE - dataReg) / (1000 * 60 * 60 * 24));
        const tempo = dias === 0 ? 'Hoje' : `Há ${dias} d`;
        return { ...p, tempoPostagem: tempo };
      });

    const menorPreco = rankingOrdenado[0]?.valor || 0;
    const soma = precosFiltrados.reduce((acc, curr) => acc + curr.valor, 0);
    const precoMedio = soma / precosFiltrados.length;

    const precosAgrupados = {};
    precosFiltrados.forEach((p) => {
      const data = new Date(p.data_registro);
      const key = data.toISOString().split('T')[0];
      if (!precosAgrupados[key]) precosAgrupados[key] = [];
      precosAgrupados[key].push(p.valor);
    });

    const diasOrdenados = Object.keys(precosAgrupados).sort((a, b) => new Date(a) - new Date(b));

    let labels = [];
    let dataGrafico = [];

    diasOrdenados.forEach((dia) => {
      const valores = precosAgrupados[dia];
      const mediaDia = valores.reduce((acc, v) => acc + v, 0) / valores.length;

      const partes = dia.split('-');
      labels.push(`${partes[2]}/${partes[1]}`);
      dataGrafico.push(parseFloat(mediaDia.toFixed(2)));
    });

    if (labels.length === 1) {
      labels.push(labels[0]);
      dataGrafico.push(dataGrafico[0]);
    } else if (labels.length === 0) {
      labels = ['N/A', 'N/A'];
      dataGrafico = [0, 0];
    } else if (labels.length > 6) {
      const step = Math.ceil(labels.length / 6);
      const novasLabels = [];
      const novosDados = [];
      for (let i = 0; i < labels.length; i += step) {
        novasLabels.push(labels[i]);
        novosDados.push(dataGrafico[i]);
      }
      if (novasLabels[novasLabels.length - 1] !== labels[labels.length - 1]) {
        novasLabels[novasLabels.length - 1] = labels[labels.length - 1];
        novosDados[novosDados.length - 1] = dataGrafico[dataGrafico.length - 1];
      }
      labels = novasLabels;
      dataGrafico = novosDados;
    }

    return {
      produto,
      rankingPrecos: rankingOrdenado,
      metricas: {
        melhorPreco: menorPreco,
        tendencia: Math.abs(((1 - menorPreco / precoMedio) * 100).toFixed(1)),
        isPositiva: menorPreco <= precoMedio,
      },
      historico: {
        labels,
        datasets: [{ data: dataGrafico }],
      },
    };
  } catch (error) {
    console.error('Erro no ProductIndicatorsService:', error.message);
    throw error;
  }
};
