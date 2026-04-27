import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { useWorkouts } from '../../src/context/WorkoutContext';
import { useProgress } from '../../src/context/ProgressContext';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const { workouts } = useWorkouts();
  const { logs } = useProgress();
  const router = useRouter();

  const lastWorkout = workouts.length > 0 ? workouts[0] : null;
  const latestProgress = logs.length > 0 ? logs[0] : null;
  
  // Calcular descanso en base al timestamp del id (que es Date.now())
  let restText = "0 días";
  if (lastWorkout) {
    const lastTime = parseInt(lastWorkout.id);
    if (!isNaN(lastTime)) {
      const diffDays = Math.floor((Date.now() - lastTime) / (1000 * 60 * 60 * 24));
      restText = diffDays === 1 ? "1 día" : `${diffDays} días`;
    }
  } else {
    restText = "-";
  }

  // Calcular entrenamientos de los últimos 7 días
  const oneWeekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const recentWorkoutsCount = workouts.filter(w => parseInt(w.id) > oneWeekAgo).length;

  // Obtener los primeros 3 ejercicios del último entrenamiento
  const recentExercises = lastWorkout 
    ? lastWorkout.exercises.slice(0, 3).map(e => e.name || 'Ejercicio sin nombre')
    : [];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.headerTitle}>Inicio</Text>
      
      {/* 1. Entrenar */}
      <TouchableOpacity 
        style={[styles.card, { borderLeftWidth: 4, borderLeftColor: '#3B82F6' }]} 
        onPress={() => router.push('/train')}
        activeOpacity={0.7}
      >
        <Text style={styles.cardTitle}>Entrenar</Text>
        <Text style={styles.cardHighlight}>Iniciar Nueva Sesión</Text>
        <Text style={styles.cardText}>
          {lastWorkout ? `Última rutina: ${lastWorkout.name || 'Sin nombre'}` : 'Empieza tu primer entrenamiento'}
        </Text>
      </TouchableOpacity>

      {/* 2. Historial */}
      <TouchableOpacity 
        style={styles.card} 
        onPress={() => router.push('/history')}
        activeOpacity={0.7}
      >
        <Text style={styles.cardTitle}>Último Entrenamiento</Text>
        {lastWorkout ? (
          <>
            <Text style={styles.cardHighlight}>{lastWorkout.name || 'Sin nombre'}</Text>
            <View style={styles.row}>
              <Text style={styles.cardText}>Fecha: {lastWorkout.date}</Text>
              <Text style={styles.cardText}>Duración: {lastWorkout.duration}</Text>
            </View>
          </>
        ) : (
          <Text style={styles.cardText}>Aún no has registrado ningún entrenamiento.</Text>
        )}
      </TouchableOpacity>

      <View style={styles.statsContainer}>
        {/* Adicional: Estadísticas -> Historial */}
        <TouchableOpacity 
          style={[styles.card, styles.halfCard]}
          onPress={() => router.push('/history')}
          activeOpacity={0.7}
        >
          <Text style={styles.cardTitle}>Esta Semana</Text>
          <Text style={styles.statValue}>{recentWorkoutsCount}</Text>
          <Text style={styles.cardText}>entrenamientos</Text>
        </TouchableOpacity>

        {/* 3. Descanso */}
        <TouchableOpacity 
          style={[styles.card, styles.halfCard]}
          onPress={() => router.push('/rest')}
          activeOpacity={0.7}
        >
          <Text style={styles.cardTitle}>Descanso Actual</Text>
          <Text style={styles.statValue}>{restText}</Text>
          <Text style={styles.cardText}>sin entrenar</Text>
        </TouchableOpacity>
      </View>

      {/* 4. Ejercicios */}
      <TouchableOpacity 
        style={styles.card}
        onPress={() => router.push('/exercises')}
        activeOpacity={0.7}
      >
        <Text style={styles.cardTitle}>Ejercicios Recientes</Text>
        {recentExercises.length > 0 ? (
          recentExercises.map((exercise, index) => (
            <View key={index} style={styles.listItem}>
              <View style={styles.bullet} />
              <Text style={styles.listText}>{exercise}</Text>
            </View>
          ))
        ) : (
          <Text style={styles.cardText}>Toca para explorar la biblioteca de ejercicios.</Text>
        )}
      </TouchableOpacity>

      {/* 5. Progreso (Nuevo) */}
      <TouchableOpacity 
        style={[styles.card, { borderLeftWidth: 4, borderLeftColor: '#10B981' }]}
        onPress={() => router.push('/progress-modal')}
        activeOpacity={0.7}
      >
        <Text style={styles.cardTitle}>Mi Progreso</Text>
        {latestProgress ? (
          <>
            <Text style={[styles.cardHighlight, { color: '#059669' }]}>
              {latestProgress.weight} kg
            </Text>
            <View style={styles.row}>
              <Text style={styles.cardText}>Último registro: {latestProgress.date}</Text>
              <Text style={[styles.cardText, { color: '#10B981', fontWeight: '600' }]}>Ver evolución →</Text>
            </View>
          </>
        ) : (
          <Text style={styles.cardText}>Registra tu peso, medidas y fotos de evolución.</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  content: {
    padding: 20,
    paddingTop: 60,
    paddingBottom: 100,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 24,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
  },
  halfCard: {
    flex: 1,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 16,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6B7280',
    marginBottom: 8,
  },
  cardHighlight: {
    fontSize: 24,
    fontWeight: '700',
    color: '#3B82F6',
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cardText: {
    fontSize: 14,
    color: '#4B5563',
  },
  statValue: {
    fontSize: 32,
    fontWeight: '800',
    color: '#111827',
    marginVertical: 4,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  bullet: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#3B82F6',
    marginRight: 12,
  },
  listText: {
    fontSize: 16,
    color: '#111827',
  }
});
