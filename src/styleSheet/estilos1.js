import { StyleSheet } from 'react-native';

const estilos1 = StyleSheet.create({
  fundo: {
    flex: 1,
    backgroundColor: '#4e6b45',
  },
  topo: {
    alignItems: 'center',
    paddingTop: 40,
    paddingBottom: 10,
  },
  headerTexto: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 10,
  },
  icone: {
    width: 70,
    height: 70,
    marginBottom: 6,
  },
  titulo: {
    color: '#e8572a',
    fontSize: 22,
    fontWeight: 'bold',
    fontStyle: 'italic',
  },
  formulario: {
    paddingHorizontal: 16,
    paddingBottom: 10,
  },
  input: {
    backgroundColor: '#f0ede0',
    borderRadius: 6,
    padding: 10,
    fontSize: 15,
    marginBottom: 10,
    color: '#333',
  },
  botao: {
    backgroundColor: '#8b1a1a',
    borderRadius: 6,
    padding: 12,
    alignItems: 'center',
    marginBottom: 10,
  },
  botaoTexto: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  cabecalho: {
    backgroundColor: '#c8c8c8',
    padding: 10,
    marginTop: 4,
  },
  cabTexto: {
    color: '#333',
    fontSize: 15,
    fontWeight: 'bold',
  },
  item: {
    backgroundColor: '#f0ede0',
    padding: 12,
    marginBottom: 2,
  },
  itemTexto: {
    fontSize: 15,
    color: '#333',
  },
  rodape: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 8,
    justifyContent: 'space-between',
  },
  rodapeImagem: {
    width: 40,
    height: 40,
  },
  rodapeTexto: {
    fontSize: 13,
    color: '#333',
  },
});

export { estilos1 };
