import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StatusBar,
  Modal,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation, useIsFocused } from '@react-navigation/native';
import { styles } from './ListManagementScreen.styles';
import { apiGet, apiPost, apiDelete } from '../../services/api/apiAxios';
import { useAuth } from '../../contexts/AuthContext';

const ListaVazia = () => (
  <View
    style={{
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 40,
      marginTop: 80,
    }}
  >
    <Ionicons name="cart-outline" size={80} color="#BDC3C7" />
    <Text
      style={{
        fontSize: 18,
        fontWeight: '800',
        color: '#091e2d',
        marginTop: 20,
        textAlign: 'center',
      }}
    >
      Você ainda não possui listas.
    </Text>
    <Text style={{ fontSize: 14, color: '#7d8a94', marginTop: 8, textAlign: 'center' }}>
      Clique no "+" abaixo para começar a organizar suas compras!
    </Text>
  </View>
);

export default function ListManagementScreen() {
  const navigation = useNavigation();
  const isFocused = useIsFocused();
  const { authenticatedUser } = useAuth();

  const insets = useSafeAreaInsets();

  const [listas, setListas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const [modalVisible, setModalVisible] = useState(false);
  const [novoNome, setNovoNome] = useState('');
  const [confirmModalVisible, setConfirmModalVisible] = useState(false);
  const [idParaExcluir, setIdParaExcluir] = useState(null);

  const carregarDados = async (pulledToRefresh = false) => {
    if (!pulledToRefresh) setLoading(true);
    else setIsRefreshing(true);

    try {
      const timestamp = new Date().getTime();
      const config = { headers: { 'Cache-Control': 'no-cache' } };

      const userIdLogado = authenticatedUser?.id || 1;

      const [listasResp, itensResp, precosResp] = await Promise.all([
        apiGet(`/listas?userId=${userIdLogado}&_t=${timestamp}&_limit=1000`, config),
        apiGet(`/itens_lista?_t=${timestamp}&_limit=1000`, config),
        apiGet(`/precos?_t=${timestamp}&_limit=1000`, config),
      ]);

      const listasData = listasResp?.data || listasResp || [];
      const itensData = itensResp?.data || itensResp || [];
      const precosData = precosResp?.data || precosResp || [];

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

      const listasProcessadas = listasData.map((lista) => {
        const itensDestaLista = itensData.filter(
          (i) => String(i.lista_id || i.listaId) === String(lista.id),
        );

        const totalCalculado = itensDestaLista.reduce((acc, item) => {
          const idProduto = String(item.produto_id || item.produtoId);
          const precoReal = Number(dicionarioPrecos[idProduto] || 0);
          const qtdReal = Number(item.quantidade || item.qtde || 1);
          return acc + precoReal * qtdReal;
        }, 0);

        return {
          ...lista,
          totalFormatado: totalCalculado.toLocaleString('pt-BR', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }),
        };
      });

      setListas(listasProcessadas);
    } catch (error) {
      console.error('Erro ao carregar listas:', error);
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    if (isFocused) {
      carregarDados();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFocused]);

  const fecharModal = () => {
    setNovoNome('');
    setModalVisible(false);
  };

  const criarNovaLista = async () => {
    if (novoNome.trim() === '') return;
    try {
      const userIdLogado = authenticatedUser?.id || 1;
      const idUnico = Date.now().toString();

      await apiPost('/listas', {
        id: idUnico,
        nome: novoNome,
        userId: userIdLogado,
      });

      fecharModal();
      carregarDados();
    } catch (_error) {
      console.error('Erro ao criar lista:', _error);
      alert('Não foi possível criar a lista.');
    }
  };

  const executarExclusao = async () => {
    try {
      await apiDelete(`/listas/${idParaExcluir}`);
      setConfirmModalVisible(false);
      setIdParaExcluir(null);
      carregarDados();
    } catch (_error) {
      console.error('Erro ao excluir lista:', _error);
      alert('Não foi possível excluir a lista.');
    }
  };

  const duplicarLista = async (listaOriginal) => {
    setLoading(true);
    try {
      const userIdLogado = authenticatedUser?.id || 1;
      const novaListaId = Date.now().toString();

      await apiPost('/listas', {
        id: novaListaId,
        nome: `${listaOriginal.nome} (Cópia)`,
        userId: userIdLogado,
      });

      const timestamp = new Date().getTime();
      const config = { headers: { 'Cache-Control': 'no-cache' } };
      const itensResp = await apiGet(`/itens_lista?_t=${timestamp}&_limit=1000`, config);
      const itensData = itensResp?.data || itensResp || [];

      const itensParaCopiar = itensData.filter(
        (i) => String(i.lista_id || i.listaId) === String(listaOriginal.id),
      );

      if (itensParaCopiar.length > 0) {
        const promises = itensParaCopiar.map((item, index) => {
          const novoItemId = `${Date.now()}-${index}`;
          const { id, lista_id, listaId, ...restoDoItem } = item;

          return apiPost('/itens_lista', {
            ...restoDoItem,
            id: novoItemId,
            lista_id: novaListaId,
            listaId: novaListaId,
          });
        });

        await Promise.all(promises);
      }

      await carregarDados();
    } catch (_error) {
      console.error('Erro ao duplicar lista:', _error);
      alert('Não foi possível duplicar a lista no momento.');
      setLoading(false);
    }
  };

  const renderCard = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.tituloLista}>{item.nome}</Text>

        <View style={{ flexDirection: 'row', gap: 15, alignItems: 'center' }}>
          <TouchableOpacity onPress={() => duplicarLista(item)}>
            <Ionicons name="copy-outline" size={20} color="#091e2d" />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              setIdParaExcluir(item.id);
              setConfirmModalVisible(true);
            }}
          >
            <Ionicons name="trash-outline" size={22} color="#c52828" />
          </TouchableOpacity>
        </View>
      </View>
      <Text style={styles.labelTotal}>Total da Lista:</Text>

      <Text style={styles.valorTotal}>R$ {item.totalFormatado}</Text>

      <TouchableOpacity
        style={styles.botaoEditarInterno}
        onPress={() =>
          navigation.navigate('ListDetails', { idLista: item.id, nomeLista: item.nome })
        }
      >
        <MaterialCommunityIcons name="pencil" size={20} color="white" />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" />
        <View style={styles.headerContainer}>
          <Text style={styles.header}>Minhas Listas</Text>
        </View>

        <View style={styles.contentWrapper}>
          {loading && !isRefreshing ? (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
              <ActivityIndicator size="large" color="#fdb959" />
            </View>
          ) : (
            <FlatList
              data={listas}
              keyExtractor={(item) => String(item.id)}
              renderItem={renderCard}
              ListEmptyComponent={<ListaVazia />}
              contentContainerStyle={[
                styles.listContent,
                { paddingBottom: 120 + insets.bottom, flexGrow: 1 },
              ]}
              showsVerticalScrollIndicator={false}
              refreshing={isRefreshing}
              onRefresh={() => carregarDados(true)}
            />
          )}

          <TouchableOpacity
            style={[styles.botaoFlutuante, { bottom: 90 + insets.bottom }]}
            onPress={() => setModalVisible(true)}
          >
            <MaterialCommunityIcons name="plus" size={35} color="#FFFF" />
          </TouchableOpacity>
        </View>

        <Modal visible={modalVisible} transparent animationType="fade">
          <View style={styles.modalOverlay}>
            <KeyboardAvoidingView
              behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
              style={{ width: '100%', alignItems: 'center' }}
            >
              <View style={styles.modalContent}>
                <Text style={styles.modalTitle}>Crie uma nova lista</Text>
                <View style={styles.modalBody}>
                  <Text style={styles.modalLabel}>Nome da lista</Text>
                  <TextInput
                    style={styles.inputModal}
                    placeholder="Ex: Natal"
                    placeholderTextColor="#BDC3C7"
                    value={novoNome}
                    onChangeText={setNovoNome}
                    autoFocus
                  />
                  <View style={styles.modalButtons}>
                    <Pressable style={styles.btnCancelarNovo} onPress={fecharModal}>
                      <Text style={styles.btnCancelarTextNovo}>Cancelar</Text>
                    </Pressable>
                    <Pressable style={styles.btnCriarNovo} onPress={criarNovaLista}>
                      <Text style={styles.btnCriarTextNovo}>Criar</Text>
                    </Pressable>
                  </View>
                </View>
              </View>
            </KeyboardAvoidingView>
          </View>
        </Modal>

        <Modal visible={confirmModalVisible} transparent animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Deseja excluir esta lista?</Text>
              <View style={styles.modalButtons}>
                <Pressable
                  style={styles.btnCancelarNovo}
                  onPress={() => setConfirmModalVisible(false)}
                >
                  <Text style={styles.btnCancelarTextNovo}>Voltar</Text>
                </Pressable>
                <Pressable
                  style={[styles.btnCriarNovo, { backgroundColor: '#c52828' }]}
                  onPress={executarExclusao}
                >
                  <Text style={[styles.btnCriarTextNovo, { color: 'white' }]}>Excluir</Text>
                </Pressable>
              </View>
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    </View>
  );
}
