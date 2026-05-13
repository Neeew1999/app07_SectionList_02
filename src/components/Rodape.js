import React from 'react';
import { View, Text, Image } from 'react-native';
import { estilos1 } from '../styleSheet/estilos1';

function Rodape() {
  return (
    <View style={estilos1.rodape}>
      <Image
        source={require('../img/logo.png')}
        style={estilos1.rodapeImagem}
        resizeMode="contain"
      />
      <Text style={estilos1.rodapeTexto}>New Cleiton</Text>
      <Text style={estilos1.rodapeTexto}>13/05/2026</Text>
    </View>
  );
}

export default Rodape;
