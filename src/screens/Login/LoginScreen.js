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
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../contexts/AuthContext';
import { styles } from './LoginScreen.styles';

const LOGIN_DELAY_MS = 1000;

function wait(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

export default function LoginScreen({ navigation }) {
  const { loginWithCredentials } = useAuth();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    if (isLoading) {
      return;
    }

    Keyboard.dismiss();
    setErro('');
    setIsLoading(true);

    await wait(LOGIN_DELAY_MS);

    const usuario = await loginWithCredentials(email, senha);

    if (!usuario) {
      setIsLoading(false);
      setErro('E-mail ou senha inválidos. Confira os dados e tente novamente.');
      return;
    }

    setIsLoading(false);
  };

  const handleCadastro = () => {
    navigation.navigate('Register');
  };

  const content = (
    <ScrollView
      contentContainerStyle={styles.scrollContent}
      keyboardDismissMode="on-drag"
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      bounces={false}
      overScrollMode="never"
      style={styles.container}
    >
      <View style={styles.heroSection}>
        <View style={styles.heroLogo}>
          <Image
            source={require('../../assets/LogoShopSmartPrincipal_HD.png')}
            style={{ width: '100%', height: '100%' }}
            resizeMode="contain"
          />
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
            if (erro) {
              setErro('');
            }
          }}
          onSubmitEditing={handleLogin}
          placeholder="nome@email.com"
          placeholderTextColor="#7d8a94"
          returnKeyType="next"
          style={styles.input}
          value={email}
        />

        <Text style={styles.label}>Senha</Text>
        <TextInput
          editable={!isLoading}
          onChangeText={(value) => {
            setSenha(value);
            if (erro) {
              setErro('');
            }
          }}
          onSubmitEditing={handleLogin}
          placeholder="Insira a sua senha"
          placeholderTextColor="#7d8a94"
          returnKeyType="done"
          secureTextEntry
          style={styles.input}
          value={senha}
        />

        <Pressable
          disabled={isLoading}
          hitSlop={10}
          onPress={() => navigation.navigate('ForgotPassword')}
          style={styles.linkContainer}
        >
          <Text style={styles.linkText}>Esqueceu sua senha?</Text>
        </Pressable>

        {erro ? <Text style={styles.errorText}>{erro}</Text> : null}

        <View style={styles.actions}>
          <Pressable
            disabled={isLoading}
            onPress={handleLogin}
            style={[styles.primaryButton, isLoading && styles.buttonDisabled]}
          >
            {isLoading ? (
              <View style={styles.loadingContent}>
                <ActivityIndicator color="#091e2d" size="small" />
                <Text style={styles.primaryButtonText}>Entrando...</Text>
              </View>
            ) : (
              <Text style={styles.primaryButtonText}>Entrar</Text>
            )}
          </Pressable>

          <Pressable
            disabled={isLoading}
            onPress={handleCadastro}
            style={[styles.secondaryButton, isLoading && styles.buttonDisabled]}
          >
            <Text style={styles.secondaryButtonText}>Cadastro</Text>
          </Pressable>
        </View>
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
