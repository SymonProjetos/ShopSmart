import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@ShopSmart:recentlyViewed';
const MAX_ITEMS = 10;

export async function addRecentlyViewed(produto) {
  try {
    const existing = await getRecentlyViewed();
    const filtered = existing.filter((p) => p.id !== produto.id);
    const updated = [
      {
        id: produto.id,
        nome: produto.nome,
        imagem: produto.imagem_url,
        categoriaId: produto.categoriaId ?? produto.categoria_id,
      },
      ...filtered,
    ].slice(0, MAX_ITEMS);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('Erro ao salvar item visualizado:', error.message);
  }
}

export async function getRecentlyViewed() {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Erro ao ler itens visualizados:', error.message);
    return [];
  }
}
