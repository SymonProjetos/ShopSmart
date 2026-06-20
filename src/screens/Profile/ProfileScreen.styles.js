import { StyleSheet, Dimensions } from 'react-native';
import { brandColors } from '../../theme/brand';

const { width } = Dimensions.get('window');
const dynamicMargin = width * 0.04;

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: brandColors.backgroundDark || '#091e2d',
  },

  safeArea: {
    flex: 1,
    backgroundColor: brandColors.backgroundDark || '#091e2d',
  },

  screenHeader: {
    backgroundColor: brandColors.backgroundDark || '#091e2d',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: dynamicMargin * 1.5,
  },

  title: {
    fontSize: 24,
    fontWeight: '900',
    color: '#f3a537',
  },

  body: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    overflow: 'hidden',
  },

  scrollContent: {
    paddingHorizontal: dynamicMargin * 1.5,
    paddingTop: 24,
  },

  avatarWrapper: {
    alignItems: 'center',
    marginBottom: 25,
    position: 'relative',
    width: '100%',
  },

  avatarCircle: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: '#ffeec2',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },

  name: {
    fontSize: 20,
    fontWeight: '900',
    color: brandColors.textPrimary || '#091e2d',
    textAlign: 'center',
  },

  deleteButton: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff5f5',
    borderWidth: 1,
    borderColor: '#ffe5e5',
  },

  fields: {
    gap: 16,
  },

  fieldContainer: {
    width: '100%',
  },

  fieldLabel: {
    fontSize: 14,
    fontWeight: '900',
    color: '#091e2d',
    marginBottom: 8,
    paddingLeft: 2,
  },

  field: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: brandColors.borderSoft || '#e9ecef',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },

  fieldValue: {
    color: brandColors.textSecondary || '#495057',
    fontSize: 15,
    fontWeight: '600',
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

  logoutAction: {
    marginTop: 30,
    borderTopWidth: 1,
    borderTopColor: '#f1f3f5',
    paddingTop: 20,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },

  logoutActionText: {
    color: '#c52828',
    fontSize: 15,
    fontWeight: '900',
  },

  deletedContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },

  deletedText: {
    fontSize: 18,
    color: '#c52828',
    fontWeight: '700',
    marginBottom: 20,
  },

  restoreButton: {
    backgroundColor: '#2e7d32',
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 12,
    marginBottom: 15,
    width: '100%',
    alignItems: 'center',
  },

  restoreButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '800',
  },

  createButton: {
    backgroundColor: 'transparent',
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#091e2d',
    width: '100%',
    alignItems: 'center',
  },

  createButtonText: {
    color: '#091e2d',
    fontSize: 16,
    fontWeight: '800',
  },

  //MODAIS
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'center',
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

  modalMessage: {
    textAlign: 'center',
    marginBottom: 25,
    color: '#495057',
    fontSize: 15,
  },

  modalMessageSmall: {
    textAlign: 'center',
    marginBottom: 15,
    color: '#495057',
    fontSize: 14,
  },

  modalHighlight: {
    fontWeight: 'bold',
    color: '#c52828',
  },

  modalInput: {
    backgroundColor: '#f8f9fa',
    borderWidth: 1,
    borderColor: '#e9ecef',
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    color: '#091e2d',
    marginBottom: 5,
    width: '100%',
  },

  modalInputError: {
    borderColor: '#c52828',
  },

  modalErrorText: {
    color: '#c52828',
    fontSize: 12,
    marginBottom: 15,
    textAlign: 'center',
    fontWeight: 'bold',
  },

  modalSpacer: {
    height: 15,
  },

  successModalText: {
    fontSize: 15,
    color: '#495057',
    textAlign: 'center',
    fontWeight: '500',
  },

  modalButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 15,
  },

  btnModalNao: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#091e2d',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },

  btnTextModalNao: {
    color: '#091e2d',
    fontSize: 15,
    fontWeight: '900',
  },

  btnModalSim: {
    flex: 1,
    height: 48,
    backgroundColor: '#f3a537',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  btnTextModalSim: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '900',
  },
});
