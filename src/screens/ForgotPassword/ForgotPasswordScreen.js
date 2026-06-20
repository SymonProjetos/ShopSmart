import React, { useState } from 'react';
import {
  ActivityIndicator,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import {
  requestPasswordRecovery,
  resetPasswordWithCode,
} from '../../services/auth/passwordRecoveryService';
import { styles } from './ForgotPasswordScreen.styles';

export default function ForgotPasswordScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [email, setEmail] = useState('');
  const [codigo, setCodigo] = useState('');
  const [novaSenha, setNovaSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [etapa, setEtapa] = useState('request');
  const [mensagem, setMensagem] = useState('');
  const [erro, setErro] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const clearFeedback = () => {
    setErro('');
    setMensagem('');
  };

  const handleRequestCode = async () => {
    if (isLoading) return;
    try {
      Keyboard.dismiss();
      clearFeedback();
      setIsLoading(true);
      const response = await requestPasswordRecovery(email);
      setMensagem(response.message);
      setEtapa('reset');
    } catch (error) {
      setErro(error.message || 'Não foi possível enviar o código.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetPassword = async () => {
    if (isLoading) return;
    try {
      Keyboard.dismiss();
      clearFeedback();
      setIsLoading(true);
      const response = await resetPasswordWithCode({
        email,
        code: codigo,
        newPassword: novaSenha,
        confirmPassword: confirmarSenha,
      });
      setMensagem(response.message);
      setTimeout(() => navigation.goBack(), 1200);
    } catch (error) {
      setErro(error.message || 'Não foi possível redefinir a senha.');
    } finally {
      setIsLoading(false);
    }
  };

  const content = (
    <ScrollView
      contentContainerStyle={[styles.scrollContent, { paddingBottom: 40 + insets.bottom }]}
      keyboardDismissMode="on-drag"
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      bounces={false}
      overScrollMode="never"
      style={styles.container}
    >
      <View style={styles.heroSection}>
        <View style={styles.heroHeaderRow}>
          <Ionicons
            name={etapa === 'request' ? 'mail-open-outline' : 'key-outline'}
            size={36}
            color="#ffcf51"
            style={{ marginRight: 12 }}
          />
          <Text style={styles.heroTitle}>
            {etapa === 'request' ? 'Recuperar senha' : 'Redefinir senha'}
          </Text>
        </View>
      </View>

      <View style={styles.formCard}>
        <Text style={styles.label}>E-mail</Text>
        <TextInput
          autoCapitalize="none"
          autoCorrect={false}
          editable={!isLoading}
          keyboardType="email-address"
          onChangeText={(value) => {
            setEmail(value);
            clearFeedback();
          }}
          onSubmitEditing={handleRequestCode}
          placeholder="nome@email.com"
          placeholderTextColor="#7d8a94"
          returnKeyType={etapa === 'request' ? 'send' : 'next'}
          style={styles.input}
          value={email}
        />

        {etapa === 'reset' && (
          <>
            <Text style={styles.label}>Código</Text>
            <TextInput
              editable={!isLoading}
              keyboardType="number-pad"
              maxLength={6}
              onChangeText={(value) => {
                setCodigo(value.replace(/\D/g, ''));
                clearFeedback();
              }}
              onSubmitEditing={handleResetPassword}
              placeholder="000000"
              placeholderTextColor="#7d8a94"
              returnKeyType="next"
              style={styles.input}
              value={codigo}
            />

            <Text style={styles.label}>Nova senha</Text>
            <TextInput
              editable={!isLoading}
              onChangeText={(value) => {
                setNovaSenha(value);
                clearFeedback();
              }}
              placeholder="Digite a nova senha"
              placeholderTextColor="#7d8a94"
              returnKeyType="next"
              secureTextEntry
              style={styles.input}
              value={novaSenha}
            />

            <Text style={styles.label}>Confirmar senha</Text>
            <TextInput
              editable={!isLoading}
              onChangeText={(value) => {
                setConfirmarSenha(value);
                clearFeedback();
              }}
              onSubmitEditing={handleResetPassword}
              placeholder="Repita a nova senha"
              placeholderTextColor="#7d8a94"
              returnKeyType="done"
              secureTextEntry
              style={styles.input}
              value={confirmarSenha}
            />
          </>
        )}

        {erro ? <Text style={styles.errorText}>{erro}</Text> : null}
        {mensagem ? <Text style={styles.successText}>{mensagem}</Text> : null}

        <Pressable
          disabled={isLoading}
          onPress={etapa === 'request' ? handleRequestCode : handleResetPassword}
          style={[styles.primaryButton, isLoading && styles.buttonDisabled]}
        >
          {isLoading ? (
            <View style={styles.loadingContent}>
              <ActivityIndicator color="#091e2d" size="small" />
              <Text style={styles.primaryButtonText}>Processando...</Text>
            </View>
          ) : (
            <Text style={styles.primaryButtonText}>
              {etapa === 'request' ? 'Enviar código' : 'Salvar nova senha'}
            </Text>
          )}
        </Pressable>

        <Pressable
          disabled={isLoading}
          onPress={etapa === 'reset' ? handleRequestCode : () => navigation.goBack()}
          style={styles.secondaryAction}
        >
          <Text style={styles.secondaryActionText}>
            {etapa === 'reset' ? 'Reenviar código' : 'Voltar para o login'}
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardContainer}
      >
        {Platform.OS === 'web' ? (
          content
        ) : (
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>{content}</TouchableWithoutFeedback>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
