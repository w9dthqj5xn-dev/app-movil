export const routes = [
  {
    id: 'route-1',
    name: 'Corredor 27 de Febrero',
    color: '#FF5733', // Un color naranja para esta ruta
    stops: [
      { id: '1-1', title: 'Plaza de la Bandera', coordinate: { latitude: 18.4633, longitude: -69.9635 } },
      { id: '1-2', title: 'Av. Privada', coordinate: { latitude: 18.4661, longitude: -69.9518 } },
      { id: '1-3', title: 'Av. Winston Churchill', coordinate: { latitude: 18.4685, longitude: -69.9402 } },
      { id: '1-4', title: 'Av. Abraham Lincoln', coordinate: { latitude: 18.4698, longitude: -69.9335 } },
      { id: '1-5', title: 'Av. Tiradentes', coordinate: { latitude: 18.4715, longitude: -69.9238 } },
      { id: '1-6', title: 'Av. Máximo Gómez', coordinate: { latitude: 18.4742, longitude: -69.9125 } },
      { id: '1-7', title: 'Palacio de los Deportes', coordinate: { latitude: 18.4760, longitude: -69.9030 } },
      { id: '1-8', title: 'Puente Juan Bosch', coordinate: { latitude: 18.4785, longitude: -69.8905 } },
    ],
    coordinates: [
      { latitude: 18.4633, longitude: -69.9635 },
      { latitude: 18.4645, longitude: -69.9580 },
      { latitude: 18.4661, longitude: -69.9518 },
      { latitude: 18.4670, longitude: -69.9470 },
      { latitude: 18.4685, longitude: -69.9402 },
      { latitude: 18.4698, longitude: -69.9335 },
      { latitude: 18.4708, longitude: -69.9280 },
      { latitude: 18.4715, longitude: -69.9238 },
      { latitude: 18.4725, longitude: -69.9190 },
      { latitude: 18.4742, longitude: -69.9125 },
      { latitude: 18.4755, longitude: -69.9070 },
      { latitude: 18.4760, longitude: -69.9030 },
      { latitude: 18.4775, longitude: -69.8950 },
      { latitude: 18.4785, longitude: -69.8905 },
    ],
  },
  {
    id: 'route-2',
    name: 'Corredor John F. Kennedy',
    color: '#33AFFF', // Un color azul para esta ruta
    stops: [
        { id: '2-1', title: 'Puente de la 17', coordinate: { latitude: 18.4850, longitude: -69.9600 } },
        { id: '2-2', title: 'Agora Mall', coordinate: { latitude: 18.4855, longitude: -69.9420 } },
        { id: '2-3', title: 'Galería 360', coordinate: { latitude: 18.4860, longitude: -69.9300 } },
        { id: '2-4', title: 'Sambil', coordinate: { latitude: 18.4865, longitude: -69.9150 } },
    ],
    coordinates: [
        { latitude: 18.4850, longitude: -69.9600 },
        { latitude: 18.4852, longitude: -69.9550 },
        { latitude: 18.4855, longitude: -69.9420 },
        { latitude: 18.4858, longitude: -69.9360 },
        { latitude: 18.4860, longitude: -69.9300 },
        { latitude: 18.4863, longitude: -69.9220 },
        { latitude: 18.4865, longitude: -69.9150 },
    ],
  },
  {
    id: 'route-3',
    name: 'Corredor Autopista de San Isidro',
    color: '#4CAF50', // Un color verde para esta ruta
    timePerStop: 1500, // 25 minutos en segundos (25 * 60)
    stops: [
      { id: '3-1', title: 'Cruce Charles de Gaulle', coordinate: { latitude: 18.5250, longitude: -69.8850 } },
      { id: '3-2', title: 'Coral Mall', coordinate: { latitude: 18.5100, longitude: -69.8400 } },
      { id: '3-3', title: 'Zona Franca San Isidro', coordinate: { latitude: 18.5050, longitude: -69.8000 } },
      { id: '3-4', title: 'Base Aérea de San Isidro', coordinate: { latitude: 18.5000, longitude: -69.7750 } },
    ],
    coordinates: [
      { latitude: 18.5250, longitude: -69.8850 },
      { latitude: 18.5180, longitude: -69.8600 },
      { latitude: 18.5100, longitude: -69.8400 },
      { latitude: 18.5075, longitude: -69.8200 },
      { latitude: 18.5050, longitude: -69.8000 },
      { latitude: 18.5025, longitude: -69.7875 },
      { latitude: 18.5000, longitude: -69.7750 },
    ],
  }
];

// Ya no se exportan busStops y routeCoordinates individualmente
// export const busStops = ...
// export const routeCoordinates = ...


