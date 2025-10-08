import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useAuth } from '../context/AuthContext';

const LoginScreen = () => {
  const { login } = useAuth();

  const handleLoginAsUser = () => {
    login('Usuario');
  };

  const handleLoginAsDriver = () => {
    login('Conductor');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bienvenido</Text>
      <Text style={styles.subtitle}>Seleccione su rol para continuar</Text>
      <View style={styles.buttonContainer}>
        <Button title="Entrar como Usuario" onPress={handleLoginAsUser} />
      </View>
      <View style={styles.buttonContainer}>
        <Button title="Entrar como Conductor" onPress={handleLoginAsDriver} color="#841584" />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: 'gray',
    marginBottom: 40,
  },
  buttonContainer: {
    width: '80%',
    marginVertical: 10,
  },
});

export default LoginScreen;
