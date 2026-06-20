import * as Location from 'expo-location';

let cachedLocation = null;
let lastCacheTime = 0;
const CACHE_DURATION_MS = 3 * 60 * 1000; // 3 minutos

export const getCurrentUserLocation = async () => {
  const now = Date.now();
  if (cachedLocation && now - lastCacheTime < CACHE_DURATION_MS) {
    return cachedLocation;
  }

  try {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      console.warn('Permissão de localização negada pelo usuário.');
      return null;
    }

    let location = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Balanced,
      mayShowUserSettingsDialog: true,
    });

    const newLocation = {
      latitude: location.coords.latitude,
      longitude: location.coords.longitude,
    };

    cachedLocation = newLocation;
    lastCacheTime = Date.now();
    return newLocation;
  } catch (_error) {
    console.warn('getCurrentPositionAsync falhou, tentando getLastKnownPositionAsync...');

    try {
      let lastKnownLocation = await Location.getLastKnownPositionAsync({});
      if (lastKnownLocation) {
        const fallbackLocation = {
          latitude: lastKnownLocation.coords.latitude,
          longitude: lastKnownLocation.coords.longitude,
        };
        cachedLocation = fallbackLocation;
        lastCacheTime = Date.now();
        return fallbackLocation;
      }
    } catch (fallbackError) {
      console.error('Falha também no getLastKnownPositionAsync:', fallbackError.message);
    }

    console.error('Erro final ao buscar localização do usuário.');
    return null;
  }
};

export const calculateDistance = (lat1, lon1, lat2, lon2) => {
  if (!lat1 || !lon1 || !lat2 || !lon2) return null;

  const R = 6371;
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;

  return distance;
};
