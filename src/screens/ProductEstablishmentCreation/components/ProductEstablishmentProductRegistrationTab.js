import React, { useMemo, useState, useEffect, useCallback } from 'react';
import {
  Image,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ActivityIndicator,
  Alert,
  Platform,
  ScrollView,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Ionicons } from '@expo/vector-icons';
import { styles } from './ProductEstablishmentTabs.styles';

import * as ProductRegistrationService from '../../../services/ProductRegistration/ProductRegistrationService';

const removerAcentos = (texto) => {
  if (!texto) return '';
  return texto
    .toString()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
};

function ProductSelector({
  isOpen,
  onToggle,
  options,
  placeholder,
  selectedValue,
  onSelect,
  onChangeText,
  disabled,
}) {
  const searchLower = removerAcentos(selectedValue);

  const filteredOptions = options.filter((opt) => removerAcentos(opt).includes(searchLower));

  return (
    <View style={[styles.selectorWrapper, disabled && { opacity: 0.6 }]}>
      <View
        style={[
          styles.selectorInput,
          {
            flexDirection: 'row',
            alignItems: 'center',
            paddingVertical: 0,
            backgroundColor: disabled ? '#f5f5f5' : '#ffffff',
          },
        ]}
      >
        <TextInput
          editable={!disabled}
          style={[
            styles.selectorInputText,
            selectedValue ? styles.selectedText : styles.placeholderText,
            {
              flex: 1,
              height: '100%',
              paddingVertical: 12,
              color: disabled ? '#FFFFFF' : '#091e2d',
            },
          ]}
          value={selectedValue}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#FFFFF"
          onFocus={() => {
            if (!disabled && !isOpen) onToggle();
          }}
        />
        <TouchableOpacity
          onPress={() => {
            if (!disabled) onToggle();
          }}
          style={{ padding: 10, marginRight: -10 }}
          disabled={disabled}
        >
          <Ionicons name="chevron-down" size={18} color="#8d959d" />
        </TouchableOpacity>
      </View>

      {isOpen && !disabled && filteredOptions.length > 0 && (
        <View style={styles.selectorOptions}>
          {filteredOptions.map((option) => (
            <TouchableOpacity
              key={option}
              style={styles.selectorOption}
              onPress={() => onSelect(option)}
            >
              <Text style={styles.selectorOptionText}>{option}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
}

function EstablishmentSelector({
  isOpen,
  onToggle,
  options,
  placeholder,
  selectedValue,
  onSelect,
  onChangeText,
  onAdd,
}) {
  const searchLower = removerAcentos(selectedValue);

  const filteredOptions = options.filter((opt) => {
    const nome = removerAcentos(opt.nome);
    const cep = removerAcentos(opt.cep);
    const logradouro = removerAcentos(opt.logradouro);
    return (
      nome.includes(searchLower) || cep.includes(searchLower) || logradouro.includes(searchLower)
    );
  });

  return (
    <View style={styles.selectorWrapper}>
      <View
        style={[
          styles.selectorInput,
          { flexDirection: 'row', alignItems: 'center', paddingVertical: 0 },
        ]}
      >
        <TextInput
          style={[
            styles.selectorInputText,
            selectedValue ? styles.selectedText : styles.placeholderText,
            { flex: 1, height: '100%', paddingVertical: 12 },
          ]}
          value={selectedValue}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#8d959d"
          onFocus={() => {
            if (!isOpen) onToggle();
          }}
        />

        <TouchableOpacity onPress={onAdd} style={{ padding: 10, marginRight: 0 }}>
          <View style={{ width: 24, height: 24, justifyContent: 'center', alignItems: 'center' }}>
            <Ionicons name="storefront-outline" size={20} color="#ffcf51" />
            <View
              style={{
                position: 'absolute',
                bottom: -2,
                right: -4,
                backgroundColor: '#091e2d',
                borderRadius: 6,
                width: 12,
                height: 12,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Ionicons name="add" size={10} color="#ffcf51" style={{ fontWeight: 'bold' }} />
            </View>
          </View>
        </TouchableOpacity>

        <TouchableOpacity onPress={onToggle} style={{ padding: 10, marginRight: -10 }}>
          <Ionicons name="chevron-down" size={18} color="#8d959d" />
        </TouchableOpacity>
      </View>

      {isOpen && (
        <View style={styles.selectorOptions}>
          {filteredOptions.map((option) => (
            <TouchableOpacity
              key={option.id}
              style={styles.selectorOption}
              onPress={() => onSelect(option.nome)}
            >
              <Text style={styles.selectorOptionText}>{option.nome}</Text>
              <Text style={{ fontSize: 12, color: '#8d959d' }}>
                {option.logradouro}
                {option.cep ? ` • ${option.cep}` : ''}
              </Text>
            </TouchableOpacity>
          ))}
          {filteredOptions.length === 0 && (
            <TouchableOpacity style={styles.selectorOption} onPress={onAdd}>
              <Text style={[styles.selectorOptionText, { color: '#ffcf51' }]}>
                + Cadastrar novo estabelecimento
              </Text>
            </TouchableOpacity>
          )}
        </View>
      )}
    </View>
  );
}

export default function ProductEstablishmentProductRegistrationTab({ showToast, setTab }) {
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [productName, setProductName] = useState('');
  const [productEstablishment, setProductEstablishment] = useState('');
  const [productPrice, setProductPrice] = useState('');
  const [productImageUri, setProductImageUri] = useState(null);

  const [productsData, setProductsData] = useState([]);
  const [rawData, setRawData] = useState({ categorias: [], estabelecimentos: [], precos: [] });

  const [editingProductId, setEditingProductId] = useState(null);
  const [brandOpen, setBrandOpen] = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [establishmentOpen, setEstablishmentOpen] = useState(false);
  const [productNameOpen, setProductNameOpen] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const data = await ProductRegistrationService.getInitialData();
      setProductsData(data.produtos || []);
      setRawData({
        categorias: data.categorias || [],
        estabelecimentos: data.estabelecimentos || [],
        precos: data.precos || [],
      });
    } catch (_error) {
      showToast('Erro ao sincronizar com o servidor', 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const availableBrands = useMemo(() => {
    const uniqueBrands = new Set([
      ...productsData
        .map((p) => p.marca)
        .filter((val) => typeof val === 'string' && val.trim() !== ''),
    ]);
    return [...uniqueBrands].sort();
  }, [productsData]);

  const availableCategories = useMemo(() => {
    const uniqueCategories = new Set([
      ...rawData.categorias
        .map((c) => c.nome)
        .filter((val) => typeof val === 'string' && val.trim() !== ''),
    ]);
    return [...uniqueCategories].sort();
  }, [rawData.categorias]);

  const availableProductNames = useMemo(() => {
    const uniqueNames = new Set([
      ...productsData
        .map((p) => p.nome)
        .filter((val) => typeof val === 'string' && val.trim() !== ''),
    ]);
    return [...uniqueNames].sort();
  }, [productsData]);

  const products = useMemo(() => {
    return productsData.map((produto) => {
      const category = rawData.categorias.find(
        (item) => String(item.id) === String(produto.categoriaId || produto.categoria_id),
      );

      const productPrices = rawData.precos
        .filter((item) => String(item.produtoId || item.produto_id) === String(produto.id))
        .sort((first, second) => Number(first.valor) - Number(second.valor));

      const referencePrice = productPrices[0];

      const establishment = referencePrice
        ? rawData.estabelecimentos.find(
            (item) =>
              String(item.id) ===
              String(referencePrice.estabelecimentoId || referencePrice.estabelecimento_id),
          )
        : null;

      return {
        id: String(produto.id),
        sourceProductId: produto.id,
        name: produto.nome || '',
        brand: produto.marca || '',
        category: category?.nome || 'Outros',
        establishment: establishment?.nome || '',
        price: referencePrice
          ? ProductRegistrationService.formatPriceLabel(referencePrice.valor)
          : '',
        imageUri: produto.imagem_url || null,
      };
    });
  }, [productsData, rawData]);

  const filteredProducts = useMemo(() => {
    const termoBusca = removerAcentos(search.trim());
    if (!termoBusca) return [];

    return products.filter((product) => {
      const alvo = removerAcentos(
        `${product.name} ${product.brand} ${product.category} ${product.establishment}`,
      );
      return alvo.includes(termoBusca);
    });
  }, [products, search]);

  const productFieldsFilled =
    productName.trim() &&
    selectedBrand &&
    selectedCategory &&
    productEstablishment.trim() &&
    productPrice.trim();

  const isExistingProduct = useMemo(() => {
    const nomeBuscado = removerAcentos(productName.trim());
    if (!nomeBuscado) return false;

    return productsData.some((p) => removerAcentos(p.nome) === nomeBuscado);
  }, [productsData, productName]);

  const shouldBlockProductFields = !editingProductId && isExistingProduct;

  const resetProductForm = () => {
    setSelectedBrand('');
    setSelectedCategory('');
    setProductName('');
    setProductEstablishment('');
    setProductPrice('');
    setProductImageUri(null);
    setEditingProductId(null);
    setBrandOpen(false);
    setCategoryOpen(false);
    setEstablishmentOpen(false);
    setProductNameOpen(false);
  };

  const handleSelectProductName = (selectedName) => {
    setProductName(selectedName);
    setProductNameOpen(false);

    const existing = productsData.find(
      (p) => removerAcentos(p.nome) === removerAcentos(selectedName),
    );
    if (existing) {
      setSelectedBrand(existing.marca || '');
      const cat = rawData.categorias.find(
        (c) => String(c.id) === String(existing.categoriaId || existing.categoria_id),
      );
      if (cat) setSelectedCategory(cat.nome);
      if (existing.imagem_url) setProductImageUri(existing.imagem_url);
    }
  };

  const showImageOptions = () => {
    if (shouldBlockProductFields) {
      showToast('Este produto já existe. Suas informações não podem ser editadas aqui.', 'error');
      return;
    }

    if (Platform.OS === 'web') {
      const useCamera = window.confirm(
        'Pressione OK para abrir a Câmera ou Cancelar para escolher da Galeria.',
      );
      if (useCamera) {
        ProductRegistrationService.takePhoto()
          .then((uri) => {
            if (uri) setProductImageUri(uri);
          })
          .catch((error) => showToast(error.message, 'error'));
      } else {
        ProductRegistrationService.pickImage()
          .then((uri) => {
            if (uri) setProductImageUri(uri);
          })
          .catch((error) => showToast(error.message, 'error'));
      }
      return;
    }

    Alert.alert('Foto do Produto', 'Escolha a origem da imagem', [
      {
        text: 'Tirar Foto (Câmera)',
        onPress: async () => {
          try {
            const uri = await ProductRegistrationService.takePhoto();
            if (uri) setProductImageUri(uri);
          } catch (error) {
            showToast(error.message, 'error');
          }
        },
      },
      {
        text: 'Escolher da Galeria',
        onPress: async () => {
          try {
            const uri = await ProductRegistrationService.pickImage();
            if (uri) setProductImageUri(uri);
          } catch (error) {
            showToast(error.message, 'error');
          }
        },
      },
      { text: 'Cancelar', style: 'cancel' },
    ]);
  };

  const handleSaveProduct = async () => {
    if (!productFieldsFilled) {
      showToast('Preencha todos os campos antes de salvar', 'error');
      return;
    }

    const estExists = rawData.estabelecimentos.find(
      (e) => removerAcentos(e.nome) === removerAcentos(productEstablishment),
    );

    if (!estExists) {
      showToast('Estabelecimento não encontrado. Cadastre-o primeiro.', 'error');
      if (setTab) setTab('establishment');
      return;
    }

    setLoading(true);
    try {
      const formData = {
        name: productName,
        brand: selectedBrand,
        category: selectedCategory,
        establishment: productEstablishment,
        price: productPrice,
        imageUri: productImageUri,
      };

      await ProductRegistrationService.saveProductComplete(formData, editingProductId);
      showToast(editingProductId ? 'Produto atualizado!' : 'Produto cadastrado!');
      resetProductForm();
      await loadData();
    } catch (_error) {
      showToast('Erro ao salvar produto', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleEditProduct = (product) => {
    setEditingProductId(product.id);
    setProductName(product.name);
    setSelectedBrand(product.brand);
    setSelectedCategory(product.category);
    setProductEstablishment(product.establishment);
    setProductPrice(product.price);
    setProductImageUri(product.imageUri || null);
    setBrandOpen(false);
    setCategoryOpen(false);
    setSearch('');
  };

  const handleDeleteProduct = async (productId) => {
    setLoading(true);
    try {
      await ProductRegistrationService.deleteProduct(productId);
      showToast('Produto excluído com sucesso!');
      if (editingProductId === productId) resetProductForm();
      await loadData();
    } catch (_error) {
      showToast('Erro ao excluir produto', 'error');
    } finally {
      setLoading(false);
    }
  };

  const renderProductCard = ({ item }) => (
    <View style={styles.productCard}>
      <View style={styles.productRow}>
        {item.imageUri ? (
          <Image source={{ uri: item.imageUri }} style={styles.productImage} />
        ) : (
          <View
            style={[
              styles.productImage,
              { backgroundColor: '#f0f0f0', justifyContent: 'center', alignItems: 'center' },
            ]}
          >
            <MaterialIcons name="image-not-supported" size={24} color="#8d959d" />
          </View>
        )}
        <View style={styles.productInfo}>
          <Text style={styles.productName}>{item.name}</Text>
          <Text style={styles.productMeta}>
            {item.brand} • {item.category}
          </Text>
          <Text style={styles.productMeta}>{item.establishment}</Text>
        </View>
      </View>
      <View style={styles.actionsRow}>
        <Text style={styles.productPrice}>R$ {item.price}</Text>
        <View style={styles.actionButtons}>
          <TouchableOpacity onPress={() => handleEditProduct(item)} style={styles.actionButtonEdit}>
            <Text style={styles.actionText}>Editar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => handleDeleteProduct(item.id)}
            style={[styles.actionButtonDelete, { backgroundColor: '#c52828' }]}
          >
            <Text style={[styles.actionText, { color: '#FFFFFF' }]}>Excluir</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      {loading && products.length === 0 ? (
        <ActivityIndicator size="large" color="#fdb959" style={{ flex: 1 }} />
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 4, paddingBottom: 100 }}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.searchWrapper}>
            <Text style={styles.searchLabel}>Buscar um produto existente</Text>
            <View style={styles.searchContainer}>
              <Ionicons name="search" size={20} color="#fdb959" style={{ marginRight: 10 }} />
              <TextInput
                value={search}
                onChangeText={setSearch}
                placeholder="Ex: Arroz, Feijão..."
                placeholderTextColor="#8d959d"
                style={{ flex: 1, color: '#091e2d', fontSize: 15 }}
              />
            </View>

            {search.trim().length > 0 && (
              <View
                style={{
                  backgroundColor: '#ffffff',
                  borderWidth: 1,
                  borderColor: '#e0e0e0',
                  borderRadius: 8,
                  marginTop: 4,
                  maxHeight: 220,
                  overflow: 'hidden',
                  elevation: 2,
                  zIndex: 10,
                }}
              >
                {filteredProducts.length > 0 ? (
                  filteredProducts.slice(0, 5).map((product) => (
                    <TouchableOpacity
                      key={`suggest-${product.id}`}
                      style={{ padding: 15, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' }}
                      onPress={() => {
                        setSearch('');
                        handleSelectProductName(product.name);
                        setProductEstablishment('');
                        setProductPrice('');
                        setEditingProductId(null);
                      }}
                    >
                      <Text style={{ fontSize: 16, color: '#091e2d', fontWeight: '500' }}>
                        {product.name}
                      </Text>
                      <Text style={{ fontSize: 12, color: '#8d959d', marginTop: 2 }}>
                        Toque para usar como base • {product.brand}
                      </Text>
                    </TouchableOpacity>
                  ))
                ) : (
                  <View style={{ padding: 15 }}>
                    <Text style={{ color: '#8d959d' }}>
                      Produto novo! Continue preenchendo abaixo.
                    </Text>
                  </View>
                )}
              </View>
            )}
          </View>

          {search.trim().length > 0 && filteredProducts.length > 0 && (
            <View style={{ marginTop: 10, marginBottom: 20 }}>
              <View style={styles.listHeader}>
                <Text style={styles.listTitle}>Produtos encontrados</Text>
                <Text style={styles.listCounter}>{filteredProducts.length}</Text>
              </View>
              {filteredProducts.map((item) => (
                <View key={item.id}>{renderProductCard({ item })}</View>
              ))}
            </View>
          )}

          <TouchableOpacity
            style={[styles.imagePlaceholder, shouldBlockProductFields && { opacity: 0.6 }]}
            activeOpacity={0.7}
            onPress={() => {
              if (!shouldBlockProductFields) showImageOptions();
              else
                showToast(
                  'Este produto já existe. Suas informações base não podem ser editadas aqui.',
                  'error',
                );
            }}
          >
            {productImageUri ? (
              <Image source={{ uri: productImageUri }} style={styles.imagePreview} />
            ) : (
              <>
                <MaterialIcons name="add-photo-alternate" size={40} color="#091e2d" />
                <Text style={styles.imageText}>Toque para adicionar foto</Text>
              </>
            )}
          </TouchableOpacity>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Marca</Text>
            <ProductSelector
              isOpen={brandOpen}
              onToggle={() => {
                setBrandOpen(!brandOpen);
                setCategoryOpen(false);
              }}
              options={availableBrands}
              placeholder="Selecione ou digite a marca"
              selectedValue={selectedBrand}
              onSelect={(value) => {
                setSelectedBrand(value);
                setBrandOpen(false);
              }}
              onChangeText={(text) => {
                setSelectedBrand(text);
                if (!brandOpen) setBrandOpen(true);
              }}
              disabled={shouldBlockProductFields}
            />
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Nome do Produto</Text>
            <ProductSelector
              isOpen={productNameOpen}
              onToggle={() => {
                setProductNameOpen(!productNameOpen);
                setBrandOpen(false);
                setCategoryOpen(false);
                setEstablishmentOpen(false);
              }}
              options={availableProductNames}
              placeholder="Ex: Massa de Tomate"
              selectedValue={productName}
              onSelect={handleSelectProductName}
              onChangeText={(text) => {
                setProductName(text);
                if (!productNameOpen) setProductNameOpen(true);
              }}
            />
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Categoria</Text>
            <ProductSelector
              isOpen={categoryOpen}
              onToggle={() => {
                setCategoryOpen(!categoryOpen);
                setBrandOpen(false);
              }}
              options={availableCategories}
              placeholder="Selecione ou digite a categoria"
              selectedValue={selectedCategory}
              onSelect={(value) => {
                setSelectedCategory(value);
                setCategoryOpen(false);
              }}
              onChangeText={(text) => {
                setSelectedCategory(text);
                if (!categoryOpen) setCategoryOpen(true);
              }}
              disabled={shouldBlockProductFields}
            />
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Estabelecimento</Text>
            <EstablishmentSelector
              isOpen={establishmentOpen}
              onToggle={() => {
                setEstablishmentOpen(!establishmentOpen);
                setBrandOpen(false);
                setCategoryOpen(false);
              }}
              options={rawData.estabelecimentos}
              placeholder="Busque por nome, CEP ou endereço"
              selectedValue={productEstablishment}
              onSelect={(value) => {
                setProductEstablishment(value);
                setEstablishmentOpen(false);
              }}
              onChangeText={(text) => {
                setProductEstablishment(text);
                if (!establishmentOpen) setEstablishmentOpen(true);
              }}
              onAdd={() => {
                if (setTab) setTab('establishment');
              }}
            />
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Preço</Text>
            <View style={styles.priceWrapper}>
              <Text style={styles.pricePrefix}>R$</Text>
              <TextInput
                value={productPrice}
                onChangeText={(value) =>
                  setProductPrice(ProductRegistrationService.formatPriceInput(value))
                }
                placeholder="0,00"
                placeholderTextColor="#8d959d"
                keyboardType="numeric"
                style={styles.priceInput}
              />
            </View>
          </View>

          <TouchableOpacity
            style={[styles.saveButton, loading && { opacity: 0.7 }, { marginTop: 10 }]}
            onPress={handleSaveProduct}
            activeOpacity={0.8}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.saveButtonText}>
                {editingProductId ? 'Atualizar Produto' : 'Cadastrar Produto'}
              </Text>
            )}
          </TouchableOpacity>
        </ScrollView>
      )}
    </View>
  );
}
