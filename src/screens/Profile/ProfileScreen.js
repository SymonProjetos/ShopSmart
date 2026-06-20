import React, { useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
  StatusBar,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useAuth } from '../../contexts/AuthContext';
import { styles } from './ProfileScreen.styles';
// import { ProfileService } from '../../services/Profile/ProfileService';

function Field({ label, value }) {
  return (
    <View style={styles.fieldContainer}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <View style={styles.field}>
        <Text style={styles.fieldValue}>{value || 'Não informado'}</Text>
      </View>
    </View>
  );
}

export default function ProfileScreen({ navigation }) {
  const {
    authenticatedUser,
    deleteAuthenticatedUserProfile,
    restoreAuthenticatedUserProfile,
    logout,
  } = useAuth();

  const insets = useSafeAreaInsets();

  const [deleteStep, setDeleteStep] = useState(0);
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const [isSuccessModalVisible, setIsSuccessModalVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  React.useEffect(() => {
    console.log('PROFILE ATUALIZADO:', authenticatedUser);
  }, [authenticatedUser]);

  const isProfileDeleted = authenticatedUser?.perfilExcluido === true;

  const abrirModalExclusao = () => {
    setDeleteStep(1);
  };

  const fecharModalExclusao = () => {
    setDeleteStep(0);
    setPasswordConfirm('');
    setPasswordError('');
  };

  const avancarParaSenha = () => {
    setDeleteStep(2);
  };

  const confirmarExclusaoConta = async () => {
    if (!passwordConfirm.trim()) {
      setPasswordError('Digite sua senha para continuar.');
      return;
    }

    setIsLoading(true);
    setPasswordError('');

    try {
      await deleteAuthenticatedUserProfile();

      setDeleteStep(0);
      setIsSuccessModalVisible(true);

      setTimeout(async () => {
        setIsSuccessModalVisible(false);
        await logout();
        navigation.replace('Login');
      }, 2000);
    } catch (_error) {
      setPasswordError('Senha incorreta ou erro ao excluir a conta.');
    } finally {
      setIsLoading(false);
    }
  };

  const confirmarRestauracao = async () => {
    setIsLoading(true);
    try {
      await restoreAuthenticatedUserProfile();
      Alert.alert('Sucesso', 'Sua conta foi restaurada com sucesso!');
    } catch (_error) {
      Alert.alert('Erro', 'Não foi possível restaurar a conta.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenEditProfile = (resetProfile = false) => {
    navigation.navigate('EditProfile', { resetProfile });
  };

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" />

        <View style={styles.screenHeader}>
          <Text style={styles.title}>Meu Perfil</Text>
        </View>

        <View style={styles.body}>
          <ScrollView
            contentContainerStyle={[styles.scrollContent, { paddingBottom: 110 + insets.bottom }]}
            showsVerticalScrollIndicator={false}
            bounces={false}
            overScrollMode="never"
          >
            <View style={styles.avatarWrapper}>
              <View style={styles.avatarCircle}>
                <Ionicons name="person" size={65} color="#fdb959" />
              </View>

              <Text style={styles.name}>
                {isProfileDeleted ? 'Conta excluída' : authenticatedUser?.nome || 'Usuário'}
              </Text>

              {!isProfileDeleted && (
                <Pressable
                  style={styles.deleteButton}
                  onPress={abrirModalExclusao}
                  accessibilityLabel="Excluir conta"
                  disabled={isLoading}
                >
                  <Ionicons name="trash-outline" size={20} color={isLoading ? '#999' : '#c52828'} />
                </Pressable>
              )}
            </View>

            {isProfileDeleted ? (
              <View style={styles.deletedContainer}>
                <Text style={styles.deletedText}>Sua conta foi excluída.</Text>

                <Pressable
                  style={styles.restoreButton}
                  onPress={confirmarRestauracao}
                  disabled={isLoading}
                >
                  <Text style={styles.restoreButtonText}>
                    {isLoading ? 'Restaurando...' : 'Restaurar conta'}
                  </Text>
                </Pressable>

                <Pressable style={styles.createButton} onPress={() => handleOpenEditProfile(true)}>
                  <Text style={styles.createButtonText}>Criar nova conta</Text>
                </Pressable>
              </View>
            ) : (
              <View style={styles.fields}>
                <Field label="Nome" value={authenticatedUser?.nome} />
                <Field label="E-mail" value={authenticatedUser?.email} />
                <Field label="Telefone celular" value={authenticatedUser?.telefone} />
                <Field label="CEP" value={authenticatedUser?.cep} />
                <Field label="Endereço" value={authenticatedUser?.endereco} />

                <View style={{ flexDirection: 'row', gap: 16 }}>
                  <View style={{ flex: 1 }}>
                    <Field label="Número" value={authenticatedUser?.numero} />
                  </View>
                  <View style={{ flex: 2 }}>
                    <Field label="Bairro" value={authenticatedUser?.bairro} />
                  </View>
                </View>

                <Field label="Cidade" value={authenticatedUser?.cidade} />
                <Field label="Estado" value={authenticatedUser?.estado} />

                <Pressable style={styles.logoutAction} onPress={logout}>
                  <Ionicons name="log-out-outline" size={20} color="#c52828" />
                  <Text style={styles.logoutActionText}>Sair da conta</Text>
                </Pressable>
              </View>
            )}
          </ScrollView>
        </View>
      </SafeAreaView>

      {!isProfileDeleted && (
        <Pressable
          style={[styles.botaoFlutuante, { bottom: 90 + insets.bottom }]}
          onPress={() => handleOpenEditProfile(false)}
          accessibilityLabel="Editar perfil"
        >
          <MaterialCommunityIcons name="pencil" size={26} color="#FFFFFF" />
        </Pressable>
      )}

      {/* MODAL DE EXCLUSÃO */}
      <Modal
        visible={deleteStep > 0}
        transparent={true}
        animationType="fade"
        onRequestClose={fecharModalExclusao}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.modalOverlay}
        >
          <View style={styles.modalContent}>
            {deleteStep === 1 && (
              <>
                <Text style={styles.modalTitle}>Excluir conta?</Text>
                <Text
                  style={{ textAlign: 'center', marginBottom: 25, color: '#495057', fontSize: 15 }}
                >
                  Esta ação é{' '}
                  <Text style={{ fontWeight: 'bold', color: '#c52828' }}>irreversível</Text>. Ao
                  prosseguir, o seu perfil será desativado.
                </Text>

                <View style={styles.modalButtonsRow}>
                  <Pressable style={styles.btnModalNao} onPress={fecharModalExclusao}>
                    <Text style={styles.btnTextModalNao}>Cancelar</Text>
                  </Pressable>

                  <Pressable
                    style={[styles.btnModalSim, { backgroundColor: '#c52828' }]}
                    onPress={avancarParaSenha}
                  >
                    <Text style={[styles.btnTextModalSim, { color: '#fff' }]}>Sim, excluir</Text>
                  </Pressable>
                </View>
              </>
            )}

            {deleteStep === 2 && (
              <>
                <Text style={styles.modalTitle}>Confirme sua identidade</Text>
                <Text
                  style={{ textAlign: 'center', marginBottom: 15, color: '#495057', fontSize: 14 }}
                >
                  Para sua segurança, digite sua senha para confirmar a exclusão da conta.
                </Text>

                <TextInput
                  style={{
                    backgroundColor: '#f8f9fa',
                    borderWidth: 1,
                    borderColor: passwordError ? '#c52828' : '#e9ecef',
                    borderRadius: 12,
                    padding: 14,
                    fontSize: 15,
                    color: '#091e2d',
                    marginBottom: 5,
                    width: '100%',
                  }}
                  placeholder="Sua senha"
                  placeholderTextColor="#adb5bd"
                  secureTextEntry
                  value={passwordConfirm}
                  onChangeText={(txt) => {
                    setPasswordConfirm(txt);
                    setPasswordError('');
                  }}
                  editable={!isLoading}
                  autoFocus
                />

                {passwordError ? (
                  <Text
                    style={{
                      color: '#c52828',
                      fontSize: 12,
                      marginBottom: 15,
                      textAlign: 'center',
                      fontWeight: 'bold',
                    }}
                  >
                    {passwordError}
                  </Text>
                ) : (
                  <View style={{ height: 15 }} />
                )}

                <View style={styles.modalButtonsRow}>
                  <Pressable
                    style={styles.btnModalNao}
                    onPress={fecharModalExclusao}
                    disabled={isLoading}
                  >
                    <Text style={styles.btnTextModalNao}>Cancelar</Text>
                  </Pressable>

                  <Pressable
                    style={[
                      styles.btnModalSim,
                      { backgroundColor: '#c52828', opacity: isLoading ? 0.7 : 1 },
                    ]}
                    onPress={confirmarExclusaoConta}
                    disabled={isLoading}
                  >
                    <Text style={styles.btnTextModalSim}>
                      {isLoading ? 'Aguarde...' : 'Excluir Conta'}
                    </Text>
                  </Pressable>
                </View>
              </>
            )}
          </View>
        </KeyboardAvoidingView>
      </Modal>

      {/* Modal de Sucesso */}
      <Modal visible={isSuccessModalVisible} transparent={true} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { alignItems: 'center', paddingVertical: 30 }]}>
            <Ionicons
              name="checkmark-circle"
              size={60}
              color="#2e7d32"
              style={{ marginBottom: 16 }}
            />
            <Text style={[styles.modalTitle, { marginBottom: 8 }]}>Conta excluída</Text>
            <Text
              style={{ fontSize: 15, color: '#495057', textAlign: 'center', fontWeight: '500' }}
            >
              Sua conta foi excluída com sucesso.
            </Text>
          </View>
        </View>
      </Modal>
    </View>
  );
}
