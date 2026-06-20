import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import * as Linking from 'expo-linking';
import {
  ActivityIndicator,
  Alert,
  Image,
  ImageBackground,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  Share,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getEstablishmentDetails } from '../../services/EstablishmentDetails/EstablishmentDetailsService';
import { brandColors } from '../../theme/brand';
import { styles } from './EstablishmentDetailsScreen.styles';

const DEFAULT_COVER_IMAGE =
  'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80';

function InfoCard({ iconName, title, children }) {
  return (
    <View style={styles.infoCard}>
      <View style={styles.infoHeader}>
        <MaterialIcons name={iconName} size={22} color={brandColors.actionSecondary} />
        <Text style={styles.infoTitle}>{title}</Text>
      </View>
      {children}
    </View>
  );
}

function buildGoogleMapsUrl({ latitude, longitude, label, origin }) {
  const destination =
    latitude != null && longitude != null
      ? `${latitude},${longitude}`
      : encodeURIComponent(label || '');
  if (!destination) {
    return null;
  }

  const originParam = origin ? `&origin=${origin.latitude},${origin.longitude}` : '';

  return `https://www.google.com/maps/dir/?api=1&destination=${destination}${originParam}&travelmode=driving`;
}

function buildAppleMapsUrl({ latitude, longitude, label, origin }) {
  const destination =
    latitude != null && longitude != null
      ? `${latitude},${longitude}`
      : encodeURIComponent(label || '');
  if (!destination) {
    return null;
  }

  const originParam = origin ? `&saddr=${origin.latitude},${origin.longitude}` : '';
  return `http://maps.apple.com/?daddr=${destination}${originParam}`;
}

function buildWazeUrl({ latitude, longitude }) {
  if (latitude == null || longitude == null) {
    return null;
  }
  return `https://waze.com/ul?ll=${latitude},${longitude}&navigate=yes`;
}

function buildShareMapsUrl(args) {
  return buildGoogleMapsUrl(args);
}

async function openExternalUrl(url) {
  if (!url) {
    Alert.alert('Mapa', 'Localização do estabelecimento indisponível.');
    return;
  }

  if (Platform.OS === 'web') {
    try {
      if (typeof window !== 'undefined' && typeof window.open === 'function') {
        window.open(url, '_blank', 'noopener,noreferrer');
        return;
      }
    } catch (_err) {
      Alert.alert('Mapa', 'Erro ao abrir o aplicativo de mapas.');
      console.error(_err);
    }
  }

  try {
    const canOpen = await Linking.canOpenURL(url);
    if (!canOpen) {
      Alert.alert('Mapa', 'Não foi possível abrir o aplicativo de mapas.');
      return;
    }
    await Linking.openURL(url);
  } catch (_err) {
    Alert.alert('Mapa', 'Erro ao abrir o aplicativo de mapas.');
    console.error(_err);
  }
}

