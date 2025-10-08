import React from 'react';
import { View, Text, Button, StyleSheet, TouchableOpacity } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useNavigation } from '@react-navigation/native';

const LoginScreen = () => {
  const { login } = useAuth();
  const navigation = useNavigation();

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
      <TouchableOpacity onPress={() => navigation.navigate('DriverRegistration')}>
        <Text style={styles.registerLink}>¿Nuevo conductor? Regístrate aquí</Text>
      </TouchableOpacity>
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
  registerLink: {
    marginTop: 20,
    color: '#007BFF',
    fontSize: 16,
  },
});

export default LoginScreen;
