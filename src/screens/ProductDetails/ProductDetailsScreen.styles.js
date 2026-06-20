import { StyleSheet, Platform, StatusBar } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#091e2d',
  },

  navHeader: {
    backgroundColor: '#091e2d',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 10 : 50,
    paddingBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  whiteContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    overflow: 'hidden',
  },

  scrollArea: {
    flex: 1,
    backgroundColor: 'transparent',
  },

  scrollContent: {
    flexGrow: 1,
    backgroundColor: '#FFFFFF',
    paddingBottom: Platform.OS === 'ios' ? 140 : 120,
  },

  headerImageContainer: {
    alignItems: 'center',
    paddingTop: Platform.OS === 'ios' ? 30 : 40,
    paddingBottom: 10,
    paddingHorizontal: 25,
  },

  productImage: {
    width: 220,
    height: 250,
  },

  contentInfo: {
    paddingHorizontal: 24,
    paddingTop: 10,
  },

  productTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#000000',
    marginBottom: 20,
  },

  priceHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },

  priceText: {
    fontSize: 26,
    fontWeight: '900',
    color: '#000000',
  },

  quantitySelector: {
    backgroundColor: '#ffcf51',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 14,
  },

  quantityBtnText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  quantityText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '900',
    marginHorizontal: 18,
  },

  storeInfoRow: {
    flexDirection: 'row',
    marginBottom: 25,
  },

  infoGroup: {
    marginRight: 32,
  },

  label: {
    fontSize: 14,
    color: '#000000',
    fontWeight: '900',
    marginBottom: 4,
  },

  value: {
    fontSize: 14,
    color: '#555555',
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: '#000000',
    marginBottom: 15,
    marginTop: 10,
  },

  descriptionText: {
    fontSize: 14,
    color: '#555555',
    lineHeight: 22,
    marginBottom: 25,
  },

  horizontalScroll: {
    marginBottom: 10,
  },

  otherStoreCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#e9ecef',
    borderRadius: 20,
    padding: 18,
    marginRight: 14,
    width: 155,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },

  otherStoreName: {
    fontSize: 13,
    fontWeight: '900',
    textAlign: 'center',
    height: 36,
    color: '#000000',
  },

  otherStorePrice: {
    fontSize: 16,
    fontWeight: '900',
    marginVertical: 6,
    color: '#000000',
  },

  distanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },

  otherStoreDistance: {
    fontSize: 12,
    color: '#7d8a94',
    marginLeft: 4,
  },

  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 36,
    paddingTop: 16,
    paddingBottom: Platform.OS === 'ios' ? 34 : 48,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#f8f9fa',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 10,
  },

  mainButton: {
    backgroundColor: '#f3a537',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    width: '100%',
  },

  mainButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '900',
  },
});
