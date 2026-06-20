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
    backgroundColor: '#091e2d',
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

  fields: {
    gap: 16,
  },

  fieldContainer: {
    width: '100%',
  },

  field: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: brandColors.borderSoft || '#e9ecef',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },

  fieldLabel: {
    fontSize: 14,
    fontWeight: '900',
    color: '#091e2d',
    marginBottom: 8,
    paddingLeft: 2,
  },

  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: brandColors.borderSoft || '#e9ecef',
    paddingVertical: 14,
    paddingHorizontal: 16,
    color: '#091e2d',
    fontSize: 15,
    fontWeight: '600',
  },

  footerActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 35,
    gap: 15,
  },

  btnOutline: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#091e2d',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },

  btnTextOutline: {
    color: '#091e2d',
    fontSize: 15,
    fontWeight: '900',
  },

  btnSolid: {
    flex: 1,
    height: 48,
    backgroundColor: '#f3a537',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  btnTextSolid: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '900',
  },

  error: {
    color: '#dc3545',
    fontSize: 12,
    fontWeight: '700',
    marginTop: 4,
    paddingLeft: 2,
  },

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
