import { StyleSheet, Platform } from 'react-native';
import { brandColors } from '../../theme/brand';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#091e2d',
  },

  safeArea: {
    flex: 1,
    backgroundColor: brandColors.backgroundDark || '#091e2d',
  },

  content: {
    paddingBottom: 40,
  },

  heroTopBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingTop: Platform.OS === 'ios' ? 30 : 20,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 100,
    width: '100%',
  },

  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#091e2d',
    alignItems: 'center',
    justifyContent: 'center',
  },

  heroWrapper: {
    position: 'relative',
    width: '100%',
    height: 250,
    zIndex: 10,
  },

  heroImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
  },

  logoCard: {
    position: 'absolute',
    left: '50%',
    bottom: -50,
    marginLeft: -64,
    width: 128,
    height: 128,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    padding: 8,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 8,
    zIndex: 30,
  },

  logoImage: {
    width: '90%',
    height: '90%',
    borderRadius: 16,
    resizeMode: 'contain',
  },

  detailsSection: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingTop: 85,
    paddingHorizontal: 20,
    paddingBottom: 40,
    marginTop: -20,
    zIndex: 5,
  },

  title: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '900',
    color: '#091e2d',
    marginBottom: 12,
    textAlign: 'center',
  },

  statusBadge: {
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginBottom: 24,
  },

  statusDot: {
    width: 9,
    height: 9,
    borderRadius: 999,
    backgroundColor: '#15b600',
    marginRight: 8,
  },

  statusText: {
    color: '#091e2d',
    fontSize: 16,
    fontWeight: '700',
  },

  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#e9ecef',
    padding: 16,
    marginBottom: 16,
  },

  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },

  infoTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#091e2d',
    marginLeft: 10,
  },

  infoBody: {
    fontSize: 16,
    lineHeight: 22,
    color: '#495057',
  },

  scheduleList: {
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
    paddingTop: 12,
  },

  scheduleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },

  scheduleLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#091e2d',
  },

  scheduleValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#091e2d',
  },

  routeButton: {
    backgroundColor: '#f3a537',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    marginTop: 20,
    elevation: 2,
  },

  routeButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '900',
  },

  scheduleRowSpacing: {
    marginBottom: 10,
  },

  notFoundContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 16,
  },

  notFoundTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },

  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(9, 30, 45, 0.6)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },

  modalCard: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 10,
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#091e2d',
    marginBottom: 4,
  },

  modalSubtitle: {
    fontSize: 14,
    color: '#495057',
    marginBottom: 16,
  },

  modalOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e9ecef',
    marginBottom: 10,
  },

  modalOptionText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#091e2d',
  },

  modalCancel: {
    marginTop: 6,
    alignItems: 'center',
    paddingVertical: 12,
  },

  modalCancelText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#7d8a94',
  },
});
