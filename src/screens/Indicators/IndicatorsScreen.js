import React, { useState, useEffect, useMemo } from 'react';
import { View, Text, ScrollView, SafeAreaView, StatusBar, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ProgressChart } from 'react-native-chart-kit';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { styles } from './IndicatorsScreen.styles';
import { brandColors } from '../../theme/brand';
import { apiGet } from '../../services/api/apiAxios';

const CHART_SIZE = 130;
const CHART_RADIUS = 44;
const CHART_STROKE = 12;
const BAR_MAX_HEIGHT = 110;

export default function IndicatorsScreen({ navigation }) {
  const insets = useSafeAreaInsets();

  const [produtos, setProdutos] = useState([]);
  const [estabelecimentos, setEstabelecimentos] = useState([]);
  const [precos, setPrecos] = useState([]);
  const [listas, setListas] = useState([]);
  const [itensLista, setItensLista] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const carregarDados = async () => {
      setLoading(true);
      try {
        const [produtosResp, estabelecimentosResp, precosResp, listasResp, itensListaResp] =
          await Promise.all([
            apiGet('/produtos'),
            apiGet('/estabelecimentos'),
            apiGet('/precos'),
            apiGet('/listas'),
            apiGet('/itens_lista'),
          ]);
        setProdutos(Array.isArray(produtosResp) ? produtosResp : []);
        setEstabelecimentos(Array.isArray(estabelecimentosResp) ? estabelecimentosResp : []);
        setPrecos(Array.isArray(precosResp) ? precosResp : []);
        setListas(Array.isArray(listasResp) ? listasResp : []);
        setItensLista(Array.isArray(itensListaResp) ? itensListaResp : []);
      } catch (error) {
        console.error('Erro ao carregar dados de indicadores:', error.message);
      } finally {
        setLoading(false);
      }
    };
    carregarDados();
  }, []);

  const insights = useMemo(() => {
    const result = [];
    if (produtos.length === 0 || estabelecimentos.length === 0) return result;

    const totalPossivel = produtos.length * estabelecimentos.length;
    const cobertura = Math.round((precos.length / totalPossivel) * 100);
    if (cobertura === 100) {
      result.push(
        `Todos os ${estabelecimentos.length} estabelecimentos cadastrados possuem preços registrados para todos os ${produtos.length} produtos (cobertura total de ${cobertura}%).`,
      );
    } else {
      const faltando = totalPossivel - precos.length;
      result.push(
        `${cobertura}% dos produtos têm preços registrados. Há ${faltando} combinação(ões) produto-estabelecimento sem preço cadastrado.`,
      );
    }

    const mediaPorEstab = estabelecimentos
      .map((estab) => {
        const precosEstab = precos.filter(
          (p) => (p.estabelecimentoId ?? p.estabelecimento_id) === estab.id,
        );
        if (precosEstab.length === 0) return null;
        const media = precosEstab.reduce((sum, p) => sum + p.valor, 0) / precosEstab.length;
        return { nome: estab.nome, media };
      })
      .filter(Boolean);

    if (mediaPorEstab.length > 1) {
      const maisBarato = [...mediaPorEstab].sort((a, b) => a.media - b.media)[0];
      result.push(
        `${maisBarato.nome} possui a menor média de preços entre os estabelecimentos (R$ ${maisBarato.media.toFixed(2).replace('.', ',')}).`,
      );
    }

    const variacoes = produtos
      .map((produto) => {
        const precosProduto = precos.filter((p) => (p.produtoId ?? p.produto_id) === produto.id);
        if (precosProduto.length < 2) return null;
        const valores = precosProduto.map((p) => p.valor);
        const max = Math.max(...valores);
        const min = Math.min(...valores);
        const diferenca = max - min;
        const percentual = ((diferenca / min) * 100).toFixed(1);
        return { nome: produto.nome, diferenca, percentual };
      })
      .filter(Boolean);

    if (variacoes.length > 0) {
      const maior = [...variacoes].sort((a, b) => b.diferenca - a.diferenca)[0];
      result.push(
        `"${maior.nome}" tem a maior variação de preço entre os estabelecimentos — diferença de R$ ${maior.diferenca.toFixed(2).replace('.', ',')} (${maior.percentual}%).`,
      );
    }

    if (precos.length > 0) {
      const timestamps = precos.map((p) => new Date(p.data_registro).getTime());
      const ultimaAtualizacao = new Date(Math.max(...timestamps));
      const hoje = new Date();
      const diffDias = Math.floor((hoje - ultimaAtualizacao) / (1000 * 60 * 60 * 24));

      if (diffDias < 0) {
        result.push(
          `Há ${precos.length} registros de preço para ${produtos.length} produtos em ${estabelecimentos.length} estabelecimentos. Mantenha os preços atualizados regularmente.`,
        );
      } else if (diffDias > 7) {
        result.push(
          `Os preços foram atualizados há ${diffDias} dias. Recomendamos verificar e atualizar os valores para garantir comparações precisas.`,
        );
      } else {
        result.push(
          `Os preços foram atualizados recentemente (há ${diffDias} dia${diffDias !== 1 ? 's' : ''}). Continue registrando novos preços para manter a plataforma atualizada.`,
        );
      }
    }

    return result;
  }, [produtos, estabelecimentos, precos]);

  const engajamento = useMemo(() => {
    if (listas.length === 0 || produtos.length === 0) return 0;
    return Math.min(itensLista.length / (produtos.length * listas.length), 1);
  }, [listas, produtos, itensLista]);

  const indiceAtualizacao = useMemo(() => {
    if (precos.length === 0) return 0;
    const timestamps = precos.map((p) => new Date(p.data_registro).getTime());
    const ultimaAtualizacao = new Date(Math.max(...timestamps));
    const diffDias = Math.floor((new Date() - ultimaAtualizacao) / (1000 * 60 * 60 * 24));
    return Math.max(0, 1 - diffDias / 30);
  }, [precos]);

  const weeklyData = useMemo(() => {
    const getWeekSunday = (date) => {
      const d = new Date(date);
      d.setHours(0, 0, 0, 0);
      d.setDate(d.getDate() - d.getDay());
      return d.toISOString().split('T')[0];
    };

    const weekCounts = {};
    precos.forEach((p) => {
      const key = getWeekSunday(p.data_registro);
      weekCounts[key] = (weekCounts[key] || 0) + 1;
    });

    const refDate =
      precos.length > 0
        ? new Date(Math.max(...precos.map((p) => new Date(p.data_registro).getTime())))
        : new Date();
    refDate.setHours(0, 0, 0, 0);
    refDate.setDate(refDate.getDate() - refDate.getDay());

    const semanas = [];
    for (let i = 3; i >= 0; i--) {
      const d = new Date(refDate);
      d.setDate(refDate.getDate() - i * 7);
      const key = d.toISOString().split('T')[0];
      semanas.push({
        label: `Semana ${4 - i}`,
        precos: weekCounts[key] || 0,
        estabelecimentos: estabelecimentos.length,
      });
    }
    return semanas;
  }, [precos, estabelecimentos]);

  const barMaxValue = useMemo(
    () => Math.max(...weeklyData.flatMap((d) => [d.precos, d.estabelecimentos]), 1),
    [weeklyData],
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" />
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Dashboard de Indicadores</Text>
          <View style={styles.headerSpacer} />
        </View>
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: '#FFFFFF',
          }}
        >
          <ActivityIndicator size="large" color={'#f3a537'} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Dashboard de Indicadores</Text>
        <View style={styles.headerSpacer} />
      </View>

      <View style={styles.body}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[styles.scrollContent, { paddingBottom: 100 + insets.bottom }]}
          bounces={false}
          overScrollMode="never"
        >
          <View style={styles.kpiContainer}>
            <View style={[styles.kpiRow, { alignItems: 'stretch' }]}>
              <View style={[styles.kpiCard, { justifyContent: 'space-between' }]}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'flex-start',
                    paddingHorizontal: 2,
                    marginBottom: 12,
                  }}
                >
                  <Ionicons
                    name="information-circle-outline"
                    size={16}
                    color="#f3a537"
                    style={{ marginRight: 4, marginTop: 1 }}
                  />
                  <Text style={[styles.kpiTitle, { textAlign: 'left', flex: 1 }]} numberOfLines={2}>
                    Engajamento Colaborativo
                  </Text>
                </View>

                <View style={styles.kpiChartContainer}>
                  <ProgressChart
                    data={{ data: [engajamento] }}
                    width={CHART_SIZE}
                    height={CHART_SIZE}
                    strokeWidth={CHART_STROKE}
                    radius={CHART_RADIUS}
                    hideLegend={true}
                    chartConfig={{
                      backgroundColor: 'transparent',
                      backgroundGradientFrom: '#FFFFFF',
                      backgroundGradientTo: '#FFFFFF',
                      backgroundOpacity: 0.12,
                      color: (opacity = 1) => `rgba(253, 185, 89, ${opacity})`,
                    }}
                  />

                  <View style={[styles.kpiValueOverlay, { zIndex: 3 }]} pointerEvents="none">
                    <Text style={styles.kpiValue}>
                      {(engajamento * 100).toFixed(1).replace('.', ',')}%
                    </Text>
                  </View>
                </View>
                <View style={{ height: 20 }} />
              </View>

              <View style={[styles.kpiCard, { justifyContent: 'space-between' }]}>
                <Text style={[styles.kpiTitle, { textAlign: 'center', marginBottom: 12 }]}>
                  Índice de Atualização
                </Text>

                <View
                  style={{
                    width: CHART_SIZE,
                    height: CHART_SIZE / 2 + 12,
                    overflow: 'hidden',
                    alignItems: 'center',
                    position: 'relative',
                  }}
                >
                  <View
                    style={{
                      width: CHART_SIZE,
                      height: CHART_SIZE,
                      transform: [{ rotate: '-180deg' }],
                    }}
                  >
                    <ProgressChart
                      data={{ data: [indiceAtualizacao * 0.5] }}
                      width={CHART_SIZE}
                      height={CHART_SIZE}
                      strokeWidth={CHART_STROKE}
                      radius={CHART_RADIUS}
                      hideLegend={true}
                      chartConfig={{
                        backgroundColor: 'transparent',
                        backgroundGradientFrom: '#FFFFFF',
                        backgroundGradientTo: '#FFFFFF',
                        backgroundOpacity: 0.12,
                        color: (opacity = 1) => `rgba(255, 207, 81, ${opacity})`,
                      }}
                    />
                  </View>

                  <View
                    style={{
                      position: 'absolute',
                      bottom: 12,
                      left: 0,
                      right: 0,
                      alignItems: 'center',
                    }}
                  >
                    <Text style={styles.kpiValue}>{Math.round(indiceAtualizacao * 100)}%</Text>
                  </View>
                </View>

                <Text
                  style={[
                    styles.kpiDescription,
                    { marginTop: 10, paddingHorizontal: 2, color: '#6d7a84', textAlign: 'center' },
                  ]}
                >
                  Percentual de preços atualizados nos últimos 7 dias.
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Volume Mensal de Cadastros</Text>
            <View style={styles.chartCard}>
              <View style={styles.legendRow}>
                <View style={styles.legendItem}>
                  <View
                    style={[styles.legendDot, { backgroundColor: brandColors.backgroundDark }]}
                  />
                  <Text style={styles.legendText}>Preços</Text>
                </View>
                <View style={styles.legendItem}>
                  <View
                    style={[styles.legendDot, { backgroundColor: brandColors.actionPrimary }]}
                  />
                  <Text style={styles.legendText}>Estabelecimentos</Text>
                </View>
              </View>

              <View style={styles.barsRow}>
                {weeklyData.map((item) => {
                  const precosH = (item.precos / barMaxValue) * BAR_MAX_HEIGHT;
                  const estabH = (item.estabelecimentos / barMaxValue) * BAR_MAX_HEIGHT;
                  return (
                    <View key={item.label} style={styles.barGroup}>
                      <View style={styles.barGroupBars}>
                        <View style={[styles.barColumn, { height: BAR_MAX_HEIGHT }]}>
                          <Text style={styles.barValueText}>{item.precos}</Text>
                          <View
                            style={[
                              styles.bar,
                              { height: precosH, backgroundColor: brandColors.backgroundDark },
                            ]}
                          />
                        </View>
                        <View style={styles.barSpacer} />
                        <View style={[styles.barColumn, { height: BAR_MAX_HEIGHT }]}>
                          <Text style={styles.barValueText}>{item.estabelecimentos}</Text>
                          <View
                            style={[
                              styles.bar,
                              { height: estabH, backgroundColor: brandColors.actionPrimary },
                            ]}
                          />
                        </View>
                      </View>
                      <Text style={styles.barLabel}>{item.label}</Text>
                    </View>
                  );
                })}
              </View>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Insights e Alertas</Text>
            <View style={styles.insightsCard}>
              {insights.length === 0 ? (
                <Text style={[styles.insightText, { opacity: 0.5 }]}>
                  Nenhum insight disponível no momento.
                </Text>
              ) : (
                insights.map((text, index) => (
                  <View
                    key={index}
                    style={[
                      styles.insightRow,
                      index < insights.length - 1 && styles.insightDivider,
                    ]}
                  >
                    <Ionicons
                      name="ellipse"
                      size={7}
                      color={brandColors.actionPrimary}
                      style={styles.insightBullet}
                    />
                    <Text style={styles.insightText}>{text}</Text>
                  </View>
                ))
              )}
            </View>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
