import { StyleSheet, Dimensions } from 'react-native';
import { brandColors } from '../../theme/brand';

const { width } = Dimensions.get('window');
const dynamicMargin = width * 0.04;

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: brandColors.backgroundDark || '#091e2d',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 20,
    paddingHorizontal: dynamicMargin * 1.5,
  },

  headerTitle: {
    fontSize: 25,
    fontWeight: '900',
    color: '#f3a537',
  },

  headerSpacer: {
    width: 40,
  },

  body: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    overflow: 'hidden',
    paddingTop: 20,
  },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: brandColors.surface || '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#e9ecef',
    height: 52,
    paddingHorizontal: 14,
    marginHorizontal: dynamicMargin,
    marginBottom: 12,
  },

  searchIcon: {
    marginRight: 8,
  },

  searchInput: {
    flex: 1,
    fontSize: 15,
    color: brandColors.textPrimary || '#091e2d',
  },

  filterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: dynamicMargin,
    marginBottom: 16,
  },

  filterBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingVertical: 9,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e9ecef',
    backgroundColor: brandColors.surface || '#FFFFFF',
  },

  filterBtnActive: {
    backgroundColor: brandColors.backgroundDark || '#091e2d',
    borderColor: brandColors.backgroundDark || '#091e2d',
  },

  filterBtnText: {
    fontSize: 13,
    color: '#7c7c7c',
    fontWeight: '600',
  },

  filterBtnTextActive: {
    color: '#ffcf51',
  },

  section: {
    marginBottom: 20,
  },

  sectionLabel: {
    fontSize: 11,
    color: brandColors.textMuted || '#888',
    fontWeight: '700',
    marginLeft: dynamicMargin,
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },

  recentlyViewedList: {
    paddingHorizontal: dynamicMargin,
    gap: 10,
  },

  recentlyViewedItem: {
    width: 72,
    height: 72,
    borderRadius: 16,
    backgroundColor: brandColors.surface || '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: brandColors.borderSoft || '#e9ecef',
  },

  recentlyViewedImage: {
    width: 56,
    height: 56,
  },

  recentSearchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: dynamicMargin,
  },

  recentSearchText: {
    fontSize: 15,
    color: brandColors.textPrimary || '#091e2d',
    fontWeight: '500',
  },

  separator: {
    height: 1,
    backgroundColor: brandColors.borderSoft || '#e9ecef',
    marginHorizontal: dynamicMargin,
  },

  resultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 14,
    backgroundColor: brandColors.surface || '#FFFFFF',
    marginHorizontal: dynamicMargin,
    marginBottom: 8,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: brandColors.borderSoft || '#e9ecef',
  },

  resultImage: {
    width: 52,
    height: 52,
    borderRadius: 10,
    backgroundColor: brandColors.surfaceAlt || '#f8f9fa',
    marginRight: 12,
  },

  resultImagePlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  resultInfo: {
    flex: 1,
  },

  resultNome: {
    fontSize: 14,
    fontWeight: '700',
    color: brandColors.textPrimary || '#091e2d',
    marginBottom: 4,
  },

  resultTipo: {
    fontSize: 12,
    color: brandColors.textMuted || '#888',
    fontWeight: '500',
  },

  emptyText: {
    fontSize: 14,
    color: brandColors.textMuted || '#888',
    textAlign: 'center',
    marginTop: 24,
    marginHorizontal: dynamicMargin,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: brandColors.overlay || 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },

  modalCard: {
    backgroundColor: brandColors.surface || '#FFFFFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 40,
  },

  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },

  modalTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: brandColors.textPrimary || '#091e2d',
  },

  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: brandColors.borderSoft || '#e9ecef',
    gap: 12,
  },

  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: brandColors.borderStrong || '#ccc',
    alignItems: 'center',
    justifyContent: 'center',
  },

  radioActive: {
    borderColor: brandColors.actionPrimary || '#f3a537',
  },

  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: brandColors.actionPrimary || '#f3a537',
  },

  optionText: {
    flex: 1,
    fontSize: 15,
    color: brandColors.textPrimary || '#091e2d',
    fontWeight: '500',
  },

  filterGroupLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: brandColors.textSecondary || '#495057',
    marginBottom: 10,
    marginTop: 18,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },

  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },

  chip: {
    paddingVertical: 9,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#091e2d',
    backgroundColor: brandColors.surface || '#FFFFFF',
  },

  chipActive: {
    backgroundColor: brandColors.backgroundDark || '#091e2d',
    borderColor: brandColors.backgroundDark || '#091e2d',
  },

  chipText: {
    fontSize: 13,
    fontWeight: '600',
    color: brandColors.textPrimary || '#091e2d',
  },

  chipTextActive: {
    color: '#ffcf51',
  },

  modalActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 28,
  },

  btnSecondary: {
    flex: 1,
    minHeight: 50,
    backgroundColor: brandColors.surface || '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#091e2d',
    alignItems: 'center',
    justifyContent: 'center',
  },

  btnSecondaryText: {
    fontSize: 15,
    fontWeight: '700',
    color: brandColors.textPrimary || '#091e2d',
  },

  btnPrimary: {
    flex: 1,
    minHeight: 50,
    backgroundColor: brandColors.actionPrimary || '#f3a537',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },

  btnPrimaryText: {
    fontSize: 15,
    fontWeight: '800',
    color: brandColors.textPrimary || '#FFFFFF',
  },
});
