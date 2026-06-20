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
    paddingHorizontal: width * 0.06,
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
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    overflow: 'hidden',
  },

  scrollContent: {
    paddingTop: 20,
  },

  kpiContainer: {
    marginHorizontal: dynamicMargin,
    backgroundColor: brandColors.surface || '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: brandColors.borderSoft || '#e9ecef',
    padding: 16,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
  },
  kpiRow: {
    flexDirection: 'row',
  },
  kpiCard: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  kpiTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: brandColors.backgroundDark || '#091e2d',
    textAlign: 'center',
    marginBottom: 8,
    lineHeight: 18,
  },
  kpiChartContainer: {
    width: 130,
    height: 130,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  kpiValueOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 130,
    height: 130,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 3,
  },
  kpiValue: {
    fontSize: 22,
    fontWeight: '900',
    color: brandColors.backgroundDark || '#091e2d',
  },
  kpiDescription: {
    fontSize: 11,
    color: brandColors.textSecondary || '#6d7a84',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 16,
  },

  section: {
    marginHorizontal: dynamicMargin,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: brandColors.textPrimary || '#091e2d',
    marginBottom: 12,
  },

  chartCard: {
    backgroundColor: brandColors.surface || '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: brandColors.borderSoft || '#e9ecef',
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
  },
  legendRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    marginBottom: 16,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  legendText: {
    fontSize: 12,
    color: brandColors.textSecondary || '#495057',
    fontWeight: '600',
  },
  barsRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  barGroup: {
    flex: 1,
    alignItems: 'center',
  },
  barGroupBars: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  barColumn: {
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  barSpacer: {
    width: 4,
  },
  bar: {
    width: width < 380 ? 10 : 14,
    borderRadius: 4,
    minHeight: 2,
  },
  barValueText: {
    fontSize: 8,
    color: brandColors.textMuted || '#adb5bd',
    marginBottom: 2,
  },
  barLabel: {
    fontSize: 9,
    color: brandColors.textMuted || '#adb5bd',
    marginTop: 6,
    textAlign: 'center',
  },

  insightsCard: {
    backgroundColor: brandColors.surface || '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: brandColors.borderSoft || '#e9ecef',
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
  },
  insightRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 12,
  },
  insightDivider: {
    borderBottomWidth: 1,
    borderBottomColor: brandColors.borderSoft || '#e9ecef',
  },
  insightBullet: {
    marginTop: 6,
    marginRight: 10,
  },
  insightText: {
    flex: 1,
    fontSize: 13,
    color: brandColors.textSecondary || '#495057',
    lineHeight: 20,
  },
});
