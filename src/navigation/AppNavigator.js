import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useAuth } from '../context/AuthContext';

import VehicleListScreen from '../screens/VehicleListScreen';
import MapScreen from '../screens/MapScreen';
import LoginScreen from '../screens/LoginScreen';
import DriverDashboardScreen from '../screens/DriverDashboardScreen';
import DriverRegistrationScreen from '../screens/DriverRegistrationScreen';

const Stack = createStackNavigator();

const AppNavigator = () => {
  const { user } = useAuth();

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {user ? (
          user.role === 'Conductor' ? (
            <>
              <Stack.Screen 
                name="DriverDashboard" 
                component={DriverDashboardScreen} 
                options={{ title: 'Panel del Conductor' }} 
              />
              <Stack.Screen 
                name="Map" 
                component={MapScreen} 
                options={{ title: 'Mapa de Ruta' }} 
              />
            </>
          ) : ( // Rol de Usuario
            <>
              <Stack.Screen 
                name="VehicleList" 
                component={VehicleListScreen} 
                options={{ title: 'Lista de Transporte' }} 
              />
              <Stack.Screen 
                name="Map" 
                component={MapScreen} 
                options={{ title: 'Mapa' }} 
              />
            </>
          )
        ) : (
          <>
            <Stack.Screen 
              name="Login" 
              component={LoginScreen} 
              options={{ headerShown: false }} 
            />
            <Stack.Screen 
              name="DriverRegistration" 
              component={DriverRegistrationScreen} 
              options={{ title: 'Registro de Conductor' }} 
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
