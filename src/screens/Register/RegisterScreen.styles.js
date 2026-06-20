import { StyleSheet, Platform } from 'react-native';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#091e2d',
  },
  keyboardContainer: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: '#091e2d',
  },
  scrollContent: {
    flexGrow: 1,
  },
  headerSection: {
    paddingHorizontal: 24,
    paddingTop: Platform.OS === 'ios' ? 20 : 40,
    paddingBottom: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 15,
  },
  heroLogo: {
    width: 50,
    height: 50,
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: '900',
    color: '#FFFFFF',
  },

  formCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingHorizontal: 24,
    paddingTop: 35,
    paddingBottom: Platform.OS === 'ios' ? 80 : 60,
    minHeight: 500,
  },

  heroDescription: {
    color: '#7d8a94',
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 25,
    textAlign: 'left',
  },
  label: {
    fontSize: 15,
    fontWeight: '900',
    color: '#091e2d',
    marginBottom: 8,
    marginLeft: 4,
  },

  input: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e9ecef',
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    color: '#091e2d',
    marginBottom: 16,
  },

  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 15,
    gap: 10,
  },
  checkbox: {
    width: 26,
    height: 26,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#091e2d',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#091e2d',
    borderColor: '#091e2d',
  },
  checkboxText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 18,
    color: '#091e2d',
    fontWeight: '600',
  },
  boldText: {
    fontWeight: '900',
  },
  errorText: {
    color: '#c52828',
    fontSize: 13,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 15,
  },
  actions: {
    marginTop: 10,
    marginBottom: 20,
  },

  primaryButton: {
    minHeight: 56,
    backgroundColor: '#f3a537',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '900',
  },
  secondaryActionText: {
    color: '#7d8a94',
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
  },
});
