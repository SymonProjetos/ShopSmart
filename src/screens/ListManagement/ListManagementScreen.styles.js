import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
const dynamicMargin = width * 0.04;

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#091e2d',
  },

  container: {
    flex: 1,
    backgroundColor: '#091e2d',
  },

  headerContainer: {
    backgroundColor: '#091e2d',
    paddingVertical: 20,
    paddingHorizontal: dynamicMargin * 1.5,
  },

  header: {
    fontSize: 24,
    fontWeight: '900',
    color: '#f3a537',
  },

  contentWrapper: {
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

  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  emptyStateContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },

  emptyStateTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#091e2d',
    marginTop: 20,
    textAlign: 'center',
  },

  emptyStateSubtitle: {
    fontSize: 14,
    color: '#7d8a94',
    marginTop: 8,
    textAlign: 'center',
  },

  // CARD
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    borderWidth: 1,
    borderColor: '#e9ecef',
    position: 'relative',
    overflow: 'hidden',
  },

  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 5,
  },

  tituloLista: {
    fontSize: 18,
    fontWeight: '800',
    color: '#091e2d',
    width: '85%',
  },

  labelTotal: {
    color: '#7d8a94',
    fontSize: 13,
    fontWeight: '600',
    marginTop: 10,
  },

  valorTotal: {
    fontSize: 22,
    fontWeight: '900',
    color: '#091e2d',
  },

  botaoEditarInterno: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#f3a537',
    padding: 15,
    borderTopLeftRadius: 16,
  },

  botaoFlutuante: {
    position: 'absolute',
    right: 25,
    backgroundColor: '#ffcf51',
    width: 65,
    height: 65,
    borderRadius: 32.5,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    zIndex: 999,
  },

  // MODAIS
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  keyboardContainer: {
    width: '100%',
    alignItems: 'center',
  },

  modalContent: {
    width: '85%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 25,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
  },

  modalTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: '#091e2d',
    textAlign: 'center',
    marginBottom: 20,
  },

  modalLabel: {
    fontSize: 13,
    fontWeight: '900',
    color: '#091e2d',
    marginBottom: 8,
  },

  inputModal: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e9ecef',
    padding: 12,
    fontSize: 15,
    color: '#091e2d',
    marginBottom: 25,
  },

  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 15,
  },

  btnCancelarNovo: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#091e2d',
    alignItems: 'center',
    justifyContent: 'center',
  },

  btnCancelarTextNovo: {
    color: '#091e2d',
    fontSize: 15,
    fontWeight: '900',
  },

  btnCriarNovo: {
    flex: 1,
    height: 48,
    backgroundColor: '#f3a537',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  btnCriarTextNovo: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '900',
  },
});
