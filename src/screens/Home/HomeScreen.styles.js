import { StyleSheet, Platform, StatusBar, Dimensions } from 'react-native';
import { brandColors } from '../../theme/brand';

const { width, height } = Dimensions.get('window');

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: 'transparent',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },

  blueBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: height * 0.25,
    backgroundColor: '#091e2d',
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: '#091e2d',
  },

  bemVindo: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '700',
  },

  userName: {
    fontSize: 24,
    color: '#ffcf51',
    fontWeight: '900',
    marginTop: -2,
    paddingBottom: 5,
  },

  searchBar: {
    backgroundColor: '#f3a537',
    marginHorizontal: 20,
    height: 55,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -15,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },

  searchBarText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 15,
  },

  listPadding: {
    backgroundColor: '#FFFFFF',
    flexGrow: 1,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    marginTop: 20,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: brandColors.backgroundDark,
    marginHorizontal: 20,
    marginTop: 25,
    marginBottom: 15,
  },

  categoriasList: {
    paddingLeft: 20,
    marginBottom: 10,
  },

  categoriaBadge: {
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 25,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#091e2d',
    marginRight: 12,
  },

  categoriaAtiva: {
    backgroundColor: '#ffcf51',
    borderColor: '#ffcf51',
  },

  categoriaText: {
    color: '#091e2d',
    fontWeight: '700',
    fontSize: 14,
  },

  categoriaTextAtivo: {
    color: '#FFFFFF',
  },

  row: {
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },

  produtoCard: {
    backgroundColor: '#FFFFFF',
    width: width / 2 - 24,
    borderRadius: 20,
    padding: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#f0f0f0',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    justifyContent: 'space-between',
  },

  imagemContainer: {
    backgroundColor: '#FFFFF',
    borderRadius: 12,
    padding: 10,
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },

  produtoImagem: {
    width: '100%',
    height: '100%',
  },

  produtoNome: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 4,
  },

  produtoMarca: {
    fontSize: 12,
    color: '#888',
    marginBottom: 10,
  },

  produtoPreco: {
    fontSize: 18,
    fontWeight: '900',
    color: '#f3a537',
  },
});
