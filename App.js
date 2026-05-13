import React, { useState } from 'react';
import { View, Alert, Platform } from 'react-native';
import { estilos1 } from './src/styleSheet/estilos1';
import Cabecalho from './src/components/Cabecalho';
import Conteudo from './src/components/Conteudo';
import Rodape from './src/components/Rodape';

function parseDateDMY(dateStr) {
  const parts = dateStr.split('/');
  if (parts.length !== 3) return new Date(0);
  return new Date(`${parts[2]}-${parts[1]}-${parts[0]}`);
}

function App() {
  const [tarefa, setTarefa] = useState('');
  const [data, setData] = useState('');
  const [secoes, setSecoes] = useState([]);

  function adicionarTarefa() {
    if (tarefa.trim() === '' || data.trim() === '') {
      if (Platform.OS === 'web') {
        alert('Preencha a tarefa e a data!');
      } else {
        Alert.alert('Atenção', 'Preencha a tarefa e a data!');
      }
      return;
    }

    const novaSecoes = [...secoes];
    const indice = novaSecoes.findIndex((s) => s.title === data);

    if (indice >= 0) {
      const id = String(Date.now());
      novaSecoes[indice] = {
        ...novaSecoes[indice],
        data: [...novaSecoes[indice].data, { id, nome: tarefa }],
      };
    } else {
      const id = String(Date.now());
      novaSecoes.push({ title: data, data: [{ id, nome: tarefa }] });
    }

    novaSecoes.sort((a, b) => parseDateDMY(a.title) - parseDateDMY(b.title));

    setSecoes(novaSecoes);
    setTarefa('');
    setData('');
  }

  function removerTarefa(item) {
    const confirmar = () => {
      const novaSecoes = secoes
        .map((secao) => ({
          ...secao,
          data: secao.data.filter((t) => t.id !== item.id),
        }))
        .filter((secao) => secao.data.length > 0);
      setSecoes(novaSecoes);
    };

    if (Platform.OS === 'web') {
      if (window.confirm(`Deseja excluir a tarefa "${item.nome}"?`)) {
        confirmar();
      }
    } else {
      Alert.alert(
        'Confirmar exclusão',
        `Deseja excluir a tarefa "${item.nome}"?`,
        [
          { text: 'Não', style: 'cancel' },
          { text: 'Sim', onPress: confirmar },
        ]
      );
    }
  }

  return (
    <View style={estilos1.fundo}>
      <Cabecalho />
      <Conteudo
        tarefa={tarefa}
        setTarefa={setTarefa}
        data={data}
        setData={setData}
        secoes={secoes}
        onAdicionar={adicionarTarefa}
        onRemover={removerTarefa}
      />
      <Rodape />
    </View>
  );
}

export default App;
