import { StyleSheet, Platform, Dimensions } from 'react-native';
import { brandColors } from '../../theme/brand';

const { height } = Dimensions.get('window');

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: brandColors.backgroundDark || '#091e2d',
  },
  keyboardContainer: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: brandColors.backgroundDark || '#091e2d',
  },
  scrollContent: {
    flexGrow: 1,
  },

  heroSection: {
    height: height * 0.25,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  heroHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 25,
  },
  heroTitle: {
    color: brandColors.backgroundSoft || '#FFFFFF',
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '900',
    flex: 1,
    marginLeft: 5,
  },

  formCard: {
    backgroundColor: brandColors.backgroundSoft || '#FFFFFF',
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    paddingHorizontal: 24,
    paddingTop: 35,
    paddingBottom: Platform.OS === 'ios' ? 50 : 30,
    flex: 1,
  },
  label: {
    color: brandColors.textPrimary || '#091e2d',
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 8,
    marginLeft: 4,
  },
  input: {
    backgroundColor: brandColors.surface || '#F8F9FA',
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: brandColors.backgroundDark || '#091e2d',
    paddingHorizontal: 18,
    paddingVertical: 14,
    fontSize: 15,
    color: brandColors.textPrimary || '#091e2d',
    marginBottom: 20,
  },

  errorText: {
    color: '#c52828',
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 15,
  },
  successText: {
    color: '#2e7d32',
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 15,
  },
  primaryButton: {
    height: 56,
    backgroundColor: brandColors.actionPrimary || '#f3a537',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    marginTop: 10,
  },
  primaryButtonText: {
    color: brandColors.textPrimary || '#091e2d',
    fontSize: 16,
    fontWeight: '900',
  },
  secondaryAction: {
    alignSelf: 'center',
    marginTop: 20,
    padding: 10,
  },
  secondaryActionText: {
    color: brandColors.textPrimary || '#091e2d',
    fontSize: 15,
    fontWeight: '800',
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  loadingContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
});
