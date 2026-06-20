import React, { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Modal,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
  StatusBar,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../contexts/AuthContext';
import { EditProfileService } from '../../services/EditProfile/EditeProfileService';
import { styles } from './EditProfileScreen.styles';

const EMPTY_PROFILE_FORM = {
  nome: '',
  email: '',
  telefone: '',
  cep: '',
  endereco: '',
  numero: '',
  bairro: '',
  cidade: '',
  estado: '',
};

function buildProfileForm(user, resetProfile) {
  if (resetProfile || !user || user.perfilExcluido) {
    return EMPTY_PROFILE_FORM;
  }

  return {
    nome: user.nome || '',
    email: user.email || '',
    telefone: user.telefone || '',
    cep: user.cep || '',
    endereco: user.endereco || '',
    numero: user.numero || '',
    bairro: user.bairro || '',
    cidade: user.cidade || '',
    estado: user.estado || '',
  };
}

function Input({ error, keyboardType, label, onChangeText, value }) {
  return (
    <View style={styles.fieldContainer}>
      <Text style={styles.fieldLabel}>{label}</Text>

      <TextInput
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        style={styles.input}
        placeholderTextColor="#7d8891"
        autoCapitalize={keyboardType === 'email-address' ? 'none' : 'sentences'}
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

export default function EditProfileScreen({ navigation, route }) {
  const { authenticatedUser, updateAuthenticatedUser } = useAuth();

  const insets = useSafeAreaInsets();

  const resetProfile = route.params?.resetProfile === true;

  const initialForm = useMemo(
    () => buildProfileForm(authenticatedUser, resetProfile),
    [authenticatedUser, resetProfile],
  );

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [isConfirmModalVisible, setIsConfirmModalVisible] = useState(false);
  const [isSuccessModalVisible, setIsSuccessModalVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setForm(initialForm);
    setErrors({});
  }, [initialForm]);

  const validateSingleField = (key, value) => {
    if (key === 'nome') {
      if (!value || !value.trim()) {
        return 'Nome é obrigatório';
      }
    }

    if (key === 'email') {
      const emailRegex = /^\S+@\S+\.\S+$/;
      if (!value || !value.trim()) {
        return 'E-mail é obrigatório';
      }
      if (!emailRegex.test(value)) {
        return 'E-mail inválido';
      }
    }

    return '';
  };
  const validateForm = () => {
    const nextErrors = {};

    ['nome', 'email'].forEach((fieldKey) => {
      const error = validateSingleField(fieldKey, form[fieldKey]);

      if (error) {
        nextErrors[fieldKey] = error;
      }
    });

    setErrors(nextErrors);
    return nextErrors;
  };

  const handleChange = (key, value) => {
    setForm((currentForm) => ({
      ...currentForm,
      [key]: value,
    }));

    setErrors((currentErrors) => {
      const nextErrors = { ...currentErrors };
      const error = validateSingleField(key, value);

      if (error) {
        nextErrors[key] = error;
      } else {
        delete nextErrors[key];
      }

      return nextErrors;
    });
  };

  const isValid = () => {
    const emailRegex = /^\S+@\S+\.\S+$/;
    return (
      form.nome.trim().length > 0 && emailRegex.test(form.email) && Object.keys(errors).length === 0
    );
  };

  const handleSave = () => {
    const formErrors = validateForm();

    if (Object.keys(formErrors).length > 0) {
      Alert.alert('Erro', 'Corrija os erros antes de salvar.');
      return;
    }

    setIsConfirmModalVisible(true);
  };

  const handleConfirmSave = async () => {
    setIsConfirmModalVisible(false);
    setIsLoading(true);

    const updatedUser = {
      id: authenticatedUser?.id,
      nome: form.nome.trim(),
      email: form.email.trim(),
      telefone: form.telefone.trim(),
      cep: form.cep.trim(),
      endereco: form.endereco.trim(),
      numero: form.numero.trim(),
      bairro: form.bairro.trim(),
      cidade: form.cidade.trim(),
      estado: form.estado.trim(),
      perfilExcluido: false,
    };

    try {
      if (!authenticatedUser?.id) {
        throw new Error('Usuário não identificado para atualização.');
      }

      const savedUser = await EditProfileService.updateProfile(authenticatedUser.id, updatedUser);
      updateAuthenticatedUser(savedUser || { ...authenticatedUser, ...updatedUser });

      setIsSuccessModalVisible(true);

      setTimeout(() => {
        setIsSuccessModalVisible(false);
        navigation.goBack();
      }, 2000);
    } catch (_error) {
      Alert.alert('Erro', 'Não foi possível salvar as alterações. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent={true} />

      <View style={styles.container}>
        <View style={styles.screenHeader}>
          <Pressable
            style={styles.backButton}
            onPress={() => navigation.goBack()}
            disabled={isLoading}
          >
            <Ionicons name="chevron-back" size={28} color={isLoading ? '#ccc' : '#ffcf51'} />
          </Pressable>

          <Text style={styles.title}>Editar Perfil</Text>

          <View style={styles.backButtonPlaceholder} />
        </View>

        <View style={styles.body}>
          <ScrollView
            contentContainerStyle={[styles.scrollContent, { paddingBottom: 60 + insets.bottom }]}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            bounces={false}
            overScrollMode="never"
          >
            <View style={styles.avatarWrapper}>
              <View style={styles.avatarCircle}>
                <Ionicons name="person" size={65} color="#fdb959" />
              </View>

              <Text style={styles.name}>{form.nome || 'Novo perfil'}</Text>
            </View>

            <View style={styles.fields}>
              <Input
                label="Nome"
                value={form.nome}
                onChangeText={(value) => handleChange('nome', value)}
                error={errors.nome}
              />

              <Input
                label="E-mail"
                value={form.email}
                onChangeText={(value) => handleChange('email', value)}
                keyboardType="email-address"
                error={errors.email}
              />

              <Input
                label="Telefone celular"
                value={form.telefone}
                onChangeText={(value) => handleChange('telefone', value)}
                keyboardType="phone-pad"
              />

              <Input
                label="CEP"
                value={form.cep}
                onChangeText={(value) => handleChange('cep', value)}
                keyboardType="numeric"
              />

              <Input
                label="Endereço"
                value={form.endereco}
                onChangeText={(value) => handleChange('endereco', value)}
              />

              <Input
                label="Número"
                value={form.numero}
                onChangeText={(value) => handleChange('numero', value)}
                keyboardType="numeric"
              />

              <Input
                label="Bairro"
                value={form.bairro}
                onChangeText={(value) => handleChange('bairro', value)}
              />

              <Input
                label="Cidade"
                value={form.cidade}
                onChangeText={(value) => handleChange('cidade', value)}
              />

              <Input
                label="Estado"
                value={form.estado}
                onChangeText={(value) => handleChange('estado', value)}
              />
            </View>

            <View style={styles.footerActions}>
              <Pressable
                style={styles.btnOutline}
                onPress={() => navigation.goBack()}
                disabled={isLoading}
              >
                <Text style={styles.btnTextOutline}>Cancelar</Text>
              </Pressable>

              <Pressable
                style={[styles.btnSolid, (!isValid() || isLoading) && styles.btnSolidDisabled]}
                onPress={handleSave}
                disabled={!isValid() || isLoading}
              >
                <Text style={styles.btnTextSolid}>{isLoading ? 'Salvando...' : 'Salvar'}</Text>
              </Pressable>
            </View>
          </ScrollView>
        </View>
      </View>

      <Modal
        visible={isConfirmModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setIsConfirmModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Deseja salvar as mudanças?</Text>

            <View style={styles.modalButtonsRow}>
              <Pressable style={styles.btnModalNao} onPress={() => setIsConfirmModalVisible(false)}>
                <Text style={styles.btnTextModalNao}>Não</Text>
              </Pressable>

              <Pressable style={styles.btnModalSim} onPress={handleConfirmSave}>
                <Text style={styles.btnTextModalSim}>{isLoading ? 'Aguarde...' : 'Sim'}</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>

      <Modal visible={isSuccessModalVisible} transparent={true} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { alignItems: 'center', paddingVertical: 30 }]}>
            <Ionicons
              name="checkmark-circle"
              size={60}
              color="#2e7d32"
              style={{ marginBottom: 16 }}
            />
            <Text style={[styles.modalTitle, { marginBottom: 8 }]}>Sucesso!</Text>
            <Text
              style={{ fontSize: 15, color: '#495057', textAlign: 'center', fontWeight: '500' }}
            >
              Alterações realizadas com sucesso!
            </Text>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
