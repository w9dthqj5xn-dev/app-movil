import React from 'react';
import AppNavigator from './src/navigation/AppNavigator';
import { BusProvider } from './src/context/BusContext';
import { AuthProvider } from './src/context/AuthContext';

export default function App() {
  return (
    <AuthProvider>
      <BusProvider>
        <AppNavigator />
      </BusProvider>
    </AuthProvider>
  );
}

