import React from 'react';
import { StyleSheet } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import { useBus } from '../context/BusContext';

const MapScreen = () => {
  const { buses, routes, defaultTimePerStop } = useBus();

  const calculateETA = (stop) => {
    const routeOfStop = routes.find(r => r.stops.some(s => s.id === stop.id));
    if (!routeOfStop) return 'N/A';

    const stopIndexInRoute = routeOfStop.stops.findIndex(s => s.id === stop.id);
    const busesOnThisRoute = buses.filter(b => b.routeId === routeOfStop.id);
    
    let closestBusStopsRemaining = Infinity;

    busesOnThisRoute.forEach(bus => {
      let stopsRemaining;
      if (stopIndexInRoute < bus.currentStopIndex) {
        stopsRemaining = (routeOfStop.stops.length - bus.currentStopIndex) + stopIndexInRoute;
      } else {
        stopsRemaining = stopIndexInRoute - bus.currentStopIndex;
      }

      if (stopsRemaining < closestBusStopsRemaining) {
        closestBusStopsRemaining = stopsRemaining;
      }
    });

    if (closestBusStopsRemaining === 0) return 'Un autobús está aquí';
    if (closestBusStopsRemaining === Infinity) return 'No hay buses cerca';

    const timePerStopForRoute = routeOfStop.timePerStop || defaultTimePerStop;
    const etaSeconds = closestBusStopsRemaining * timePerStopForRoute;

    if (etaSeconds < 60) {
      return `Próximo en ~${etaSeconds} seg`;
    } else {
      const etaMinutes = Math.ceil(etaSeconds / 60);
      return `Próximo en ~${etaMinutes} min`;
    }
  };

  return (
    <MapView
      style={styles.map}
      initialRegion={{
        latitude: 18.475,
        longitude: -69.93,
        latitudeDelta: 0.06,
        longitudeDelta: 0.08,
      }}
    >
      {/* Dibuja las rutas y paradas */}
      {routes.map(route => (
        <React.Fragment key={route.id}>
          <Polyline
            coordinates={route.coordinates}
            strokeColor={route.color}
            strokeWidth={4}
            zIndex={1}
          />
          {route.stops.map(stop => (
            <Marker
              key={stop.id}
              coordinate={stop.coordinate}
              title={stop.title}
              description={calculateETA(stop)}
              pinColor={route.color}
              zIndex={2}
            />
          ))}
        </React.Fragment>
      ))}

      {/* Marcadores para cada autobús */}
      {buses.map(bus => {
        const route = routes.find(r => r.id === bus.routeId);
        if (!route) return null;
        const stop = route.stops[bus.currentStopIndex];

        return (
          <Marker
            key={bus.id}
            coordinate={stop.coordinate}
            title={bus.id}
            description={`Ruta: ${route.name}`}
            pinColor="blue" // Un color neutro para el bus
            zIndex={3}
          />
        );
      })}
    </MapView>
  );
};

const styles = StyleSheet.create({
  map: {
    ...StyleSheet.absoluteFillObject,
  },
});

export default MapScreen;
