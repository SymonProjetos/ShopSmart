import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  StatusBar,
  Share,
} from 'react-native';
import { Ionicons, Entypo, MaterialCommunityIcons } from '@expo/vector-icons';

import { styles } from './ProductDetailsScreen.styles';
import AddToListModal from './Components/AddToList/AddToListModal';
import { getProductDetails } from '../../services/ProductDetails/ProductDetailsService';
import { addRecentlyViewed } from '../../services/RecentlyViewed/RecentlyViewedService';
import { apiPost } from '../../services/api/apiAxios';

export default function ProductDetailsScreen({ navigation, route }) {
  const produtoIdRecebido = route.params?.produtoId;

  const [produto, setProduto] = useState(null);
  const [melhorPreco, setMelhorPreco] = useState(null);
  const [outrasOpcoes, setOutrasOpcoes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [isModalListVisible, setIsModalListVisible] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const dadosProduto = await getProductDetails(produtoIdRecebido);

        if (dadosProduto) {
          setProduto(dadosProduto.produto);
          setMelhorPreco(dadosProduto.melhorPreco);
          setOutrasOpcoes(dadosProduto.outrasOpcoes);
          addRecentlyViewed(dadosProduto.produto);
        }
      } catch (error) {
        console.error('Erro ao carregar os dados da tela:', error);
      } finally {
        setLoading(false);
      }
    };

    if (produtoIdRecebido) {
      fetchData();
    }
  }, [produtoIdRecebido]);

  const handleAddToList = async (listId, listName) => {
    try {
      if (!produto || !produto.id) {
        throw new Error('Produto não carregado.');
      }

      await apiPost('/itens_lista', {
        id: Date.now().toString(),
        listaId: String(listId),
        produtoId: String(produto.id),
        quantidade: quantity,
      });
    } catch (_error) {
      console.error('Erro ao salvar item na lista:', _error);
      alert('Não foi possível adicionar o item à lista. Tente novamente.');
    }
  };

  const handleShare = async () => {
    try {
      if (!produto) return;

      const precoTexto = melhorPreco
        ? `por apenas R$ ${melhorPreco.valor.toFixed(2).replace('.', ',')} no ${melhorPreco.estabelecimento?.nome || 'estabelecimento'}`
        : '';

      const linkDinamico = `https://shopsmart.com/produto/${produto.id}`;
      const tituloDinamico = `ShopSmart: ${produto.nome}`;
      const mensagem = `Olha o que eu encontrei no ShopSmart: ${produto.nome} ${precoTexto}! 🛒\nVeja aqui: ${linkDinamico}`;

      await Share.share({
        message: mensagem,
        url: linkDinamico,
        title: tituloDinamico,
      });
    } catch (_error) {
      alert('Não foi possível compartilhar no momento.');
    }
  };

  const handleGoToEstabelishment = (estabelecimentoId) => {
    navigation.navigate('EstablishmentDetails', { estabelecimentoId });
  };

  if (loading) {
    return (
      <View
        style={[
          styles.container,
          { justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFFFFF' },
        ]}
      >
        <ActivityIndicator size="large" color="#ffcf51" />
      </View>
    );
  }

  if (!produto) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={{ color: '#FFFFFF', fontSize: 16 }}>Produto não encontrado.</Text>
        <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: 20 }}>
          <Text style={{ color: '#f3a537', fontWeight: 'bold' }}>Voltar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent={true} />

      <View style={styles.navHeader}>
        <TouchableOpacity onPress={() => navigation?.goBack()}>
          <Ionicons name="chevron-back" size={28} color="#ffcf51" />
        </TouchableOpacity>

        <View style={{ flexDirection: 'row', gap: 15, alignItems: 'center' }}>
          <TouchableOpacity onPress={handleShare}>
            <Ionicons name="share-social" size={24} color="#ffcf51" />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate('ProductIndicators', { produtoId: produto.id })}
          >
            <Entypo name="bar-graph" size={24} color="#ffcf51" />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.whiteContainer}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          bounces={false}
          overScrollMode="never"
          style={styles.scrollArea}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.headerImageContainer}>
            <Image
              source={{ uri: produto.imagem_url }}
              style={styles.productImage}
              resizeMode="contain"
            />
          </View>

          <View style={styles.contentInfo}>
            <Text style={styles.productTitle}>{produto.nome}</Text>

            {melhorPreco && (
              <>
                <View style={styles.priceHeaderRow}>
                  <View>
                    <Text style={styles.priceText}>
                      R$ {melhorPreco.valor.toFixed(2).replace('.', ',')}
                    </Text>
                    <Text style={{ color: '#ffcf51', fontSize: 12, marginBottom: 5 }}>
                      {melhorPreco.tempoPostagem}
                    </Text>
                  </View>

                  <View style={styles.quantitySelector}>
                    <TouchableOpacity onPress={() => quantity > 1 && setQuantity(quantity - 1)}>
                      <Text style={styles.quantityBtnText}>−</Text>
                    </TouchableOpacity>
                    <Text style={styles.quantityText}>{quantity}</Text>
                    <TouchableOpacity onPress={() => setQuantity(quantity + 1)}>
                      <Text style={styles.quantityBtnText}>+</Text>
                    </TouchableOpacity>
                  </View>
                </View>

                <TouchableOpacity
                  style={styles.storeInfoRow}
                  onPress={() =>
                    melhorPreco.estabelecimento &&
                    handleGoToEstabelishment(melhorPreco.estabelecimento.id)
                  }
                >
                  <View style={styles.infoGroup}>
                    <Text style={styles.label}>Estabelecimento:</Text>
                    <Text style={styles.value}>
                      {melhorPreco.estabelecimento?.nome || 'Não informado'}
                    </Text>
                  </View>
                  <View style={styles.infoGroup}>
                    <Text style={styles.label}>Distância:</Text>
                    <Text style={styles.value}>{melhorPreco.distancia}</Text>
                  </View>
                </TouchableOpacity>
              </>
            )}

            <Text style={styles.sectionTitle}>Descrição do Produto</Text>
            <Text style={styles.descriptionText}>Marca: {produto.marca}.</Text>

            <Text style={styles.sectionTitle}>Outros estabelecimentos:</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              bounces={false}
              overScrollMode="never"
              style={styles.horizontalScroll}
            >
              {outrasOpcoes.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={styles.otherStoreCard}
                  onPress={() =>
                    item.estabelecimento && handleGoToEstabelishment(item.estabelecimento.id)
                  }
                >
                  <Text style={styles.otherStoreName} numberOfLines={2}>
                    {item.estabelecimento?.nome || 'Supermercado'}
                  </Text>
                  <Text style={styles.otherStorePrice}>
                    R$ {item.valor.toFixed(2).replace('.', ',')}
                  </Text>
                  <Text style={{ color: '#AAAAAA', fontSize: 10, marginBottom: 5 }}>
                    {item.tempoPostagem}
                  </Text>
                  <View style={styles.distanceRow}>
                    <MaterialCommunityIcons name="map-marker" size={16} color="#ffcf51" />
                    <Text style={styles.otherStoreDistance}>{item.distancia}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </ScrollView>
      </View>

      {!isModalListVisible && (
        <View style={styles.footer}>
          <TouchableOpacity style={styles.mainButton} onPress={() => setIsModalListVisible(true)}>
            <Text style={styles.mainButtonText}>Adicionar a uma lista</Text>
          </TouchableOpacity>
        </View>
      )}

      <AddToListModal
        visible={isModalListVisible}
        onClose={() => setIsModalListVisible(false)}
        onSelectLista={handleAddToList}
      />
    </View>
  );
}
