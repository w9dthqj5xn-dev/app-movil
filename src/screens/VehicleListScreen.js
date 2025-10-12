import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Button, FlatList, TextInput, Alert, SafeAreaView } from 'react-native';
import { useBus } from '../context/BusContext';
import * as Location from 'expo-location';

const VehicleListScreen = ({ navigation }) => {
  const { buses, routes } = useBus();
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredBuses, setFilteredBuses] = useState(buses);
  const [location, setLocation] = useState(null);
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    if (searchQuery === '') {
      setFilteredBuses(buses);
    } else {
      const lowercasedQuery = searchQuery.toLowerCase();
      const filtered = buses.filter(bus => {
        const route = routes.find(r => r.id === bus.routeId);
        const busIdMatch = bus.id.toLowerCase().includes(lowercasedQuery);
        const routeNameMatch = route ? route.name.toLowerCase().includes(lowercasedQuery) : false;
        return busIdMatch || routeNameMatch;
      });
      setFilteredBuses(filtered);
    }
  }, [searchQuery, buses, routes]);

  const handleFindNearest = async () => {
    setStatusMessage('Buscando ubicación...');
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permiso denegado', 'No se puede encontrar la ruta más cercana sin acceso a la ubicación.');
      setStatusMessage('');
      return;
    }

    try {
      let currentLocation = await Location.getCurrentPositionAsync({});
      setLocation(currentLocation);
      setStatusMessage('Ubicación encontrada. Calculando ruta más cercana...');
      
      // Lógica de cálculo de distancia que se añadirá en el siguiente paso
      Alert.alert('Éxito', `Ubicación encontrada: ${currentLocation.coords.latitude}, ${currentLocation.coords.longitude}`);
      setStatusMessage(''); // Limpiar mensaje

    } catch (error) {
      Alert.alert('Error de Ubicación', 'No se pudo obtener la ubicación actual.');
      setStatusMessage('');
    }
  };

  const renderItem = ({ item }) => {
// ... (resto del código sin cambios)
    const route = routes.find(r => r.id === item.routeId);
    if (!route) {
      return (
        <View style={styles.itemContainer}>
          <Text style={styles.itemTitle}>{item.id}</Text>
          <Text>Ruta no encontrada</Text>
        </View>
      );
    }

    const currentStop = route.stops[item.currentStopIndex];
    const nextStop = route.stops[(item.currentStopIndex + 1) % route.stops.length];

    return (
      <View style={[styles.itemContainer, { borderLeftColor: route.color, borderLeftWidth: 5 }]}>
        <Text style={styles.itemTitle}>{item.id}</Text>
        <Text style={styles.routeLabel}>Ruta: {route.name}</Text>
        <Text>En ruta hacia: {nextStop.title}</Text>
        <Text style={styles.itemSubtitle}>Última parada: {currentStop.title}</Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar por ID de bus o nombre de ruta..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          <Button
            title="Buscar Ruta Más Cercana"
            onPress={handleFindNearest}
          />
          {statusMessage ? <Text style={styles.statusMessage}>{statusMessage}</Text> : null}
        </View>
        <FlatList
          data={filteredBuses}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
        />
        <View style={styles.mapButtonContainer}>
          <Button
            title="Ver en el Mapa"
            onPress={() => navigation.navigate('Map')}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
  },
  searchContainer: {
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  searchInput: {
    height: 40,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 10,
  },
  statusMessage: {
    marginTop: 10,
    textAlign: 'center',
    color: 'gray',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
  },
  itemContainer: {
    backgroundColor: '#fff',
    padding: 20,
    marginBottom: 15,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 3,
  },
  itemTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  routeLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
  },
  itemSubtitle: {
    fontSize: 12,
    color: '#666',
    marginTop: 5,
  },
  mapButtonContainer: {
    backgroundColor: '#fff',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
});

export default VehicleListScreen;
