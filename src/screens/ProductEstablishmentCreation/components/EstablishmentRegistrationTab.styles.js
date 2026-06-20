import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  botaoDeUpload: {
    height: 160,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#f1f3f5',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  textoUpload: {
    marginTop: 12,
    color: '#091e2d',
    fontSize: 14,
    fontWeight: '700',
  },
  containerCampo: {
    marginBottom: 15,
  },
  rotulo: {
    fontWeight: '900',
    fontSize: 15,
    marginBottom: 8,
    color: '#091e2d',
  },
  asteriscoObrigatorio: {
    color: '#c52828',
    fontWeight: 'bold',
  },
  entrada: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e9ecef',
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    color: '#091e2d',
  },

  containerHorarios: {
    marginTop: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 15,
    marginBottom: 25,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },

  containerDiasDaSemana: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
    marginTop: 5,
  },
  indicadorDia: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#E0E0E0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoDoDia: {
    fontWeight: '900',
    color: '#091e2d',
  },
  indicadorDiaAtivo: {
    backgroundColor: '#091e2d',
  },
  textoDoDiaAtivo: {
    color: '#FFF',
  },
  indicadorDiaDesabilitado: {
    backgroundColor: '#F5F5F5',
    opacity: 0.5,
  },
  textoDoDiaDesabilitado: {
    color: '#CCC',
  },
  blocoHorario: {
    marginBottom: 15,
    backgroundColor: 'transparent',
  },
  cabecalhoBlocoHorario: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  removerBlocoTexto: {
    color: '#c52828',
    fontWeight: 'bold',
    fontSize: 12,
  },
  containerSelecaoDeHorario: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 15,
  },
  seletorDeHorario: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e9ecef',
    paddingHorizontal: 12,
    paddingVertical: 14,
  },
  textoSeletorDeHorario: {
    color: '#7d8a94',
    fontSize: 14,
  },
  textoSeletorDeHorarioAtivo: {
    color: '#091e2d',
    fontSize: 14,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainerHorario: {
    width: '85%',
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 20,
    maxHeight: '60%',
  },
  modalTituloHorario: {
    fontSize: 16,
    fontWeight: '900',
    marginBottom: 15,
    textAlign: 'center',
    color: '#091e2d',
  },
  itemHorario: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
    alignItems: 'center',
  },
  itemHorarioTexto: {
    fontSize: 16,
    color: '#091e2d',
  },
  botaoAdicionarHorasExtras: {
    backgroundColor: '#ffcf51',
    borderRadius: 10,
    padding: 14,
    alignItems: 'center',
    marginBottom: 20,
  },
  textoAdicionarHorasExtras: {
    color: '#091e2d',
    fontWeight: '900',
    fontSize: 14,
  },
  botaoRegistrar: {
    borderRadius: 15,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20,
  },
  botaoRegistrarAtivo: {
    backgroundColor: '#f3a537',
  },
  botaoRegistrarInativo: {
    backgroundColor: '#f3a537',
  },
  textoBotaoRegistrar: {
    color: '#FFFFFF',
    fontWeight: '900',
    fontSize: 16,
  },
  botaoDev: {
    marginTop: 10,
    marginBottom: 20,
    alignItems: 'center',
    padding: 10,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#091e2d',
  },
  textoBotaoDev: {
    color: '#091e2d',
    fontWeight: 'bold',
  },
});
