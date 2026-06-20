import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  Modal,
  Share,
  StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { styles } from './ListDetailsScreen.styles';
import { apiGet, apiPatch, apiDelete } from '../../services/api/apiAxios';

export default function ListDetailsScreen({ route }) {
  const { idLista, nomeLista } = route.params || {};
  const navigation = useNavigation();

  const insets = useSafeAreaInsets();

  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [salvando, setSalvando] = useState(false);

  const [modalVisible, setModalVisible] = useState(false);
  const [itemParaExcluir, setItemParaExcluir] = useState(null);

  useEffect(() => {
    const carregarDetalhesDaLista = async () => {
      setLoading(true);
      try {
        const [itensResp, produtosResp, precosResp] = await Promise.all([
          apiGet('/itens_lista'),
          apiGet('/produtos'),
          apiGet('/precos'),
        ]);

        const todosItens = itensResp?.data || itensResp || [];
        const produtosData = produtosResp?.data || produtosResp || [];
        const precosData = precosResp?.data || precosResp || [];

        const itensData = todosItens.filter(
          (item) => String(item.lista_id || item.listaId) === String(idLista),
        );

        const dicionarioProdutos = {};
        if (Array.isArray(produtosData)) {
          produtosData.forEach((p) => {
            dicionarioProdutos[String(p.id)] = p;
          });
        }

        const dicionarioPrecos = {};
        if (Array.isArray(precosData)) {
          precosData.forEach((preco) => {
            const idDoProduto = String(preco.produto_id || preco.produtoId || preco.id);
            const valorDoPreco = Number(preco.valor || 0);
            if (idDoProduto && valorDoPreco > 0) {
              if (!dicionarioPrecos[idDoProduto] || valorDoPreco < dicionarioPrecos[idDoProduto]) {
                dicionarioPrecos[idDoProduto] = valorDoPreco;
              }
            }
          });
        }

        const itensCompletos = Array.isArray(itensData)
          ? itensData.map((item) => {
              const idProd = String(item.produto_id || item.produtoId);
              const infoProduto = dicionarioProdutos[idProd] || {};

              return {
                ...item,
                nome: infoProduto.nome || 'Produto não encontrado',
                marca: infoProduto.marca || '',
                imagem: infoProduto.imagem_url || '',
                valor: dicionarioPrecos[idProd] || 0,
                quantidade: Number(item.quantidade || item.qtde || 1),
              };
            })
          : [];

        setProdutos(itensCompletos);
      } catch (error) {
        console.error('Erro ao carregar detalhes da lista:', error);
      } finally {
        setLoading(false);
      }
    };

    if (idLista) {
      carregarDetalhesDaLista();
    }
  }, [idLista]);

  const handleOpenProductDetails = (produto) => {
    const idDoProdutoReal = produto.produto_id || produto.produtoId;
    navigation.navigate('ProductDetails', { produtoId: idDoProdutoReal });
  };

  const alterarQuantidade = (idDoItemNaLista, operacao) => {
    setProdutos((prev) =>
      prev.map((item) => {
        if (item.id === idDoItemNaLista) {
          const novaQtd =
            operacao === 'soma' ? item.quantidade + 1 : Math.max(1, item.quantidade - 1);
          return { ...item, quantidade: novaQtd };
        }
        return item;
      }),
    );
  };

  const removerItem = (idDoItemNaLista) => {
    setItemParaExcluir(idDoItemNaLista);
    setModalVisible(true);
  };

  const confirmarExclusao = async () => {
    if (!itemParaExcluir) return;

    setModalVisible(false);
    setSalvando(true);

    try {
      await apiDelete(`/itens_lista/${itemParaExcluir}`);
      setProdutos((prev) => prev.filter((item) => item.id !== itemParaExcluir));
    } catch (error) {
      console.error('Erro ao remover item:', error);
      alert('Não foi possível remover o produto no momento.');
    } finally {
      setSalvando(false);
      setItemParaExcluir(null);
    }
  };

  const handleShareList = async () => {
    try {
      if (!nomeLista) return;

      const quantidadeItens = produtos.length;
      const totalTexto = calcularTotalGeral();
      const linkDinamico = `https://shopsmart.com/lista/${idLista}`;
      const tituloDinamico = `ShopSmart: ${nomeLista}`;

      const mensagem = `Olha a minha lista "${nomeLista}" no ShopSmart! 🛒\nContém ${quantidadeItens} itens e o total deu R$ ${totalTexto}.\n\nVeja a lista completa aqui: ${linkDinamico}`;

      await Share.share({
        message: mensagem,
        url: linkDinamico,
        title: tituloDinamico,
      });
    } catch (error) {
      alert('Não foi possível compartilhar a lista no momento.');
      console.error(error.message);
    }
  };

  const calcularTotalGeral = () => {
    const total = produtos.reduce((acc, item) => {
      const valorNumerico = Number(item.valor || 0);
      return acc + valorNumerico * item.quantidade;
    }, 0);
    return total.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  const handleBack = () => {
    navigation.goBack();
  };

  const handleSave = async () => {
    setSalvando(true);
    try {
      const itensValidos = produtos.filter((item) => item.id && item.id !== 'undefined');

      const promessasDeAtualizacao = itensValidos.map((item) =>
        apiPatch(`/itens_lista/${item.id}`, { quantidade: item.quantidade }),
      );

      const respostas = await Promise.all(promessasDeAtualizacao);

      console.log('Salvos com sucesso no banco:', respostas.length, 'itens.');

      setTimeout(() => {
        navigation.goBack();
      }, 500);
    } catch (error) {
      console.error('Erro ao salvar alterações no banco:', error);
      alert('Não foi possível salvar as alterações. Verifique o terminal.');
    } finally {
      setTimeout(() => setSalvando(false), 500);
    }
  };

  const renderItem = ({ item }) => {
    const valorUnitario = Number(item.valor || 0);
    const subtotalItem = (valorUnitario * item.quantidade).toLocaleString('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

    return (
      <TouchableOpacity style={styles.itemCard} onPress={() => handleOpenProductDetails(item)}>
        <TouchableOpacity
          style={styles.botaoLixeira}
          onPress={() => removerItem(item.id)}
          disabled={salvando}
        >
          <Ionicons name="trash-outline" size={20} color="#c52828" />
        </TouchableOpacity>

        <View style={styles.cardContent}>
          <Image source={{ uri: item.imagem }} style={styles.fotoProduto} resizeMode="contain" />
          <View style={styles.infoContainer}>
            <Text style={styles.itemNome} numberOfLines={2}>
              {item.nome}
            </Text>
            <Text style={styles.itemMarca}>{item.marca}</Text>
            <Text style={styles.itemValor}>R$ {subtotalItem}</Text>
          </View>
        </View>

        <View style={styles.selectorQuantidade}>
          <TouchableOpacity onPress={() => alterarQuantidade(item.id, 'sub')} disabled={salvando}>
            <Ionicons name="remove" size={20} color="#000" />
          </TouchableOpacity>
          <Text style={styles.qtdTexto}>{item.quantidade}</Text>
          <TouchableOpacity onPress={() => alterarQuantidade(item.id, 'soma')} disabled={salvando}>
            <Ionicons name="add" size={20} color="#000" />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent={true} />

      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} disabled={salvando}>
          <Ionicons name="chevron-back" size={28} color="#ffcf51" />
        </TouchableOpacity>
        <Text style={styles.titulo}>{nomeLista}</Text>

        <TouchableOpacity onPress={handleShareList} disabled={salvando}>
          <Ionicons name="share-social" size={24} color="#ffcf51" />
        </TouchableOpacity>
      </View>

      <View style={styles.whiteContainer}>
        {loading ? (
          <View style={styles.centerContainer}>
            <ActivityIndicator size="large" color="#fdb959" />
            <Text style={styles.loadingText}>Carregando itens...</Text>
          </View>
        ) : produtos.length === 0 ? (
          // === ESTADO VAZIO IMPLEMENTADO AQUI ===
          <View style={styles.emptyContainer}>
            <Ionicons name="cart-outline" size={100} color="#e0e0e0" style={styles.emptyIcon} />
            <Text style={styles.emptyText}>
              Nenhum item por aqui ainda.{'\n'}Vá para a home ou faça uma pesquisa para começar a
              adicionar!
            </Text>
          </View>
        ) : (
          <FlatList
            data={produtos}
            keyExtractor={(item) => String(item.id)}
            renderItem={renderItem}
            contentContainerStyle={[styles.listContent, { paddingBottom: 140 + insets.bottom }]}
            showsVerticalScrollIndicator={false}
            bounces={false}
            overScrollMode="never"
          />
        )}
      </View>

      {!loading && (
        <View
          style={[
            styles.footerTotal,
            { paddingBottom: insets.bottom > 0 ? insets.bottom + 10 : 25 },
          ]}
        >
          <Text style={styles.totalTexto}>Total: R$ {calcularTotalGeral()}</Text>

          <TouchableOpacity
            style={[styles.saveButton, salvando && { backgroundColor: '#ccc' }]}
            onPress={handleSave}
            disabled={salvando}
          >
            {salvando ? (
              <ActivityIndicator color="#FFF" />
            ) : (
              <Text style={styles.saveButtonText}>Salvar Alterações</Text>
            )}
          </TouchableOpacity>
        </View>
      )}

      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Deseja excluir este item?</Text>

            <View style={styles.modalButtonsRow}>
              <TouchableOpacity style={styles.btnVoltar} onPress={() => setModalVisible(false)}>
                <Text style={styles.txtBtnVoltar}>Voltar</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.btnExcluir} onPress={confirmarExclusao}>
                <Text style={styles.txtBtnExcluir}>Excluir</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
