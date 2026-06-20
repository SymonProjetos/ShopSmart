import { StyleSheet } from 'react-native';
import { brandColors } from '../../theme/brand';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: brandColors.backgroundDark || '#091e2d',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 25,
    paddingTop: 15,
    paddingBottom: 25,
    backgroundColor: brandColors.backgroundDark || '#091e2d',
  },

  backButton: {
    width: 40,
    height: 40,
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'flex-start',
  },

  body: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    overflow: 'hidden',
  },

  scrollContent: {
    flexGrow: 1,
    width: '100%',
    paddingTop: 24,
    paddingBottom: 32,
  },

  productHeader: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 25,
    alignItems: 'center',
  },

  productImage: {
    width: 90,
    height: 120,
    marginRight: 20,
  },

  productInfo: {
    flex: 1,
  },

  productTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: brandColors.backgroundDark || '#091e2d',
    marginBottom: 8,
  },

  currentPrice: {
    fontSize: 24,
    fontWeight: '900',
    color: '#000000',
    marginBottom: 8,
  },

  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  trendBadge: {
    flexDirection: 'row',
    backgroundColor: brandColors.borderSoft || '#e9ecef',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    alignItems: 'center',
    marginRight: 8,
  },

  trendText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: brandColors.backgroundDark || '#091e2d',
    marginLeft: 4,
  },

  trendSubtitle: {
    fontSize: 12,
    color: '#666',
  },

  section: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#000000',
    marginBottom: 15,
  },

  chartContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: brandColors.borderSoft || '#e9ecef',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },

  chartPlaceholder: {
    height: 180,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    borderWidth: 1,
    borderColor: brandColors.borderSoft || '#e9ecef',
  },

  chartPlaceholderText: {
    color: brandColors.textMuted || '#7d8a94',
    marginTop: 10,
    fontWeight: '500',
  },

  filterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },

  filterButton: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: brandColors.borderSoft || '#e9ecef',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
  },

  filterButtonActive: {
    backgroundColor: brandColors.backgroundDark || '#091e2d',
    borderColor: brandColors.backgroundDark || '#091e2d',
  },

  filterText: {
    fontSize: 13,
    color: brandColors.backgroundDark || '#091e2d',
    fontWeight: '600',
  },

  filterTextActive: {
    color: brandColors.actionSecondary || '#f3a537',
    fontWeight: 'bold',
  },

  rankingContainer: {
    borderWidth: 1,
    borderColor: brandColors.borderSoft || '#e9ecef',
    borderRadius: 16,
    overflow: 'hidden',
  },

  rankingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: brandColors.borderSoft || '#e9ecef',
    backgroundColor: '#ffffff',
  },

  rankingNumberBox: {
    width: 36,
    height: 36,
    backgroundColor: brandColors.backgroundDark || '#091e2d',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },

  rankingNumberText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: brandColors.actionSecondary || '#f3a537',
  },

  storeName: {
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
    color: '#000000',
    paddingRight: 10,
  },

  priceBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },

  priceBadgeText: {
    color: '#fff',
    fontWeight: '900',
    fontSize: 14,
  },

  chartWrapper: {
    alignItems: 'center',
    marginBottom: 15,
  },

  lineChartStyle: {
    marginVertical: 8,
    borderRadius: 8,
  },
});
