import { apiGet } from '../api/apiAxios';
import { getCurrentUserLocation, calculateDistance } from '../Location/LocationService';

const DAY_PT = {
  0: 'dom',
  1: 'seg',
  2: 'ter',
  3: 'qua',
  4: 'qui',
  5: 'sex',
  6: 'sab',
};

const WEEKDAY_ORDER = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'];

function stripAccents(value) {
  const decomposed = String(value || '').normalize('NFD');
  let result = '';

  for (let i = 0; i < decomposed.length; i += 1) {
    const code = decomposed.charCodeAt(i);
    if (code < 0x0300 || code > 0x036f) {
      result += decomposed[i];
    }
  }

  return result;
}

function normalizeWeekday(value) {
  const lower = stripAccents(value).trim().toLowerCase().slice(0, 3);

  return WEEKDAY_ORDER.includes(lower) ? lower : null;
}

function parseScheduleString(schedule) {
  if (!schedule) {
    return null;
  }

  const text = stripAccents(schedule).toLowerCase();
  const rangeMatch = text.match(
    /([a-z]+)\s+(?:a|ate)\s+([a-z]+).*?(\d{1,2})(?::(\d{2}))?\s*(?:as|a|ate)\s*(\d{1,2})(?::(\d{2}))?/,
  );

  if (!rangeMatch) {
    return null;
  }

  const startDay = normalizeWeekday(rangeMatch[1]);
  const endDay = normalizeWeekday(rangeMatch[2]);
  const startHour = Number(rangeMatch[3]);
  const startMinute = Number(rangeMatch[4] || 0);
  const endHour = Number(rangeMatch[5]);
  const endMinute = Number(rangeMatch[6] || 0);

  if (!startDay || !endDay || Number.isNaN(startHour) || Number.isNaN(endHour)) {
    return null;
  }

  return { startDay, endDay, startHour, startMinute, endHour, endMinute };
}

function isOpenNow(schedule) {
  const parsed = parseScheduleString(schedule);
  if (!parsed) {
    return null;
  }

  const now = new Date();
  const currentDay = DAY_PT[now.getDay()];
  const startIndex = WEEKDAY_ORDER.indexOf(parsed.startDay);
  const endIndex = WEEKDAY_ORDER.indexOf(parsed.endDay);
  const todayIndex = WEEKDAY_ORDER.indexOf(currentDay);

  const dayInRange =
    startIndex <= endIndex
      ? todayIndex >= startIndex && todayIndex <= endIndex
      : todayIndex >= startIndex || todayIndex <= endIndex;
  if (!dayInRange) {
    return false;
  }

  const minutesNow = now.getHours() * 60 + now.getMinutes();
  const minutesStart = parsed.startHour * 60 + parsed.startMinute;
  const minutesEnd = parsed.endHour * 60 + parsed.endMinute;

  return minutesNow >= minutesStart && minutesNow <= minutesEnd;
}

function buildAddress(establishment) {
  return [
    establishment.logradouro,
    establishment.numero,
    establishment.bairro,
    establishment.cidade,
    establishment.cep,
  ]
    .filter(Boolean)
    .join(' - ');
}

export async function getEstablishmentDetails(estabelecimentoId) {
  if (!estabelecimentoId) {
    return null;
  }

  const [estabelecimento, userLocation] = await Promise.all([
    apiGet(`/660/estabelecimentos/${estabelecimentoId}`),
    getCurrentUserLocation(),
  ]);

  if (!estabelecimento) {
    return null;
  }

  let distanceKm = null;
  let distanceLabel = 'Distância Indisponível';

  if (userLocation && estabelecimento.latitude != null && estabelecimento.longitude != null) {
    const km = calculateDistance(
      userLocation.latitude,
      userLocation.longitude,
      parseFloat(estabelecimento.latitude),
      parseFloat(estabelecimento.longitude),
    );

    if (km != null) {
      distanceKm = km;
      distanceLabel = km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(1)} km`;
    }
  }

  const open = isOpenNow(estabelecimento.horario_funcionamento);

  return {
    estabelecimento,
    address: buildAddress(estabelecimento) || 'Endereço Indisponível',
    distanceKm,
    distanceLabel,
    userLocation,
    isOpen: open,
    statusLabel: open === null ? 'Horário Indisponível' : open ? 'Aberto Agora' : 'Fechado Agora',
  };
}
