import * as ImagePicker from 'expo-image-picker';
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  FlatList,
  ScrollView,
  Image,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { styles as estilos } from './EstablishmentRegistrationTab.styles';
import Toast from '../../../components/Toast/Toast';
import { apiPost } from '../../../services/api/apiAxios';

const IS_DEV_MODE = process.env.EXPO_PUBLIC_DEV_MODE === 'true';

const CampoDeEntrada = ({
  titulo,
  placeholder,
  valor,
  onChangeText,
  keyboardType,
  obrigatorio,
  editable = true,
}) => (
  <View style={estilos.containerCampo}>
    <Text style={estilos.rotulo}>
      {titulo}
      {obrigatorio && <Text style={estilos.asteriscoObrigatorio}> *</Text>}
    </Text>
    <TextInput
      style={[estilos.entrada, !editable && { backgroundColor: '#f0f0f0', color: '#888' }]}
      placeholder={placeholder}
      placeholderTextColor="#A0A0A0"
      value={valor}
      onChangeText={onChangeText}
      keyboardType={keyboardType || 'default'}
      editable={editable}
    />
  </View>
);

export default function EstablishmentRegistrationTab({ navigation }) {
  const [registroConcluido, setRegistroConcluido] = useState(false);
  const diasDaSemana = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];

  const [nome, setNome] = useState('');
  const [cep, setCep] = useState('');
  const [logradouro, setLogradouro] = useState('');
  const [numero, setNumero] = useState('');
  const [bairro, setBairro] = useState('');
  const [cidade, setCidade] = useState('');
  const [uf, setUf] = useState('');
  const [latitude, setLatitude] = useState(null);
  const [longitude, setLongitude] = useState(null);
  const [estabelecimentoImageUri, setEstabelecimentoImageUri] = useState(null);
  const [enderecoAutoPreenchido, setEnderecoAutoPreenchido] = useState(false);

  useEffect(() => {
    const fetchCep = async () => {
      const cleanedCep = cep.replace(/\D/g, '');
      if (cleanedCep.length === 8) {
        try {
          const response = await fetch(`https://viacep.com.br/ws/${cleanedCep}/json/`);
          const data = await response.json();
          if (!data.erro) {
            setLogradouro(data.logradouro);
            setBairro(data.bairro);
            setCidade(data.localidade);
            setUf(data.uf);
            setEnderecoAutoPreenchido(true);
            geocodeAddress(data.logradouro, data.localidade, data.uf);
          } else {
            setEnderecoAutoPreenchido(false);
          }
        } catch (error) {
          console.error('Erro ao buscar CEP', error);
          setEnderecoAutoPreenchido(false);
        }
      } else {
        setEnderecoAutoPreenchido(false);
      }
    };
    fetchCep();
  }, [cep]);

  const geocodeAddress = async (street, city, state) => {
    try {
      const url = `https://nominatim.openstreetmap.org/search?format=json&street=${encodeURIComponent(street)}&city=${encodeURIComponent(city)}&state=${encodeURIComponent(state)}&country=Brazil`;
      const response = await fetch(url, { headers: { 'User-Agent': 'ShopSmartApp/1.0' } });
      const data = await response.json();
      if (data && data.length > 0) {
        setLatitude(parseFloat(data[0].lat));
        setLongitude(parseFloat(data[0].lon));
      } else {
        // Fallback to city and state
        const fallbackUrl = `https://nominatim.openstreetmap.org/search?format=json&city=${encodeURIComponent(city)}&state=${encodeURIComponent(state)}&country=Brazil`;
        const resFallback = await fetch(fallbackUrl, {
          headers: { 'User-Agent': 'ShopSmartApp/1.0' },
        });
        const dataFallback = await resFallback.json();
        if (dataFallback && dataFallback.length > 0) {
          setLatitude(parseFloat(dataFallback[0].lat));
          setLongitude(parseFloat(dataFallback[0].lon));
        }
      }
    } catch (error) {
      console.error('Erro ao buscar coordenadas', error);
    }
  };

  const [horarios, setHorarios] = useState([{ id: Date.now(), dias: [], inicio: '', fim: '' }]);
  const [modalHorario, setModalHorario] = useState({ visivel: false, tipo: '', blockId: null });
  const [toastConfig, setToastConfig] = useState({
    visible: false,
    message: '',
    type: 'success',
  });

  const camposObrigatoriosPreenchidos =
    nome.trim() &&
    cep.trim() &&
    logradouro.trim() &&
    numero.trim() &&
    bairro.trim() &&
    cidade.trim() &&
    uf.trim() &&
    horarios.some((h) => h.dias.length > 0 && h.inicio && h.fim);

  const gerarHorarios = () => {
    const lista = [];
    for (let h = 0; h < 24; h++) {
      const horaStr = h.toString().padStart(2, '0');
      lista.push(`${horaStr}:00`);
      lista.push(`${horaStr}:30`);
    }
    return lista;
  };
  const opcoesDeHorario = gerarHorarios();

  const pickEstablishmentImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      setToastConfig({
        visible: true,
        message: 'Permissão negada para acessar fotos',
        type: 'error',
      });
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.7,
    });

    if (!result.canceled && result.assets.length > 0) {
      setEstabelecimentoImageUri(result.assets[0].uri);
    }
  };

  const alternarDiaBlock = (blockId, diaIndice) => {
    setHorarios(
      horarios.map((h) => {
        if (h.id === blockId) {
          const dias = h.dias.includes(diaIndice)
            ? h.dias.filter((d) => d !== diaIndice)
            : [...h.dias, diaIndice];
          return { ...h, dias };
        }
        return h;
      }),
    );
  };

  const adicionarHorario = () => {
    setHorarios([...horarios, { id: Date.now(), dias: [], inicio: '', fim: '' }]);
  };

  const removerHorario = (id) => {
    setHorarios(horarios.filter((h) => h.id !== id));
  };

  const atualizarHorario = (id, campo, valor) => {
    setHorarios(horarios.map((h) => (h.id === id ? { ...h, [campo]: valor } : h)));
  };

  const formatarAgrupamentoDias = (diasIndices) => {
    if (diasIndices.length === 0) return '';
    const nomes = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    const sorted = [...diasIndices].sort((a, b) => a - b);

    let grupos = [];
    let temp = [sorted[0]];

    for (let i = 1; i < sorted.length; i++) {
      if (sorted[i] === temp[temp.length - 1] + 1) {
        temp.push(sorted[i]);
      } else {
        grupos.push(temp);
        temp = [sorted[i]];
      }
    }
    grupos.push(temp);

    return grupos
      .map((g) => {
        if (g.length === 1) return nomes[g[0]];
        if (g.length === 2) return `${nomes[g[0]]} e ${nomes[g[1]]}`;
        return `${nomes[g[0]]} a ${nomes[g[g.length - 1]]}`;
      })
      .join(', ');
  };

  const gerarStringFinalHorario = () => {
    const validos = horarios.filter((h) => h.dias.length > 0 && h.inicio && h.fim);
    if (validos.length === 0) return 'Horário não informado';

    return validos
      .map((h) => {
        const diasTexto = formatarAgrupamentoDias(h.dias);
        return `${diasTexto} das ${h.inicio} às ${h.fim}`;
      })
      .join('. ');
  };

  useEffect(() => {
    let temporizador;
    if (registroConcluido) {
      temporizador = setTimeout(() => {
        setRegistroConcluido(false);
        navigation.goBack();
      }, 5000);
    }
    return () => clearTimeout(temporizador);
  }, [registroConcluido, navigation]);

  const registrarEstabelecimento = async () => {
    if (!camposObrigatoriosPreenchidos) {
      setToastConfig({
        visible: true,
        message: 'Preencha todos os campos necessários para cadastrar o estabelecimento',
        type: 'error',
      });
      return;
    }

    try {
      let finalLat = latitude;
      let finalLon = longitude;
      if (!finalLat || !finalLon) {
        try {
          const url = `https://nominatim.openstreetmap.org/search?format=json&street=${encodeURIComponent(logradouro)}&city=${encodeURIComponent(cidade)}&state=${encodeURIComponent(uf)}&country=Brazil`;
          const response = await fetch(url, { headers: { 'User-Agent': 'ShopSmartApp/1.0' } });
          const data = await response.json();
          if (data && data.length > 0) {
            finalLat = parseFloat(data[0].lat);
            finalLon = parseFloat(data[0].lon);
          }
        } catch (e) {
          console.error(e);
        }
      }

      const novoEstabelecimento = {
        nome,
        tipo: 'Supermercado',
        imagem_url:
          estabelecimentoImageUri ||
          'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1000',
        cep,
        logradouro,
        numero,
        bairro,
        cidade: cidade,
        uf: uf,
        latitude: finalLat,
        longitude: finalLon,
        horario_funcionamento: gerarStringFinalHorario(),
      };

      await apiPost('/estabelecimentos', novoEstabelecimento);

      setRegistroConcluido(true);
      setToastConfig({
        visible: true,
        message: 'Estabelecimento cadastrado com sucesso!',
        type: 'success',
      });
    } catch (_error) {
      setToastConfig({
        visible: true,
        message: 'Erro ao cadastrar estabelecimento. Tente novamente.',
        type: 'error',
      });
    }
  };

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 30 }}
      bounces={false}
      overScrollMode="never"
    >
      <TouchableOpacity
        style={estilos.botaoDeUpload}
        activeOpacity={0.7}
        onPress={pickEstablishmentImage}
      >
        {estabelecimentoImageUri ? (
          <Image
            source={{ uri: estabelecimentoImageUri }}
            style={{ width: '100%', height: '100%', borderRadius: 12 }}
          />
        ) : (
          <>
            <MaterialIcons name="add-photo-alternate" size={40} color="#091e2d" />
            <Text style={estilos.textoUpload}>Toque para adicionar foto</Text>
          </>
        )}
      </TouchableOpacity>

      <CampoDeEntrada
        titulo="Nome do estabelecimento"
        placeholder="Ex: Supermercados BH"
        valor={nome}
        onChangeText={setNome}
        obrigatorio
      />
      <CampoDeEntrada
        titulo="CEP"
        placeholder="XXXXX-XXX"
        valor={cep}
        onChangeText={setCep}
        keyboardType="numeric"
        obrigatorio
      />
      <CampoDeEntrada
        titulo="Endereço"
        placeholder="Rua, Avenida, etc"
        valor={logradouro}
        onChangeText={setLogradouro}
        obrigatorio
        editable={!enderecoAutoPreenchido}
      />
      <CampoDeEntrada
        titulo="Número"
        placeholder="Ex: 200"
        valor={numero}
        onChangeText={setNumero}
        keyboardType="numeric"
        obrigatorio
      />
      <CampoDeEntrada
        titulo="Bairro"
        placeholder="Digite o nome do bairro"
        valor={bairro}
        onChangeText={setBairro}
        obrigatorio
        editable={!enderecoAutoPreenchido}
      />
      <CampoDeEntrada
        titulo="Cidade"
        placeholder="Ex: Belo Horizonte"
        valor={cidade}
        onChangeText={setCidade}
        obrigatorio
        editable={!enderecoAutoPreenchido}
      />
      <CampoDeEntrada
        titulo="UF"
        placeholder="Ex: MG"
        valor={uf}
        onChangeText={setUf}
        obrigatorio
        editable={!enderecoAutoPreenchido}
      />

      <View style={{ marginTop: 10 }}>
        {horarios.map((bloco, index) => {
          const diasDesabilitadosGlobalmente = horarios
            .filter((h) => h.id !== bloco.id)
            .flatMap((h) => h.dias);

          return (
            <View key={bloco.id} style={estilos.containerHorarios}>
              <View style={estilos.cabecalhoBlocoHorario}>
                <Text style={estilos.rotulo}>
                  Horário de Funcionamento {index > 0 ? `(${index + 1})` : ''}
                  <Text style={estilos.asteriscoObrigatorio}> *</Text>
                </Text>
                {horarios.length > 1 && (
                  <TouchableOpacity onPress={() => removerHorario(bloco.id)}>
                    <Text style={estilos.removerBlocoTexto}>X Remover</Text>
                  </TouchableOpacity>
                )}
              </View>

              <View style={estilos.containerDiasDaSemana}>
                {diasDaSemana.map((dia, indice) => {
                  const estaSelecionado = bloco.dias.includes(indice);
                  const estaDesabilitado = diasDesabilitadosGlobalmente.includes(indice);

                  return (
                    <TouchableOpacity
                      key={indice}
                      disabled={estaDesabilitado}
                      style={[
                        estilos.indicadorDia,
                        estaSelecionado && estilos.indicadorDiaAtivo,
                        estaDesabilitado && estilos.indicadorDiaDesabilitado,
                      ]}
                      onPress={() => alternarDiaBlock(bloco.id, indice)}
                    >
                      <Text
                        style={[
                          estilos.textoDoDia,
                          estaSelecionado && estilos.textoDoDiaAtivo,
                          estaDesabilitado && estilos.textoDoDiaDesabilitado,
                        ]}
                      >
                        {dia}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              <View style={estilos.containerSelecaoDeHorario}>
                <TouchableOpacity
                  style={estilos.seletorDeHorario}
                  onPress={() =>
                    setModalHorario({ visivel: true, tipo: 'inicio', blockId: bloco.id })
                  }
                >
                  <Text
                    style={
                      bloco.inicio
                        ? estilos.textoSeletorDeHorarioAtivo
                        : estilos.textoSeletorDeHorario
                    }
                  >
                    {bloco.inicio ? `Das ${bloco.inicio}` : 'Das (Ex: 08:00)'}
                  </Text>
                  <MaterialIcons name="keyboard-arrow-down" size={20} color="#091e2d" />
                </TouchableOpacity>

                <TouchableOpacity
                  style={estilos.seletorDeHorario}
                  onPress={() => setModalHorario({ visivel: true, tipo: 'fim', blockId: bloco.id })}
                >
                  <Text
                    style={
                      bloco.fim ? estilos.textoSeletorDeHorarioAtivo : estilos.textoSeletorDeHorario
                    }
                  >
                    {bloco.fim ? `Até ${bloco.fim}` : 'Até (Ex: 20:00)'}
                  </Text>
                  <MaterialIcons name="keyboard-arrow-down" size={20} color="#091e2d" />
                </TouchableOpacity>
              </View>
            </View>
          );
        })}
      </View>

      <TouchableOpacity style={estilos.botaoAdicionarHorasExtras} onPress={adicionarHorario}>
        <Text style={estilos.textoAdicionarHorasExtras}>
          + Adicionar outro horário (Ex: Feriados)
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          estilos.botaoRegistrar,
          camposObrigatoriosPreenchidos
            ? estilos.botaoRegistrarAtivo
            : estilos.botaoRegistrarInativo,
        ]}
        onPress={registrarEstabelecimento}
      >
        <Text style={estilos.textoBotaoRegistrar}>Cadastrar Estabelecimento</Text>
      </TouchableOpacity>

      {IS_DEV_MODE && (
        <View style={{ marginTop: 20, padding: 10, backgroundColor: '#ffe4e1', borderRadius: 8 }}>
          <Text style={{ fontWeight: 'bold', color: '#d2691e', marginBottom: 5 }}>
            🐛 [DEV] Dados Atuais de Coordenadas:
          </Text>
          <Text style={{ color: '#8b0000' }}>
            Latitude: {latitude ? latitude : 'Não definida (será gerada ou fallback será usado)'}
          </Text>
          <Text style={{ color: '#8b0000' }}>
            Longitude: {longitude ? longitude : 'Não definida (será gerada ou fallback será usado)'}
          </Text>
        </View>
      )}

      {IS_DEV_MODE && (
        <TouchableOpacity
          style={estilos.botaoDev}
          onPress={() => navigation.navigate('DevMockItems')}
        >
          <Text style={estilos.textoBotaoDev}>🐛 [DEV] Ver Estabelecimentos Salvos</Text>
        </TouchableOpacity>
      )}

      <Modal visible={modalHorario.visivel} transparent animationType="fade">
        <TouchableOpacity
          style={estilos.modalOverlay}
          activeOpacity={1}
          onPress={() => setModalHorario({ visivel: false, tipo: '', blockId: null })}
        >
          <View style={estilos.modalContainerHorario}>
            <Text style={estilos.modalTituloHorario}>
              Selecione a hora {modalHorario.tipo === 'inicio' ? 'de abertura' : 'de fechamento'}
            </Text>
            <FlatList
              data={opcoesDeHorario}
              keyExtractor={(item) => item}
              showsVerticalScrollIndicator={false}
              bounces={false}
              overScrollMode="never"
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={estilos.itemHorario}
                  onPress={() => {
                    atualizarHorario(modalHorario.blockId, modalHorario.tipo, item);
                    setModalHorario({ visivel: false, tipo: '', blockId: null });
                  }}
                >
                  <Text style={estilos.itemHorarioTexto}>{item}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>

      <Toast
        visible={toastConfig.visible}
        message={toastConfig.message}
        type={toastConfig.type}
        onClose={() => setToastConfig({ ...toastConfig, visible: false })}
      />
    </ScrollView>
  );
}
