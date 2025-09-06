import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Logo from '../components/Logo';

interface TelaInicialProps {
  onAtivar: () => void;
}

const TelaInicial: React.FC<TelaInicialProps> = ({ onAtivar }) => {
  return (
    <View style={styles.container}>
      <Logo />
      <TouchableOpacity style={styles.button} onPress={onAtivar}>
        <Text style={styles.buttonText}>Ativar Bat Sinal</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#FFD700',
    padding: 15,
    borderRadius: 8,
  },
  buttonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default TelaInicial;
