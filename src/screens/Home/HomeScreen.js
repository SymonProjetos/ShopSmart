import React, { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import {
  Text,
  View,
  FlatList,
  TouchableOpacity,
  Image,
  SafeAreaView,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuth } from '../../contexts/AuthContext';
import { styles } from './HomeScreen.styles';
import { apiGet } from '../../services/api/apiAxios';

export default function HomeScreen({ navigation }) {
  const { authenticatedUser } = useAuth();
  const Nome = authenticatedUser?.nome ? authenticatedUser.nome.split(' ')[0] : 'Visitante';

  const insets = useSafeAreaInsets();

  const [categoriaAtiva, setCategoriaAtiva] = useState(0);
  const [categorias, setCategorias] = useState([]);
  const [produtos, setProdutos] = useState([]);
  const [mapaPrecos, setMapaPrecos] = useState({});
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      const carregarDados = async () => {
        setLoading(true);
        try {
          const [categoriasResp, produtosResp, precosResp] = await Promise.all([
            apiGet('/categorias'),
            apiGet('/produtos'),
            apiGet('/precos'),
          ]);
          setCategorias(categoriasResp?.data || categoriasResp || []);
          setProdutos(produtosResp?.data || produtosResp || []);
          const precosData = precosResp?.data || precosResp || [];
          const dicionarioPrecos = {};
          const hoje = new Date();
          precosData.forEach((preco) => {
            const idDoProduto = String(preco.produto_id || preco.produtoId || preco.id);
            const valorDoPreco = Number(preco.valor || 0);
            const dataString =
              preco.data_registro || preco.data_postagem || preco.dataCadastro || preco.createdAt;
            let precoValido =
              !dataString || (hoje - new Date(dataString)) / (1000 * 60 * 60 * 24) <= 15;
            if (idDoProduto && valorDoPreco > 0 && precoValido) {
              if (!dicionarioPrecos[idDoProduto] || valorDoPreco < dicionarioPrecos[idDoProduto]) {
                dicionarioPrecos[idDoProduto] = valorDoPreco;
              }
            }
          });
          setMapaPrecos(dicionarioPrecos);
        } catch (error) {
          console.error(error);
        } finally {
          setLoading(false);
        }
      };

      carregarDados();
    }, []),
  );

  const buscarPreco = (id) => {
    const v = mapaPrecos[String(id)];
    return typeof v === 'number' ? v.toFixed(2).replace('.', ',') : '0,00';
  };

  const produtosExibidos = produtos.filter((p) => {
    const preco = mapaPrecos[String(p.id)];
    if (typeof preco !== 'number') return false;
    return (
      categoriaAtiva === 0 || String(p.categoria_id || p.categoriaId) === String(categoriaAtiva)
    );
  });

  return (
    <View style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <StatusBar style="light" />

      <View style={styles.blueBackground} />

      <SafeAreaView style={styles.safeArea}>
        {loading ? (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <ActivityIndicator size="large" color="#fdb959" />
          </View>
        ) : (
          <FlatList
            data={produtosExibidos}
            keyExtractor={(item) => String(item.id)}
            numColumns={2}
            columnWrapperStyle={styles.row}
            bounces={false}
            overScrollMode="never"
            showsVerticalScrollIndicator={false}
            ListHeaderComponent={
              <>
                <View style={styles.header}>
                  <View>
                    <Text style={styles.bemVindo}>Bem-vindo!</Text>
                    <Text style={styles.userName}>{Nome}</Text>
                  </View>
                  <Ionicons name="person-circle" size={50} color="#fdb959" />
                </View>

                <Pressable
                  style={styles.searchBar}
                  onPress={() => navigation.navigate('ProductEstablishmentCreation')}
                >
                  <Text style={styles.searchBarText}>+ Adicionar Produto ou Estabelecimento</Text>
                </Pressable>

                <View style={{ marginTop: 10 }}>
                  <Text style={styles.sectionTitle}>Categorias</Text>
                  <FlatList
                    horizontal
                    data={[{ id: 0, nome: 'Todos' }, ...categorias]}
                    keyExtractor={(item) => String(item.id)}
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.categoriasList}
                    renderItem={({ item }) => (
                      <Pressable
                        onPress={() => setCategoriaAtiva(item.id)}
                        style={[
                          styles.categoriaBadge,
                          categoriaAtiva === item.id && styles.categoriaAtiva,
                        ]}
                      >
                        <Text
                          style={[
                            styles.categoriaText,
                            categoriaAtiva === item.id && styles.categoriaTextAtivo,
                          ]}
                        >
                          {item.nome}
                        </Text>
                      </Pressable>
                    )}
                  />
                  <Text style={styles.sectionTitle}>Ofertas Populares</Text>
                </View>
              </>
            }
            contentContainerStyle={[styles.listPadding, { paddingBottom: 110 + insets.bottom }]}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.produtoCard}
                onPress={() => navigation.navigate('ProductDetails', { produtoId: item.id })}
              >
                <View style={styles.imagemContainer}>
                  <Image
                    source={{ uri: item.imagem_url }}
                    style={styles.produtoImagem}
                    resizeMode="contain"
                  />
                </View>
                <Text style={styles.produtoNome} numberOfLines={1}>
                  {item.nome}
                </Text>
                <Text style={styles.produtoMarca}>{item.marca || 'Sem marca'}</Text>
                <Text style={styles.produtoPreco}>R$ {buscarPreco(item.id)}</Text>
              </TouchableOpacity>
            )}
          />
        )}
      </SafeAreaView>
    </View>
  );
}
