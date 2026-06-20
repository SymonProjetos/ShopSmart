import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { apiGet } from '../../services/api/apiAxios';

export default function DevMockItemsScreen({ navigation }) {
  const [estabelecimentos, setEstabelecimentos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await apiGet('/estabelecimentos');
        setEstabelecimentos(data);
      } catch (error) {
        console.error('Erro ao buscar estabelecimentos da API:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="chevron-left" size={32} color="#000" />
        </TouchableOpacity>
        <Text style={styles.title}>[DEV] Estabelecimentos na Memória</Text>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#D32F2F" style={{ marginTop: 50 }} />
      ) : (
        <FlatList
          data={estabelecimentos}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.listContainer}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.name}>{item.nome}</Text>
              <Text style={styles.info}>
                ID: {item.id} | {item.tipo}
              </Text>
              <Text style={styles.info}>Bairro: {item.bairro}</Text>
              <Text style={styles.info}>
                Endereço: {item.logradouro}, {item.numero}
              </Text>
              <Text style={styles.info}>Horário: {item.horario_funcionamento}</Text>
              <Text style={styles.info}>
                Coordenadas: Lat {item.latitude} | Lon {item.longitude}
              </Text>
            </View>
          )}
          ListEmptyComponent={<Text style={styles.empty}>Nenhum estabelecimento cadastrado.</Text>}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
    paddingTop: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
    color: '#D32F2F', // Vermelho para indicar tela de debug
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  card: {
    backgroundColor: '#F5F5F5',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#00C853',
  },
  name: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#333',
    marginBottom: 5,
  },
  info: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  empty: {
    textAlign: 'center',
    color: '#999',
    marginTop: 50,
  },
});
