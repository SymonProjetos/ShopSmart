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
  Image,
  useWindowDimensions, // <-- Importado para responsividade
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../contexts/AuthContext';
import { registerUser } from '../../services/auth/authService';
import { styles } from './RegisterScreen.styles';

export default function RegisterScreen({ navigation }) {
  const { loginWithCredentials } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [erro, setErro] = useState('');
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmaSenha, setConfirmaSenha] = useState('');
  const [termosAceitos, setTermosAceitos] = useState(false);

  const { width } = useWindowDimensions();

  const contentMaxWidth = width > 768 ? 500 : '100%';

  const handleRegister = async () => {
    if (isLoading) return;
    if (!nome.trim() || !email.trim() || !senha || !confirmaSenha) {
      setErro('Preencha todos os campos corretamente.');
      return;
    }
    if (senha !== confirmaSenha) {
      setErro('As senhas não coincidem.');
      return;
    }
    if (!termosAceitos) {
      setErro('Você precisa aceitar os Termos e Condições.');
      return;
    }

    Keyboard.dismiss();
    setErro('');
    setIsLoading(true);

    try {
      await registerUser(nome, email, senha);
      const usuario = await loginWithCredentials(email, senha);
      if (!usuario) {
        setErro('Conta criada, mas não foi possível fazer login automaticamente.');
      }
    } catch (e) {
      setErro(e.message || 'Erro ao criar conta.');
    } finally {
      setIsLoading(false);
    }
  };

  const content = (
    <ScrollView
      contentContainerStyle={[styles.scrollContent, { flexGrow: 1, alignItems: 'center' }]}
      keyboardDismissMode="on-drag"
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      bounces={false}
      overScrollMode="never"
      style={{ backgroundColor: '#091e2d' }}
    >
      <View style={{ width: '100%', maxWidth: contentMaxWidth }}>
        <View style={{ alignItems: 'center', marginTop: 40, marginBottom: 30 }}>
          <Image
            source={require('../../assets/LogoContorno.png')}
            style={{ width: 150, height: 150, marginBottom: 0 }}
            resizeMode="contain"
          />
          <Text style={{ fontSize: 32, marginTop: 0, fontWeight: '900', color: '#FFFFFF' }}>
            Cadastro
          </Text>
        </View>

        <View style={{ paddingHorizontal: 25 }}>
          <Text style={{ color: '#fff8e8', fontSize: 20, marginBottom: 10, fontWeight: '600' }}>
            Crie uma conta para começar.
          </Text>

          <Text style={styles.label}>Nome</Text>
          <TextInput
            editable={!isLoading}
            onChangeText={(val) => {
              setNome(val);
              if (erro) setErro('');
            }}
            placeholder="Nome Completo"
            placeholderTextColor="#7d8a94"
            style={styles.input}
            value={nome}
          />

          <Text style={styles.label}>E-mail</Text>
          <TextInput
            autoCapitalize="none"
            keyboardType="email-address"
            editable={!isLoading}
            onChangeText={(val) => {
              setEmail(val);
              if (erro) setErro('');
            }}
            placeholder="nome@email.com"
            placeholderTextColor="#7d8a94"
            style={styles.input}
            value={email}
          />

          <Text style={styles.label}>Senha</Text>
          <TextInput
            editable={!isLoading}
            onChangeText={(val) => {
              setSenha(val);
              if (erro) setErro('');
            }}
            placeholder="Digite a sua senha"
            placeholderTextColor="#7d8a94"
            secureTextEntry
            style={styles.input}
            value={senha}
          />

          <Text style={styles.label}>Confirme a senha</Text>
          <TextInput
            editable={!isLoading}
            onChangeText={(val) => {
              setConfirmaSenha(val);
              if (erro) setErro('');
            }}
            onSubmitEditing={handleRegister}
            placeholder="Digite a sua senha novamente"
            placeholderTextColor="#7d8a94"
            secureTextEntry
            style={styles.input}
            value={confirmaSenha}
          />

          <Pressable
            style={styles.checkboxContainer}
            onPress={() => {
              setTermosAceitos(!termosAceitos);
              if (erro) setErro('');
            }}
            disabled={isLoading}
          >
            <View
              style={[
                styles.checkbox,
                { borderColor: '#FFFFFF' },
                termosAceitos && { backgroundColor: '#ffcf51', borderColor: '#ffcf51' },
              ]}
            >
              {termosAceitos && <Ionicons name="checkmark" size={18} color="#091e2d" />}
            </View>
            <Text style={[styles.checkboxText, { color: '#FFFFFF' }]}>
              Li e concordo com os{' '}
              <Text style={{ color: '#ffcf51', fontWeight: 'bold' }}>Termos e Condições</Text> e com
              a{' '}
              <Text style={{ color: '#ffcf51', fontWeight: 'bold' }}>Política de Privacidade.</Text>
            </Text>
          </Pressable>

          {erro ? <Text style={styles.errorText}>{erro}</Text> : null}

          <View style={styles.actions}>
            <Pressable
              disabled={isLoading}
              onPress={handleRegister}
              style={[styles.primaryButton, isLoading && styles.buttonDisabled]}
            >
              {isLoading ? (
                <ActivityIndicator color="#091e2d" size="small" />
              ) : (
                <Text style={styles.primaryButtonText}>Finalizar</Text>
              )}
            </Pressable>

            <Pressable
              onPress={() => navigation.goBack()}
              style={{ marginTop: 20, alignSelf: 'center', paddingBottom: 40 }}
            >
              <Text style={{ color: '#FFFFFF', textDecorationLine: 'underline' }}>
                Já tenho uma conta
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </ScrollView>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#091e2d' }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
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