export default function EstablishmentDetailsScreen({ navigation, route }) {
  const estabelecimentoId = Number(route.params?.estabelecimentoId);
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [mapPickerVisible, setMapPickerVisible] = useState(false);

  const { width, height } = useWindowDimensions();
  const dynamicHeroHeight = Math.min(height * 0.35, 350);
  const contentMaxWidth = width > 768 ? 700 : '100%';

  const loadDetails = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const result = await getEstablishmentDetails(estabelecimentoId);

      if (!result) {
        setError('Estabelecimento não encontrado.');
        setData(null);
        return;
      }

      setData(result);
    } catch (err) {
      setError(err?.message || 'Não foi possível carregar os detalhes.');
      setData(null);
    } finally {
      setIsLoading(false);
    }
  }, [estabelecimentoId]);

  useEffect(() => {
    loadDetails();
  }, [loadDetails]);

  const mapOptions = useMemo(() => {
    if (!data?.estabelecimento) {
      return [];
    }

    const coords = {
      latitude: data.estabelecimento.latitude,
      longitude: data.estabelecimento.longitude,
      label: data.address,
      origin: data.userLocation,
    };

    const items = [];

    const googleUrl = buildGoogleMapsUrl(coords);
    if (googleUrl) {
      items.push({ key: 'google', label: 'Google Maps', icon: 'map', url: googleUrl });
    }

    const wazeUrl = buildWazeUrl(coords);
    if (wazeUrl) {
      items.push({ key: 'waze', label: 'Waze', icon: 'navigation', url: wazeUrl });
    }

    if (Platform.OS === 'ios') {
      const appleUrl = buildAppleMapsUrl(coords);
      if (appleUrl) {
        items.unshift({ key: 'apple', label: 'Apple Maps', icon: 'map', url: appleUrl });
      }
    }

    return items;
  }, [data]);

  const handleOpenMap = useCallback(() => {
    if (!data?.estabelecimento || mapOptions.length === 0) {
      Alert.alert('Mapa', 'Localização do estabelecimento indisponível.');
      return;
    }
    setMapPickerVisible(true);
  }, [data, mapOptions.length]);

  const handlePickMapOption = useCallback(async (item) => {
    setMapPickerVisible(false);
    await openExternalUrl(item.url);
  }, []);

  const handleShare = useCallback(async () => {
    if (!data?.estabelecimento) {
      return;
    }

    const nome = data.estabelecimento.nome;
    const address = data.address;
    const mapsUrl = buildShareMapsUrl({
      latitude: data.estabelecimento.latitude,
      longitude: data.estabelecimento.longitude,
      label: address,
    });

    const message = [`Confira ${nome} no ShopSmart!`, address, mapsUrl].filter(Boolean).join('\n');

    if (Platform.OS === 'web') {
      try {
        if (typeof navigator !== 'undefined' && navigator.share) {
          await navigator.share({ title: nome, text: message, url: mapsUrl || undefined });
          return;
        }

        if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(message);
          if (typeof window !== 'undefined' && typeof window.alert === 'function') {
            window.alert('Link copiado para a área de transferência.');
          }
          return;
        }
      } catch (_err) {
        Alert.alert('Compartilhar', 'Não foi possível compartilhar agora.');
        console.error(_err);
      }
    }

    try {
      await Share.share({
        title: nome,
        message,
        url: mapsUrl || undefined,
      });
    } catch (_err) {
      Alert.alert('Compartilhar', 'Não foi possível compartilhar agora.');
    }
  }, [data]);

  if (isLoading) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <StatusBar style="light" />
        <View style={styles.notFoundContainer}>
          <ActivityIndicator size="large" color={brandColors.actionSecondary || '#f3a537'} />
        </View>
      </SafeAreaView>
    );
  }

  if (error || !data) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <StatusBar style="light" />

        <View style={styles.notFoundContainer}>
          <Text style={styles.notFoundTitle}>{error || 'Estabelecimento não encontrado.'}</Text>
          <Pressable style={styles.routeButton} onPress={() => navigation.goBack()}>
            <Text style={styles.routeButtonText}>Voltar</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const { estabelecimento, address, distanceLabel, statusLabel, isOpen } = data;
  const scheduleText = estabelecimento.horario_funcionamento;
  const coverImage = estabelecimento.imagem_url || DEFAULT_COVER_IMAGE;
  const logoImage = estabelecimento.imagem_url || DEFAULT_COVER_IMAGE;
  const statusDotColor = isOpen === false ? '#d62828' : '#15b600';

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar style="light" />

      <ScrollView
        style={styles.container}
        contentContainerStyle={{ flexGrow: 1, alignItems: 'center' }}
        showsVerticalScrollIndicator={false}
        contentInsetAdjustmentBehavior="never"
        bounces={false}
        overScrollMode="never"
      >
        <View style={[styles.heroWrapper, { width: '100%', height: dynamicHeroHeight }]}>
          <ImageBackground
            source={{ uri: coverImage }}
            style={[styles.heroImage, { height: '100%' }]}
          >
            <View style={styles.heroOverlay} />

            <View style={styles.heroTopBar}>
              <Pressable style={styles.iconButton} onPress={() => navigation.goBack()}>
                <Ionicons name="chevron-back" size={28} color="#ffcf51" />
              </Pressable>

              <Pressable style={styles.iconButton} onPress={handleShare}>
                <Ionicons name="share-social" size={24} color="#ffcf51" />
              </Pressable>
            </View>
          </ImageBackground>

          <View style={styles.logoCard}>
            <Image source={{ uri: logoImage }} style={styles.logoImage} />
          </View>
        </View>

        <View
          style={[
            styles.detailsSection,
            { width: '100%', maxWidth: contentMaxWidth, alignSelf: 'center' },
          ]}
        >
          <Text style={styles.title}>{estabelecimento.nome}</Text>

          <View style={styles.statusBadge}>
            <View style={[styles.statusDot, { backgroundColor: statusDotColor }]} />
            <Text style={styles.statusText}>{statusLabel}</Text>
          </View>

          <InfoCard iconName="location-on" title="Endereço">
            <Text style={styles.infoBody}>{address}</Text>
          </InfoCard>

          <InfoCard iconName="access-time" title="Horário de funcionamento">
            <Text style={styles.infoBody}>{scheduleText || 'Horário indisponível.'}</Text>
          </InfoCard>

          <InfoCard iconName="directions-car" title="Distância">
            <Text style={styles.infoBody}>{distanceLabel}</Text>
          </InfoCard>

          <Pressable style={styles.routeButton} onPress={handleOpenMap}>
            <Text style={styles.routeButtonText}>Ver a rota no mapa</Text>
          </Pressable>
        </View>
      </ScrollView>

      <Modal
        animationType="fade"
        transparent
        visible={mapPickerVisible}
        onRequestClose={() => setMapPickerVisible(false)}
      >
        <Pressable style={styles.modalBackdrop} onPress={() => setMapPickerVisible(false)}>
          <Pressable style={styles.modalCard} onPress={() => {}}>
            <Text style={styles.modalTitle}>Abrir rota com</Text>
            <Text style={styles.modalSubtitle}>Escolha o aplicativo de navegação:</Text>

            {mapOptions.map((item) => (
              <Pressable
                key={item.key}
                style={styles.modalOption}
                onPress={() => handlePickMapOption(item)}
              >
                <MaterialIcons
                  name={item.icon}
                  size={22}
                  color={brandColors.actionSecondary}
                  style={{ marginRight: 12 }}
                />
                <Text style={styles.modalOptionText}>{item.label}</Text>
              </Pressable>
            ))}

            <Pressable style={styles.modalCancel} onPress={() => setMapPickerVisible(false)}>
              <Text style={styles.modalCancelText}>Cancelar</Text>
            </Pressable>
          </Pressable>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}
