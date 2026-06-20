import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  FlatList,
  TouchableOpacity,
  Image,
  SafeAreaView,
  Modal,
  ActivityIndicator,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { styles } from './SearchScreen.styles';
import { brandColors } from '../../theme/brand';
import { apiGet } from '../../services/api/apiAxios';
import { getRecentlyViewed } from '../../services/RecentlyViewed/RecentlyViewedService';

const TIPO_LABEL = {
  todos: 'Todos',
  produto: 'Produtos',
  estabelecimento: 'Estabelecimentos',
};

export default function SearchScreen({ navigation }) {
  const insets = useSafeAreaInsets();

  const [produtos, setProdutos] = useState([]);
  const [estabelecimentos, setEstabelecimentos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [precos, setPrecos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [recentlyViewed, setRecentlyViewed] = useState([]);

  const [searchText, setSearchText] = useState('');
  const [recentSearches, setRecentSearches] = useState([]);

  const [sortOrder, setSortOrder] = useState(null);
  const [filtroCategoriaId, setFiltroCategoriaId] = useState(null);
  const [filtroTipo, setFiltroTipo] = useState('todos');

  const [tempCategoriaId, setTempCategoriaId] = useState(null);
  const [tempTipo, setTempTipo] = useState('todos');

  const [modalOrganizarVisivel, setModalOrganizarVisivel] = useState(false);
  const [modalFiltrosVisivel, setModalFiltrosVisivel] = useState(false);

  useEffect(() => {
    const carregarDados = async () => {
      setLoading(true);
      try {
        const [categoriasResp, produtosResp, estabelecimentosResp, precosResp] = await Promise.all([
          apiGet('/categorias'),
          apiGet('/produtos'),
          apiGet('/estabelecimentos'),
          apiGet('/precos'),
        ]);
        setCategorias(Array.isArray(categoriasResp) ? categoriasResp : []);
        setProdutos(Array.isArray(produtosResp) ? produtosResp : []);
        setEstabelecimentos(Array.isArray(estabelecimentosResp) ? estabelecimentosResp : []);
        setPrecos(Array.isArray(precosResp) ? precosResp : []);
      } catch (error) {
        console.error('Erro ao carregar dados da pesquisa:', error.message);
      } finally {
        setLoading(false);
      }
    };
    carregarDados();
  }, []);

  useFocusEffect(
    useCallback(() => {
      getRecentlyViewed().then(setRecentlyViewed);
    }, []),
  );

  const getPrecoMin = useMemo(() => {
    const mapa = {};
    precos.forEach((p) => {
      const id = p.produtoId ?? p.produto_id;
      if (mapa[id] === undefined || p.valor < mapa[id]) {
        mapa[id] = p.valor;
      }
    });
    return (produtoId) => (mapa[produtoId] !== undefined ? mapa[produtoId] : Infinity);
  }, [precos]);

  const mostrarResultados = searchText.length >= 2;
  const filtroAtivo = filtroCategoriaId !== null || filtroTipo !== 'todos';

  const resultados = useMemo(() => {
    if (!mostrarResultados) return [];

    let items = [];

    if (filtroTipo === 'todos' || filtroTipo === 'produto') {
      let prods = produtos.filter((p) => p.nome.toLowerCase().includes(searchText.toLowerCase()));
      if (filtroCategoriaId) {
        prods = prods.filter(
          (p) => String(p.categoriaId ?? p.categoria_id) === String(filtroCategoriaId),
        );
      }
      items = [...items, ...prods.map((p) => ({ ...p, tipo: 'produto' }))];
    }

    if (filtroTipo === 'todos' || filtroTipo === 'estabelecimento') {
      const estabs = estabelecimentos.filter((e) =>
        e.nome.toLowerCase().includes(searchText.toLowerCase()),
      );
      items = [...items, ...estabs.map((e) => ({ ...e, tipo: 'estabelecimento' }))];
    }

    if (sortOrder === 'az') return [...items].sort((a, b) => a.nome.localeCompare(b.nome));
    if (sortOrder === 'za') return [...items].sort((a, b) => b.nome.localeCompare(a.nome));
    if (sortOrder === 'preco_asc')
      return [...items].sort((a, b) => {
        const pa = a.tipo === 'produto' ? getPrecoMin(a.id) : Infinity;
        const pb = b.tipo === 'produto' ? getPrecoMin(b.id) : Infinity;
        return pa - pb;
      });
    if (sortOrder === 'preco_desc')
      return [...items].sort((a, b) => {
        const pa = a.tipo === 'produto' ? getPrecoMin(a.id) : -Infinity;
        const pb = b.tipo === 'produto' ? getPrecoMin(b.id) : -Infinity;
        return pb - pa;
      });

    return items;
  }, [
    searchText,
    mostrarResultados,
    sortOrder,
    filtroCategoriaId,
    filtroTipo,
    produtos,
    estabelecimentos,
    getPrecoMin,
  ]);

  const recentlyViewedFiltrado = useMemo(() => {
    if (filtroTipo === 'estabelecimento') return [];

    let items = recentlyViewed.filter((item) => {
      if (!filtroCategoriaId) return true;
      return String(item.categoriaId ?? item.categoria_id) === String(filtroCategoriaId);
    });

    if (sortOrder === 'az') return [...items].sort((a, b) => a.nome.localeCompare(b.nome));
    if (sortOrder === 'za') return [...items].sort((a, b) => b.nome.localeCompare(a.nome));
    if (sortOrder === 'preco_asc')
      return [...items].sort((a, b) => getPrecoMin(a.id) - getPrecoMin(b.id));
    if (sortOrder === 'preco_desc')
      return [...items].sort((a, b) => getPrecoMin(b.id) - getPrecoMin(a.id));

    return items;
  }, [filtroTipo, filtroCategoriaId, sortOrder, recentlyViewed, getPrecoMin]);

  const recentSearchesFiltradas = useMemo(() => {
    if (filtroTipo === 'estabelecimento') return recentSearches;

    let items = [...recentSearches];

    if (sortOrder === 'az') return items.sort((a, b) => a.texto.localeCompare(b.texto));
    if (sortOrder === 'za') return items.sort((a, b) => b.texto.localeCompare(a.texto));

    return items;
  }, [recentSearches, sortOrder, filtroTipo]);

  function handleRemoveSearch(id) {
    setRecentSearches((prev) => prev.filter((item) => item.id !== id));
  }

  function salvarPesquisa(texto) {
    const term = texto.trim();
    if (term.length < 2) return;
    setRecentSearches((prev) => {
      const filtered = prev.filter((item) => item.texto.toLowerCase() !== term.toLowerCase());
      return [{ id: Date.now(), texto: term }, ...filtered].slice(0, 8);
    });
  }

  function handlePressSearch(texto) {
    const produtoExato = produtos.find((p) => p.nome.toLowerCase() === texto.toLowerCase());
    const estabExato = estabelecimentos.find((e) => e.nome.toLowerCase() === texto.toLowerCase());

    if (produtoExato) {
      navigation.navigate('ProductDetails', { produtoId: produtoExato.id });
    } else if (estabExato) {
      navigation.navigate('EstablishmentDetails', { estabelecimentoId: estabExato.id });
    } else {
      setSearchText(texto);
    }
  }

  function handleNavigateItem(item) {
    if (item.tipo === 'produto') {
      navigation.navigate('ProductDetails', { produtoId: item.id });
    } else {
      navigation.navigate('EstablishmentDetails', { estabelecimentoId: item.id });
    }
  }

  function abrirModalFiltros() {
    setTempCategoriaId(filtroCategoriaId);
    setTempTipo(filtroTipo);
    setModalFiltrosVisivel(true);
  }

  function aplicarFiltros() {
    setFiltroCategoriaId(tempCategoriaId);
    setFiltroTipo(tempTipo);
    setModalFiltrosVisivel(false);
  }

  function limparFiltros() {
    setTempCategoriaId(null);
    setTempTipo('todos');
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Pesquisa</Text>
        <View style={styles.headerSpacer} />
      </View>

      <View style={styles.body}>
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#ffcf51" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            value={searchText}
            onChangeText={setSearchText}
            placeholder="Pesquise produtos ou estabelecimentos"
            placeholderTextColor={brandColors.textMuted}
            returnKeyType="search"
            onSubmitEditing={() => salvarPesquisa(searchText)}
          />
          {searchText.length > 0 && (
            <TouchableOpacity onPress={() => setSearchText('')}>
              <Ionicons name="close-circle" size={18} color={brandColors.textMuted} />
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.filterRow}>
          <TouchableOpacity
            style={[styles.filterBtn, sortOrder && styles.filterBtnActive]}
            onPress={() => setModalOrganizarVisivel(true)}
          >
            <Ionicons name="swap-vertical-outline" size={15} color={'#7c7c7c'} />
            <Text style={[styles.filterBtnText, sortOrder && styles.filterBtnTextActive]}>
              Organizar
            </Text>
            <Ionicons name="chevron-down" size={13} color={'#7c7c7c'} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.filterBtn, filtroAtivo && styles.filterBtnActive]}
            onPress={abrirModalFiltros}
          >
            <Ionicons name="options-outline" size={15} color={'#7c7c7c'} />
            <Text style={[styles.filterBtnText, filtroAtivo && styles.filterBtnTextActive]}>
              {filtroAtivo ? 'Filtros •' : 'Filtros'}
            </Text>
          </TouchableOpacity>
        </View>

        {loading ? (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <ActivityIndicator size="large" color={brandColors.actionPrimary} />
          </View>
        ) : (
          <ScrollView
            showsVerticalScrollIndicator={false}
            bounces={false}
            overScrollMode="never"
            contentContainerStyle={{ paddingBottom: 110 + insets.bottom }}
          >
            {mostrarResultados ? (
              <View style={styles.section}>
                <Text style={styles.sectionLabel}>RESULTADOS</Text>
                {resultados.length === 0 ? (
                  <Text style={styles.emptyText}>Nenhum resultado encontrado.</Text>
                ) : (
                  resultados.map((item) => (
                    <TouchableOpacity
                      key={`${item.tipo}-${item.id}`}
                      style={styles.resultRow}
                      onPress={() => handleNavigateItem(item)}
                    >
                      {item.imagem_url ? (
                        <Image
                          source={{ uri: item.imagem_url }}
                          style={styles.resultImage}
                          resizeMode="contain"
                        />
                      ) : (
                        <View style={[styles.resultImage, styles.resultImagePlaceholder]}>
                          <Ionicons
                            name="storefront-outline"
                            size={24}
                            color={brandColors.textMuted}
                          />
                        </View>
                      )}
                      <View style={styles.resultInfo}>
                        <Text style={styles.resultNome}>{item.nome}</Text>
                        <Text style={styles.resultTipo}>
                          {item.tipo === 'produto' ? 'Produto' : 'Estabelecimento'}
                        </Text>
                      </View>
                      <Ionicons name="chevron-forward" size={18} color={brandColors.borderStrong} />
                    </TouchableOpacity>
                  ))
                )}
              </View>
            ) : (
              <>
                <View style={styles.section}>
                  <Text style={styles.sectionLabel}>VISTO PELA ÚLTIMA VEZ</Text>
                  {recentlyViewedFiltrado.length === 0 ? (
                    <Text style={styles.emptyText}>
                      Nenhum item para exibir com os filtros selecionados.
                    </Text>
                  ) : null}
                  <FlatList
                    data={recentlyViewedFiltrado}
                    keyExtractor={(item) => item.id.toString()}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    bounces={false}
                    overScrollMode="never"
                    contentContainerStyle={styles.recentlyViewedList}
                    renderItem={({ item }) => (
                      <TouchableOpacity
                        style={styles.recentlyViewedItem}
                        onPress={() =>
                          navigation.navigate('ProductDetails', { produtoId: item.id })
                        }
                      >
                        <Image
                          source={{ uri: item.imagem }}
                          style={styles.recentlyViewedImage}
                          resizeMode="contain"
                        />
                      </TouchableOpacity>
                    )}
                  />
                </View>

                <View style={styles.section}>
                  <Text style={styles.sectionLabel}>PESQUISAS RECENTES</Text>
                  {recentSearchesFiltradas.length === 0 ? (
                    <Text style={styles.emptyText}>Nenhuma pesquisa recente.</Text>
                  ) : (
                    recentSearchesFiltradas.map((item, index) => (
                      <View key={item.id}>
                        <TouchableOpacity
                          style={styles.recentSearchRow}
                          onPress={() => handlePressSearch(item.texto)}
                        >
                          <Text style={styles.recentSearchText}>{item.texto}</Text>
                          <TouchableOpacity onPress={() => handleRemoveSearch(item.id)}>
                            <Ionicons
                              name="close-circle"
                              size={18}
                              color={brandColors.borderStrong}
                            />
                          </TouchableOpacity>
                        </TouchableOpacity>
                        {index < recentSearchesFiltradas.length - 1 && (
                          <View style={styles.separator} />
                        )}
                      </View>
                    ))
                  )}
                </View>
              </>
            )}
          </ScrollView>
        )}
      </View>

      <Modal
        visible={modalOrganizarVisivel}
        transparent
        animationType="slide"
        onRequestClose={() => setModalOrganizarVisivel(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setModalOrganizarVisivel(false)}
        >
          <TouchableOpacity activeOpacity={1} onPress={() => {}}>
            <View style={styles.modalCard}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Organizar</Text>
                <TouchableOpacity onPress={() => setModalOrganizarVisivel(false)}>
                  <Ionicons name="close" size={22} color={brandColors.textPrimary} />
                </TouchableOpacity>
              </View>

              {[
                { label: 'Padrão', value: null },
                { label: 'A → Z', value: 'az' },
                { label: 'Z → A', value: 'za' },
                { label: 'Menor preço', value: 'preco_asc' },
                { label: 'Maior preço', value: 'preco_desc' },
              ].map((opcao) => (
                <TouchableOpacity
                  key={String(opcao.value)}
                  style={styles.optionRow}
                  onPress={() => {
                    setSortOrder(opcao.value);
                    setModalOrganizarVisivel(false);
                  }}
                >
                  <View style={[styles.radio, sortOrder === opcao.value && styles.radioActive]}>
                    {sortOrder === opcao.value && <View style={styles.radioDot} />}
                  </View>
                  <Text style={styles.optionText}>{opcao.label}</Text>
                  {sortOrder === opcao.value && (
                    <Ionicons name="checkmark" size={18} color={brandColors.actionPrimary} />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>

      <Modal
        visible={modalFiltrosVisivel}
        transparent
        animationType="slide"
        onRequestClose={() => setModalFiltrosVisivel(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setModalFiltrosVisivel(false)}
        >
          <TouchableOpacity activeOpacity={1} onPress={() => {}}>
            <View style={styles.modalCard}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Filtros</Text>
                <TouchableOpacity onPress={() => setModalFiltrosVisivel(false)}>
                  <Ionicons name="close" size={22} color={brandColors.textPrimary} />
                </TouchableOpacity>
              </View>

              <Text style={styles.filterGroupLabel}>Tipo</Text>
              <View style={styles.chipRow}>
                {['todos', 'produto', 'estabelecimento'].map((tipo) => (
                  <TouchableOpacity
                    key={tipo}
                    style={[styles.chip, tempTipo === tipo && styles.chipActive]}
                    onPress={() => setTempTipo(tipo)}
                  >
                    <Text style={[styles.chipText, tempTipo === tipo && styles.chipTextActive]}>
                      {TIPO_LABEL[tipo]}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.filterGroupLabel}>Categoria</Text>
              <View style={styles.chipRow}>
                {categorias.map((cat) => (
                  <TouchableOpacity
                    key={cat.id}
                    style={[styles.chip, tempCategoriaId === cat.id && styles.chipActive]}
                    onPress={() => setTempCategoriaId(tempCategoriaId === cat.id ? null : cat.id)}
                  >
                    <Text
                      style={[styles.chipText, tempCategoriaId === cat.id && styles.chipTextActive]}
                    >
                      {cat.nome}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <View style={styles.modalActions}>
                <TouchableOpacity style={styles.btnSecondary} onPress={limparFiltros}>
                  <Text style={styles.btnSecondaryText}>Limpar</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.btnPrimary} onPress={aplicarFiltros}>
                  <Text style={styles.btnPrimaryText}>Aplicar</Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
}
