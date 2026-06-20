import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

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
    backgroundColor: '#091e2d',
  },

  heroSection: {
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    height: height * 0.45,
    width: '100%',
  },

  heroLogo: {
    width: width * 0.9,
    height: width * 0.9,
    maxWidth: 380,
    maxHeight: 380,
    alignItems: 'center',
    justifyContent: 'center',
  },

  formCard: {
    flex: 1,
    backgroundColor: '#091e2d',
    paddingHorizontal: 30,
    paddingTop: 30,
    paddingBottom: 40,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    paddingHorizontal: 16,
    height: 50,
    fontSize: 15,
    color: '#333',
    marginBottom: 20,
  },

  linkContainer: {
    alignSelf: 'center',
    marginTop: -5,
    marginBottom: 30,
  },
  linkText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
  errorText: {
    color: '#ff5252',
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 15,
  },

  actions: {
    gap: 15,
  },
  primaryButton: {
    height: 50,
    backgroundColor: '#f3a537',
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  secondaryButton: {
    height: 50,
    backgroundColor: 'transparent',
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  secondaryButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },

  buttonDisabled: {
    opacity: 0.7,
  },
  loadingContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
});
