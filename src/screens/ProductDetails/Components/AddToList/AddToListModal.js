import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, FlatList, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import styles from './AddToListStyles';
import { useAuth } from '../../../../contexts/AuthContext';
import { getUserLists } from '../../../../services/ProductDetails/AddToListService';

export default function AddToListModal({ visible, onClose, onSelectLista }) {
  const insets = useSafeAreaInsets();

  const [showSuccess, setShowSuccess] = useState(false);
  const [selectedListName, setSelectedListName] = useState('');
  const [minhasListas, setMinhasListas] = useState([]);
  const [loading, setLoading] = useState(false);
  const { authenticatedUser } = useAuth();

  useEffect(() => {
    if (visible && authenticatedUser?.id) {
      const fetchListas = async () => {
        setLoading(true);
        try {
          const data = await getUserLists(authenticatedUser.id);
          setMinhasListas(data);
        } catch (error) {
          console.error('Erro ao carregar listas dentro do Modal:', error);
        } finally {
          setLoading(false);
        }
      };

      fetchListas();
    }
  }, [visible, authenticatedUser?.id]);

  const handleItemClick = async (id, nome) => {
    if (onSelectLista) {
      try {
        await onSelectLista(id, nome);
        setSelectedListName(nome);
        setShowSuccess(true);

        setTimeout(() => {
          setShowSuccess(false);
          onClose();
        }, 2000);
      } catch (_e) {
        console.error('Erro ao selecionar lista:', _e);
      }
    }
  };

  const handleCloseModal = () => {
    setShowSuccess(false);
    onClose();
  };

  if (!visible) return null;

  return (
    <View style={styles.modalOverlay}>
      <View style={[styles.modalContent, { paddingBottom: Math.max(insets.bottom, 20) }]}>
        <View style={styles.modalHeader}>
          <Text style={styles.modalTitle}>Adicionar a uma lista</Text>
          <TouchableOpacity onPress={handleCloseModal} style={{ padding: 4 }}>
            <Ionicons name="close" size={24} color="#091e2d" />
          </TouchableOpacity>
        </View>

        {loading ? (
          <ActivityIndicator size="large" color="#091e2d" style={{ marginVertical: 20 }} />
        ) : (
          <FlatList
            data={minhasListas}
            keyExtractor={(item) => item.id.toString()}
            style={{ flexGrow: 0 }}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.listaItem}
                onPress={() => handleItemClick(item.id, item.nome)}
                activeOpacity={0.7}
              >
                <Ionicons name="list-outline" size={24} color="#091e2d" />
                <Text style={styles.listaName}>{item.nome}</Text>
                <Ionicons name="chevron-forward" size={20} color="#fdb959" />
              </TouchableOpacity>
            )}
          />
        )}

        {showSuccess && (
          <View style={styles.successToast}>
            <Ionicons name="checkmark-circle" size={24} color="#2e7d32" />
            <Text style={styles.successText} numberOfLines={2}>
              Adicionado à lista {selectedListName}!
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}
