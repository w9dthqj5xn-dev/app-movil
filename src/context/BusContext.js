import React, { createContext, useState, useEffect, useContext } from 'react';
import { routes } from '../data/mockData';

const BusContext = createContext();

export const useBus = () => {
  return useContext(BusContext);
};

export const BusProvider = ({ children }) => {
  const defaultTimePerStop = 10; // Tiempo por defecto en segundos
  const busesPerRoute = 2;

  const initializeBuses = () => {
    // ... (sin cambios aquí)
    let allBuses = [];
    routes.forEach(route => {
      for (let i = 0; i < busesPerRoute; i++) {
        allBuses.push({
          id: `${route.id}-bus-${i + 1}`,
          routeId: route.id,
          currentStopIndex: (i * 2) % route.stops.length,
        });
      }
    });
    return allBuses;
  };

  const [buses, setBuses] = useState(initializeBuses());

  useEffect(() => {
    const busUpdaters = routes.map(route => {
      const intervalTime = (route.timePerStop || defaultTimePerStop) * 1000;
      
      return setInterval(() => {
        setBuses(prevBuses =>
          prevBuses.map(bus => {
            if (bus.routeId === route.id) {
              return {
                ...bus,
                currentStopIndex: (bus.currentStopIndex + 1) % route.stops.length,
              };
            }
            return bus;
          })
        );
      }, intervalTime);
    });

    return () => busUpdaters.forEach(interval => clearInterval(interval));
  }, []);

  const value = {
    buses,
    routes,
    defaultTimePerStop, // Exponemos el tiempo por defecto
  };

  return <BusContext.Provider value={value}>{children}</BusContext.Provider>;
};
