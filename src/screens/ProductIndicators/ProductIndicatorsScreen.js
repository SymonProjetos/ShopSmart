import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  StatusBar,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LineChart } from 'react-native-chart-kit';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { styles } from './ProductIndicatorsScreen.styles';
import { brandColors } from '../../theme/brand';
import { getProductIndicatorsData } from '../../services/ProductIndicators/ProductIndicatorsService';

export default function ProductIndicatorsScreen({ navigation, route }) {
  const insets = useSafeAreaInsets();

  const { width } = useWindowDimensions();
  const contentMaxWidth = 700;
  const actualContentWidth = Math.min(width, contentMaxWidth);
  const chartWidth = actualContentWidth - 60;

  const [produto, setProduto] = useState(null);
  const [rankingPrecos, setRankingPrecos] = useState([]);
  const [historico, setHistorico] = useState(null);
  const [metricas, setMetricas] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filtroTempo, setFiltroTempo] = useState('6 meses');

  const produtoId = route.params?.produtoId;

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const data = await getProductIndicatorsData(produtoId, filtroTempo);
        if (data) {
          setProduto(data.produto);
          setRankingPrecos(data.rankingPrecos);
          setHistorico(data.historico);
          setMetricas(data.metricas);
        }
      } catch (error) {
        console.error('Erro ao carregar indicadores:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [produtoId, filtroTempo]);

  const getBadgeColor = (index) => {
    if (index === 0) return '#1ea35e';
    if (index === 1) return brandColors.actionSecondary || '#ffcf51';
    return '#e53935';
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" />
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: '#FFFFFF',
          }}
        >
          <ActivityIndicator size="large" color={brandColors.actionSecondary || '#ffcf51'} />
        </View>
      </SafeAreaView>
    );
  }

  if (!produto) {
    return (
      <View
        style={[
          styles.safeArea,
          {
            justifyContent: 'center',
            alignItems: 'center',
            paddingTop: insets.top,
            paddingBottom: insets.bottom,
          },
        ]}
      >
        <Text style={{ color: '#FFFFFF', fontWeight: '600' }}>Produto não encontrado.</Text>
        <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: 20 }}>
          <Text style={{ color: brandColors.actionSecondary || '#ffcf51', fontWeight: 'bold' }}>
            Voltar
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  const melhorPreco = rankingPrecos.length > 0 ? rankingPrecos[0].valor : null;

  return (
    <View style={[styles.safeArea, { paddingTop: insets.top, flex: 1 }]}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={28} color="#ffcf51" />
        </TouchableOpacity>
      </View>

      <View style={[styles.body, { flex: 1 }]}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[styles.scrollContent, { alignItems: 'center' }]}
          bounces={false}
          overScrollMode="never"
        >
          <View style={{ width: '100%', maxWidth: contentMaxWidth }}>
            <View style={styles.productHeader}>
              <Image
                source={{ uri: produto.imagem_url }}
                style={styles.productImage}
                resizeMode="contain"
              />
              <View style={styles.productInfo}>
                <Text style={styles.productTitle}>{produto.nome}</Text>
                <Text style={styles.currentPrice}>
                  {melhorPreco !== null ? `R$ ${melhorPreco.toFixed(2).replace('.', ',')}` : '---'}
                </Text>

                <View style={styles.badgeRow}>
                  {metricas && metricas.melhorPreco > 0 ? (
                    <>
                      <View
                        style={[
                          styles.trendBadge,
                          {
                            backgroundColor: metricas.isPositiva
                              ? 'rgba(30, 163, 94, 0.12)'
                              : 'rgba(229, 57, 53, 0.12)',
                          },
                        ]}
                      >
                        <Ionicons
                          name={metricas.isPositiva ? 'caret-down' : 'caret-up'}
                          size={14}
                          color={metricas.isPositiva ? '#1ea35e' : '#e53935'}
                          style={{ marginRight: 2 }}
                        />
                        <Text
                          style={[
                            styles.trendText,
                            {
                              color: metricas.isPositiva ? '#1ea35e' : '#e53935',
                              fontWeight: '700',
                            },
                          ]}
                        >
                          {metricas.isPositiva ? '-' : '+'} {metricas.tendencia}%
                        </Text>
                      </View>
                      <Text style={styles.trendSubtitle}>
                        ({metricas.isPositiva ? 'Deflação no período' : 'Inflação no período'})
                      </Text>
                    </>
                  ) : (
                    <Text style={styles.trendSubtitle}>Sem movimentação no período</Text>
                  )}
                </View>
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Histórico de Preços ({filtroTempo})</Text>
              <View style={styles.chartContainer}>
                <View style={styles.chartWrapper}>
                  {historico &&
                  historico.labels &&
                  historico.datasets &&
                  rankingPrecos.length > 0 ? (
                    <LineChart
                      data={historico}
                      width={chartWidth}
                      height={180}
                      yAxisLabel="R$ "
                      chartConfig={{
                        backgroundColor: '#ffffff',
                        backgroundGradientFrom: '#ffffff',
                        backgroundGradientTo: '#ffffff',
                        decimalPlaces: 2,
                        color: (opacity = 1) => `rgba(9, 30, 45, ${opacity})`,
                        labelColor: (opacity = 1) => `rgba(9, 30, 45, ${opacity})`,
                        propsForDots: {
                          r: '4',
                          strokeWidth: '2',
                          stroke: brandColors.actionSecondary || '#ffcf51',
                        },
                      }}
                      bezier
                      style={styles.lineChartStyle}
                    />
                  ) : (
                    <View style={{ height: 180, justifyContent: 'center', alignItems: 'center' }}>
                      <Text style={{ color: '#091E2D', opacity: 0.5 }}>
                        Sem dados históricos neste período
                      </Text>
                    </View>
                  )}
                </View>

                <View style={styles.filterRow}>
                  {['7 dias', '30 dias', '6 meses', '1 ano'].map((filtro) => (
                    <TouchableOpacity
                      key={filtro}
                      style={[
                        styles.filterButton,
                        filtroTempo === filtro && styles.filterButtonActive,
                      ]}
                      onPress={() => setFiltroTempo(filtro)}
                    >
                      <Text
                        style={[
                          styles.filterText,
                          filtroTempo === filtro && styles.filterTextActive,
                        ]}
                      >
                        {filtro}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Ranking Comparativo de Preços</Text>
              <View style={styles.rankingContainer}>
                {rankingPrecos.length > 0 ? (
                  rankingPrecos.map((item, index) => (
                    <View key={item.id} style={styles.rankingRow}>
                      <View style={styles.rankingNumberBox}>
                        <Text style={styles.rankingNumberText}>#{index + 1}</Text>
                      </View>
                      <Text style={styles.storeName} numberOfLines={1}>
                        {item.estabelecimento.nome}
                      </Text>
                      <View style={[styles.priceBadge, { backgroundColor: getBadgeColor(index) }]}>
                        <Text style={styles.priceBadgeText}>
                          R$ {item.valor.toFixed(2).replace('.', ',')}
                        </Text>
                      </View>
                    </View>
                  ))
                ) : (
                  <View style={{ paddingVertical: 20, alignItems: 'center' }}>
                    <Text style={{ color: '#091e2d', opacity: 0.7 }}>
                      Nenhum preço registrado para {filtroTempo}
                    </Text>
                  </View>
                )}
              </View>
            </View>
          </View>
        </ScrollView>
      </View>

      <View style={{ backgroundColor: '#FFFFFF', height: insets.bottom }} />
    </View>
  );
}
