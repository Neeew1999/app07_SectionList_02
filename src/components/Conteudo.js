import React from 'react';
import {
  View,
  Text,
  SectionList,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { estilos1 } from '../styleSheet/estilos1';

function Conteudo({ tarefa, setTarefa, data, setData, secoes, onAdicionar, onRemover }) {

  function mostraItem({ item }) {
    return (
      <TouchableOpacity onPress={() => onRemover(item)}>
        <View style={estilos1.item}>
          <Text style={estilos1.itemTexto}>{item.nome}</Text>
        </View>
      </TouchableOpacity>
    );
  }

  function mostraCabecalho({ section }) {
    return (
      <View style={estilos1.cabecalho}>
        <Text style={estilos1.cabTexto}>{section.title}</Text>
      </View>
    );
  }

  return (
    <>
      <View style={estilos1.formulario}>
        <TextInput
          style={estilos1.input}
          placeholder="Digite a tarefa"
          value={tarefa}
          onChangeText={setTarefa}
        />
        <TextInput
          style={estilos1.input}
          placeholder="Data (ex: 10/05/2026)"
          value={data}
          onChangeText={setData}
        />
        <TouchableOpacity style={estilos1.botao} onPress={onAdicionar}>
          <Text style={estilos1.botaoTexto}>Adicionar</Text>
        </TouchableOpacity>
      </View>

      <SectionList
        sections={secoes}
        keyExtractor={(item) => item.id}
        renderItem={mostraItem}
        renderSectionHeader={mostraCabecalho}
        style={{ flex: 1 }}
      />
    </>
  );
}

export default Conteudo;
