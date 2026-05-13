import React from 'react';
import { View, Text, Image } from 'react-native';
import { estilos1 } from '../styleSheet/estilos1';

function Cabecalho() {
  return (
    <View style={estilos1.topo}>
      <Text style={estilos1.headerTexto}>SECTIONLIST</Text>
      <Image
        source={require('../img/icone.png')}
        style={estilos1.icone}
        resizeMode="contain"
      />
      <Text style={estilos1.titulo}>Lista de Tarefas</Text>
    </View>
  );
}

export default Cabecalho;
