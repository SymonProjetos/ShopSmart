import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
const dynamicMargin = width * 0.04;

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#091e2d',
  },

  header: {
    backgroundColor: '#091e2d',
    paddingHorizontal: dynamicMargin * 1.5,
    paddingVertical: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  titulo: {
    fontSize: 22,
    fontWeight: '900',
    color: '#FFFFFF',
  },

  whiteContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    overflow: 'hidden',
  },

  listContent: {
    paddingHorizontal: dynamicMargin * 1.5,
    paddingTop: 25,
  },

  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: dynamicMargin * 1.5,
  },

  loadingText: {
    marginTop: 10,
    color: '#7d8a94',
    fontSize: 14,
    fontWeight: '600',
  },

  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
    marginTop: -50,
  },

  emptyIcon: {
    marginBottom: 20,
  },

  emptyText: {
    fontSize: 15,
    color: '#7d8a94',
    textAlign: 'center',
    lineHeight: 22,
    fontWeight: '600',
  },

  itemCard: {
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 20,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#f8f9fa',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 5,
    minHeight: 115,
    position: 'relative',
  },

  cardContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },

  botaoLixeira: {
    position: 'absolute',
    top: 4,
    right: 5,
    zIndex: 10,
    padding: 8,
  },

  fotoProduto: {
    width: 65,
    height: 65,
    borderRadius: 12,
    marginRight: 12,
  },

  infoContainer: {
    flex: 1,
    justifyContent: 'center',
  },

  itemNome: {
    fontSize: 15,
    fontWeight: '800',
    color: '#091e2d',
    marginBottom: 4,
  },

  itemMarca: {
    fontSize: 11,
    color: '#7d8a94',
    marginBottom: 5,
  },

  itemValor: {
    fontSize: 16,
    fontWeight: '900',
    color: '#091e2d',
  },

  selectorQuantidade: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffcf51',
    borderRadius: 25,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginLeft: 10,
  },

  qtdTexto: {
    marginHorizontal: 10,
    fontWeight: '900',
    fontSize: 16,
    color: '#091e2d',
  },

  footerTotal: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
    flexDirection: 'column',
    gap: 16,
  },

  totalTexto: {
    fontSize: 20,
    fontWeight: '900',
    color: '#000000',
    textAlign: 'right',
  },

  saveButton: {
    backgroundColor: '#f3a537',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },

  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '900',
  },

  // MODAIS
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  modalContainer: {
    width: '85%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingHorizontal: 24,
    paddingVertical: 32,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 10,
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#091e2d',
    marginBottom: 28,
    textAlign: 'center',
  },

  modalButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },

  btnVoltar: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#091e2d',
    borderRadius: 12,
    paddingVertical: 14,
    marginRight: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },

  txtBtnVoltar: {
    fontSize: 16,
    fontWeight: '800',
    color: '#091e2d',
  },

  btnExcluir: {
    flex: 1,
    backgroundColor: '#c52828',
    borderRadius: 12,
    paddingVertical: 14,
    marginLeft: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },

  txtBtnExcluir: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
  },
});
