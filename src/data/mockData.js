export const mockHomeData = {
  lastWorkout: {
    name: 'Pecho y Tríceps',
    date: 'Ayer, 18:30',
    duration: '1h 15m'
  },
  weeklyWorkouts: 3,
  currentRest: '2 días',
  recentExercises: ['Press de Banca', 'Extensiones de Tríceps', 'Flexiones']
};

export const mockWorkoutTemplate = {
  name: 'Día 1: Piernas y Hombros',
  exercises: [
    { id: '1', name: 'Sentadillas', sets: 4, reps: '8-10', weight: '80 kg' },
    { id: '2', name: 'Prensa', sets: 3, reps: '10-12', weight: '120 kg' },
    { id: '3', name: 'Press Militar', sets: 4, reps: '8-10', weight: '40 kg' },
    { id: '4', name: 'Elevaciones Laterales', sets: 3, reps: '15', weight: '10 kg' },
  ]
};

export const mockHistory = [
  { id: '1', date: '25 Abr 2026', name: 'Espalda y Bíceps', duration: '1h 10m', volume: '4500 kg' },
  { id: '2', date: '23 Abr 2026', name: 'Pecho y Tríceps', duration: '1h 05m', volume: '3800 kg' },
  { id: '3', date: '21 Abr 2026', name: 'Piernas completas', duration: '1h 20m', volume: '6200 kg' },
  { id: '4', date: '19 Abr 2026', name: 'Hombros y Abdomen', duration: '55m', volume: '2500 kg' },
];

export const mockExercises = [
  { id: '1', name: 'Press de Banca', muscle: 'Pecho', equipment: 'Barra' },
  { id: '2', name: 'Sentadilla', muscle: 'Piernas', equipment: 'Barra' },
  { id: '3', name: 'Dominadas', muscle: 'Espalda', equipment: 'Peso Corporal' },
  { id: '4', name: 'Press Militar', muscle: 'Hombros', equipment: 'Mancuernas' },
  { id: '5', name: 'Curl de Bíceps', muscle: 'Brazos', equipment: 'Mancuernas' },
  { id: '6', name: 'Extensión de Tríceps', muscle: 'Brazos', equipment: 'Polea' },
  { id: '7', name: 'Prensa de Piernas', muscle: 'Piernas', equipment: 'Máquina' },
  { id: '8', name: 'Remo en Polea Baja', muscle: 'Espalda', equipment: 'Máquina' },
];
