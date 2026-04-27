import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useWorkouts } from '../../src/context/WorkoutContext';
import { Ionicons } from '@expo/vector-icons';

export default function WorkoutDetailScreen() {
  const { id } = useLocalSearchParams();
  const { workouts } = useWorkouts();
  const router = useRouter();

  const workout = workouts.find(w => w.id === id);

  if (!workout) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>Entrenamiento no encontrado.</Text>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>Volver</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <TouchableOpacity style={styles.backNav} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={24} color="#111827" />
        <Text style={styles.backNavText}>Volver al Historial</Text>
      </TouchableOpacity>

      <Text style={styles.headerTitle}>{workout.name || 'Sin nombre'}</Text>
      
      <View style={styles.statsCard}>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Fecha</Text>
          <Text style={styles.statValue}>{workout.date}</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Duración</Text>
          <Text style={styles.statValue}>{workout.duration}</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Volumen</Text>
          <Text style={styles.statValue}>{workout.volume} kg</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Ejercicios Realizados</Text>

      <View style={styles.exercisesList}>
        {workout.exercises.map((exercise, index) => (
          <View key={exercise.id} style={styles.exerciseCard}>
            <View style={styles.exerciseHeader}>
              <View style={styles.exerciseNumber}>
                <Text style={styles.exerciseNumberText}>{index + 1}</Text>
              </View>
              <Text style={styles.exerciseName}>{exercise.name || 'Ejercicio sin nombre'}</Text>
            </View>
            
            <View style={styles.setsContainer}>
              <View style={styles.setsHeader}>
                <Text style={[styles.setHeaderText, { flex: 0.5 }]}>Set</Text>
                <Text style={[styles.setHeaderText, { flex: 1 }]}>Reps</Text>
                <Text style={[styles.setHeaderText, { flex: 1 }]}>Peso (kg)</Text>
              </View>
              
              {exercise.sets.map((set, setIndex) => (
                <View key={set.id} style={styles.setRow}>
                  <View style={[styles.setCell, { flex: 0.5 }]}>
                    <Text style={styles.setIndexText}>{setIndex + 1}</Text>
                  </View>
                  <View style={[styles.setCell, { flex: 1 }]}>
                    <Text style={styles.setValueText}>{set.reps || '-'}</Text>
                  </View>
                  <View style={[styles.setCell, { flex: 1 }]}>
                    <Text style={styles.setValueText}>{set.weight || '-'}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
  },
  errorText: {
    fontSize: 18,
    color: '#4B5563',
    marginBottom: 20,
  },
  backButton: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  backButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  content: {
    padding: 20,
    paddingTop: 60,
    paddingBottom: 100,
  },
  backNav: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  backNavText: {
    marginLeft: 8,
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 24,
  },
  statsCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    gap: 12,
  },
  statBox: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    padding: 12,
    borderRadius: 12,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  statValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 16,
  },
  exercisesList: {
    gap: 16,
  },
  exerciseCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  exerciseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  exerciseNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#EEF2FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  exerciseNumberText: {
    color: '#4F46E5',
    fontWeight: 'bold',
    fontSize: 14,
  },
  exerciseName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    flex: 1,
  },
  setsContainer: {
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 12,
  },
  setsHeader: {
    flexDirection: 'row',
    marginBottom: 8,
    paddingHorizontal: 4,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    paddingBottom: 8,
  },
  setHeaderText: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '600',
    textTransform: 'uppercase',
    textAlign: 'center',
  },
  setRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  setCell: {
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  setIndexText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#9CA3AF',
  },
  setValueText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  }
});
