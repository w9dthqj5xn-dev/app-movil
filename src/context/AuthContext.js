import React, { createContext, useState, useContext } from 'react';

// 1. Crear el Contexto de Autenticación
const AuthContext = createContext();

// 2. Crear un hook personalizado para consumir el contexto fácilmente
export const useAuth = () => {
  return useContext(AuthContext);
};

// 3. Crear el componente Proveedor
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // El usuario no está logueado al inicio

  // Función para manejar el inicio de sesión
  const login = (role) => {
    // En una aplicación real, aquí se verificarían las credenciales.
    // Para nuestro demo, simplemente establecemos el rol del usuario.
    setUser({ role });
  };

  // Función para manejar el cierre de sesión
  const logout = () => {
    setUser(null);
  };

  // El valor que será accesible por todos los componentes hijos
  const value = {
    user,
    isAuthenticated: !!user, // Convierte el objeto user a un booleano (true si está logueado)
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
