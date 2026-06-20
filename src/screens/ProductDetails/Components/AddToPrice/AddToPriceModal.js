import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import styles from './AddToPriceStyles';

export default function AddToPriceModal({
  visible,
  onClose,
  estabelecimentos,
  onNavigateToCreate,
}) {
  const [showSuccess, setShowSuccess] = useState(false);
  const [preco, setPreco] = useState('');
  const [estabelecimentoSelecionado, setEstabelecimentoSelecionado] = useState(null);

  const handleCloseModal = () => {
    setShowSuccess(false);
    setPreco('');
    setEstabelecimentoSelecionado(null);
    onClose();
  };

  const handleSavePrice = () => {
    if (!preco || !estabelecimentoSelecionado) {
      alert('Por favor, preencha o preço e escolha um estabelecimento!');
      return;
    }

    setShowSuccess(true);

    setTimeout(() => {
      handleCloseModal();
    }, 2000);
  };
  if (!visible) return null;
  return (
    <View
      style={[
        {
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 9999,
          elevation: 999,
        },
      ]}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Adicionar novo preço</Text>
            <TouchableOpacity onPress={handleCloseModal}>
              <Ionicons name="close" size={24} color="#091e2d" />
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>Qual o valor encontrado?</Text>
          <View style={{ marginBottom: 20 }}>
            <TextInput
              style={styles.input}
              placeholder="Ex: 5,99"
              keyboardType="numeric"
              value={preco}
              onChangeText={setPreco}
            />
          </View>

          <Text style={styles.label}>Em qual estabelecimento?</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.chipsContainer}
          >
            {estabelecimentos?.map((est) => (
              <TouchableOpacity
                key={est.id}
                style={[styles.chip, estabelecimentoSelecionado === est.id && styles.chipSelected]}
                onPress={() => setEstabelecimentoSelecionado(est.id)}
              >
                <Text
                  style={[
                    styles.chipText,
                    estabelecimentoSelecionado === est.id && styles.chipTextSelected,
                  ]}
                >
                  {est.nome}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <TouchableOpacity style={styles.createNewButton} onPress={onNavigateToCreate}>
            <Ionicons name="add-circle-outline" size={20} color="#091e2d" />
            <Text style={styles.createNewText}>Não achou? Criar novo estabelecimento</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.modalButton} onPress={handleSavePrice}>
            <Text style={styles.modalButtonText}>Salvar Preço</Text>
          </TouchableOpacity>

          {showSuccess && (
            <View style={styles.successToast}>
              <Ionicons name="checkmark-circle" size={24} color="#2e7d32" />
              <Text style={styles.successText}>Preço adicionado!!</Text>
            </View>
          )}
        </View>
      </View>
    </View>
  );
}
