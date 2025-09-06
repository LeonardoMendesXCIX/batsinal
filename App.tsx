import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import TelaInicial from './src/screens/TelaInicial';
import TelaFormulario from './src/screens/TelaFormulario';

export default function App() {
  const [telaAtual, setTelaAtual] = useState<'inicial' | 'formulario'>('inicial');

  const handleAtivar = () => {
    setTelaAtual('formulario');
  };

  return (
    <View style={styles.container}>
      {telaAtual === 'inicial' ? (
        <TelaInicial onAtivar={handleAtivar} />
      ) : (
        <TelaFormulario />
      )}
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
});
