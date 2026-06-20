import { apiAxios } from '../api/apiAxios';
import * as ImagePicker from 'expo-image-picker';

export const formatPriceInput = (value) => String(value || '').replace(/[^\d,.-]/g, '');

export const formatPriceLabel = (value) => {
  const normalized = String(value || '').replace(',', '.');
  const numeric = parseFloat(normalized);
  return isNaN(numeric) ? '0,00' : numeric.toFixed(2).replace('.', ',');
};

export const getInitialData = async () => {
  const [resProd, resCat, resEst, resPrecos] = await Promise.all([
    apiAxios.get('/produtos'),
    apiAxios.get('/categorias'),
    apiAxios.get('/estabelecimentos'),
    apiAxios.get('/precos'),
  ]);

  return {
    produtos: resProd.data,
    categorias: resCat.data,
    estabelecimentos: resEst.data,
    precos: resPrecos.data,
  };
};

export const pickImage = async () => {
  const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!permission.granted) throw new Error('permissão de galeria negada');

  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    allowsEditing: true,
    aspect: [4, 3],
    quality: 0.7,
    base64: true,
  });
  if (!result.canceled && result.assets.length > 0) {
    const asset = result.assets[0];
    return asset.base64 ? `data:image/jpeg;base64,${asset.base64}` : asset.uri;
  }
  return null;
};

export const takePhoto = async () => {
  const permission = await ImagePicker.requestCameraPermissionsAsync();
  if (!permission.granted) throw new Error('Permissão de câmera negada');

  const result = await ImagePicker.launchCameraAsync({
    allowsEditing: true,
    aspect: [4, 3],
    quality: 0.7,
    base64: true,
  });
  if (!result.canceled && result.assets.length > 0) {
    const asset = result.assets[0];
    return asset.base64 ? `data:image/jpeg;base64,${asset.base64}` : asset.uri;
  }
  return null;
};

const ensureCategory = async (name) => {
  const { data: categorias } = await apiAxios.get(`/categorias?nome_like=${name}`);
  const existing = categorias.find((c) => c.nome.toLowerCase() === name.toLowerCase());
  if (existing) return existing;
  const { data: newCat } = await apiAxios.post('/categorias', { nome: name });
  return newCat;
};

const ensureEstablishment = async (name) => {
  const { data: ests } = await apiAxios.get(`/estabelecimentos?nome_like=${name}`);
  const existing = ests.find((e) => e.nome.toLowerCase() === name.toLowerCase());
  if (existing) return existing;
  const { data: newEst } = await apiAxios.post('/estabelecimentos', {
    nome: name,
    tipo: 'Supermercado',
    imagem_url: null,
    cidade: 'Não informado',
  });
  return newEst;
};

export const saveProductComplete = async (formData, editingId) => {
  const { name, brand, category, establishment, price, imageUri } = formData;
  // VALIDAÇÕES
  if (!name?.trim()) {
    throw new Error('Nome do produto é obrigatório');
  }
  if (!brand?.trim()) {
    throw new Error('Marca do produto é obrigatória');
  }
  if (!category?.trim()) {
    throw new Error('Categoria é obrigatória');
  }
  if (!establishment?.trim()) {
    throw new Error('Estabelecimento é obrigatório');
  }
  if (!price?.trim()) {
    throw new Error('Preço é obrigatório');
  }
  const priceNumeric = parseFloat(price.replace(',', '.'));

  if (isNaN(priceNumeric) || priceNumeric <= 0) {
    throw new Error('Preço inválido');
  }
  const cat = await ensureCategory(category);
  const est = await ensureEstablishment(establishment);

  let savedProduct;

  if (editingId) {
    const productPayload = {
      nome: name,
      marca: brand,
      categoriaId: cat.id,
      imagem_url: imageUri || null,
    };

    const { data } = await apiAxios.put(`/produtos/${editingId}`, productPayload);

    savedProduct = data;
  } else {
    const { data: existingProds } = await apiAxios.get(
      `/produtos?nome=${encodeURIComponent(name)}&marca=${encodeURIComponent(brand)}&categoriaId=${cat.id}`,
    );

    if (existingProds && existingProds.length > 0) {
      savedProduct = existingProds[0];
    } else {
      const productPayload = {
        nome: name,
        marca: brand,
        categoriaId: cat.id,
        imagem_url: imageUri || null,
      };
      const { data } = await apiAxios.post('/produtos', productPayload);

      savedProduct = data;
    }
  }
  const { data: existingPrices } = await apiAxios.get(
    `/precos?produtoId=${savedProduct.id}&estabelecimentoId=${est.id}`,
  );

  const pricePayload = {
    produtoId: savedProduct.id,
    estabelecimentoId: est.id,
    valor: priceNumeric,
    data_registro: new Date().toISOString(),
  };
  if (existingPrices && existingPrices.length > 0) {
    await apiAxios.put(`/precos/${existingPrices[0].id}`, pricePayload);
  } else {
    await apiAxios.post('/precos', pricePayload);
  }
  return savedProduct;
};

export const deleteProduct = async (productId) => {
  const { data: prices } = await apiAxios.get(`/precos?produtoId=${productId}`);

  await Promise.all(prices.map((p) => apiAxios.delete(`/precos/${p.id}`)));

  await apiAxios.delete(`/produtos/${productId}`);
};
