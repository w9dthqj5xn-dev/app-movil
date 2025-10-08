import React from 'react';
import { View, Text, Button, StyleSheet, Alert } from 'react-native';
import { useAuth } from '../context/AuthContext';

const DriverDashboardScreen = ({ navigation }) => {
  const { user, logout } = useAuth();

  const handleStartRoute = () => {
    Alert.alert(
      "Ruta Iniciada",
      "Has iniciado tu ruta. ¡Buen viaje!",
      [{ text: "OK" }]
    );
    // Aquí se podría añadir lógica para comunicar al backend que la ruta ha comenzado.
  };

  const handleLogout = () => {
    logout();
    // La navegación condicional en AppNavigator se encargará de redirigir a LoginScreen.
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Panel del Conductor</Text>
      <Text style={styles.welcomeMessage}>Hola, {user?.role || 'Conductor'}.</Text>
      
      <View style={styles.buttonContainer}>
        <Button 
          title="Iniciar Ruta" 
          onPress={handleStartRoute} 
        />
      </View>

      <View style={styles.buttonContainer}>
        <Button 
          title="Ver Mapa de Ruta" 
          onPress={() => navigation.navigate('Map')} 
        />
      </View>
      
      <View style={styles.logoutButton}>
        <Button 
          title="Cerrar Sesión" 
          onPress={handleLogout} 
          color="#f44336"
        />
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
    marginBottom: 20,
  },
  welcomeMessage: {
    fontSize: 18,
    marginBottom: 40,
    textAlign: 'center'
  },
  buttonContainer: {
    width: '80%',
    marginVertical: 10,
  },
  logoutButton: {
    position: 'absolute',
    bottom: 40,
    width: '80%',
  }
});

export default DriverDashboardScreen;
