import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  containerPrincipal: {
    flex: 1,
    backgroundColor: '#091e2d',
  },

  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 10,
  },

  botaoVoltar: {
    width: 46,
    height: 46,
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'flex-start',
  },

  seletorTipo: {
    flexDirection: 'row',
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginBottom: 15,
    padding: 5,
  },

  botaoSeletor: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },

  botaoSeletorAtivo: {
    backgroundColor: '#f3a537',
  },

  botaoSeletorInativo: {
    backgroundColor: 'transparent',
  },

  textoSeletor: {
    fontSize: 15,
    fontWeight: '800',
  },

  textoSeletorAtivo: {
    color: '#091e2d',
  },

  textoSeletorInativo: {
    color: '#7d8a94',
  },

  content: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingHorizontal: 20,
    paddingTop: 30,
    paddingBottom: 30,
  },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#091e2d',
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 50,
    marginBottom: 20,
  },

  uploadFotoContainer: {
    height: 180,
    backgroundColor: '#e9ecef',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    gap: 10,
  },

  textoUpload: {
    fontSize: 14,
    color: '#091e2d',
    fontWeight: '700',
  },

  labelCampo: {
    fontSize: 15,
    fontWeight: '900',
    color: '#091e2d',
    marginBottom: 8,
  },

  inputForm: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#091e2d',
    padding: 14,
    fontSize: 15,
    color: '#091e2d',
    marginBottom: 20,
  },

  inputEstablishmentRow: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#091e2d',
    overflow: 'hidden',
    marginBottom: 20,
  },

  inputEstabelecimento: {
    flex: 1,
    padding: 14,
    fontSize: 15,
    color: '#091e2d',
  },

  botaoAddEstabelecimento: {
    backgroundColor: '#091e2d',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 15,
  },

  botaoCadastrar: {
    backgroundColor: '#fdb959',
    height: 56,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 20,
  },

  botaoCadastrarTexto: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '900',
  },

  containerHorario: {
    backgroundColor: '#f1f3f5',
    borderRadius: 15,
    padding: 15,
    marginBottom: 25,
  },

  rowDias: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },

  circuloDia: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
  },

  circuloDiaAtivo: {
    backgroundColor: '#091e2d',
  },

  textoDia: {
    fontSize: 14,
    fontWeight: '900',
    color: '#091e2d',
  },

  textoDiaAtivo: {
    color: '#FFFFFF',
  },

  rowHoras: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 15,
  },

  dropdownSimulado: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#091e2d',
    padding: 12,
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  botaoAddHorario: {
    backgroundColor: '#ffcf51',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },

  textoAddHorario: {
    fontSize: 13,
    fontWeight: '900',
    color: '#091e2d',
  },
});
