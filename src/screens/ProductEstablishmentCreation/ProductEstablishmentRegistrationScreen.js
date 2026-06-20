import React, { useState } from 'react';
import { Text, TouchableOpacity, View, StatusBar, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import Toast from '../../components/Toast/Toast';
import EstablishmentRegistrationTab from './components/EstablishmentRegistrationTab';
import ProductEstablishmentProductRegistrationTab from './components/ProductEstablishmentProductRegistrationTab';
import { styles } from './ProductEstablishmentRegistrationScreen.styles';

export default function ProductEstablishmentRegistrationScreen({ navigation }) {
  const [tab, setTab] = useState('product');
  const [toastConfig, setToastConfig] = useState({
    visible: false,
    message: '',
    type: 'success',
  });

  const { width } = useWindowDimensions();
  const contentMaxWidth = width > 768 ? 700 : '100%';

  const showToast = (message, type = 'success') => {
    setToastConfig({
      visible: true,
      message,
      type,
    });
  };

  return (
    <SafeAreaView
      style={[styles.containerPrincipal, { flex: 1, backgroundColor: '#091e2d' }]}
      edges={['bottom', 'top']}
    >
      <StatusBar barStyle="light-content" />

      <View style={styles.topHeader}>
        <TouchableOpacity style={styles.botaoVoltar} onPress={() => navigation.goBack()}>
          <MaterialIcons name="chevron-left" size={32} color="#ffcf51" />
        </TouchableOpacity>
      </View>

      <View style={styles.seletorTipo}>
        <TouchableOpacity
          style={[
            styles.botaoSeletor,
            tab === 'product' ? styles.botaoSeletorAtivo : styles.botaoSeletorInativo,
          ]}
          onPress={() => setTab('product')}
        >
          <Text
            style={[
              styles.textoSeletor,
              tab === 'product' ? styles.textoSeletorAtivo : styles.textoSeletorInativo,
            ]}
          >
            Produto
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.botaoSeletor,
            tab === 'establishment' ? styles.botaoSeletorAtivo : styles.botaoSeletorInativo,
          ]}
          onPress={() => setTab('establishment')}
        >
          <Text
            style={[
              styles.textoSeletor,
              tab === 'establishment' ? styles.textoSeletorAtivo : styles.textoSeletorInativo,
            ]}
          >
            Estabelecimento
          </Text>
        </TouchableOpacity>
      </View>

      <View
        style={[
          styles.content,
          {
            flex: 1,
            backgroundColor: '#FFFFFF',
            borderTopLeftRadius: 32,
            borderTopRightRadius: 32,
            alignItems: 'center',
          },
        ]}
      >
        <View style={{ flex: 1, width: '100%', maxWidth: contentMaxWidth }}>
          {tab === 'product' ? (
            <ProductEstablishmentProductRegistrationTab showToast={showToast} />
          ) : (
            <EstablishmentRegistrationTab navigation={navigation} showToast={showToast} />
          )}
        </View>
      </View>

      <Toast
        visible={toastConfig.visible}
        message={toastConfig.message}
        type={toastConfig.type}
        duration={2200}
        onClose={() => setToastConfig((currentToast) => ({ ...currentToast, visible: false }))}
      />
    </SafeAreaView>
  );
}
