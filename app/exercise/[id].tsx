import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { exerciseLibrary } from '../../src/data/exercisesLibrary';
import { Ionicons } from '@expo/vector-icons';

export default function ExerciseDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const exercise = exerciseLibrary.find(e => e.id === id);

  if (!exercise) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>Ejercicio no encontrado.</Text>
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
        <Text style={styles.backNavText}>Volver a Biblioteca</Text>
      </TouchableOpacity>

      <Text style={styles.headerTitle}>{exercise.name}</Text>
      
      <View style={styles.tagsContainer}>
        <View style={styles.tag}>
          <Text style={styles.tagText}>{exercise.muscleGroup}</Text>
        </View>
        <View style={[styles.tag, styles.levelTag]}>
          <Text style={styles.levelTagText}>{exercise.level}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Músculos Involucrados</Text>
        <View style={styles.musclesCard}>
          <Text style={styles.sectionText}>
            <Text style={styles.boldText}>Principales: </Text>
            {exercise.primaryMuscles.join(', ')}
          </Text>
          {exercise.secondaryMuscles.length > 0 && (
            <Text style={[styles.sectionText, { marginTop: 8 }]}>
              <Text style={styles.boldText}>Secundarios: </Text>
              {exercise.secondaryMuscles.join(', ')}
            </Text>
          )}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Material Necesario</Text>
        <View style={styles.infoCard}>
          <Text style={styles.sectionText}>{exercise.equipment}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Ejecución</Text>
        <View style={styles.infoCard}>
          <Text style={styles.sectionText}>{exercise.description}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Beneficios</Text>
        <View style={styles.infoCard}>
          <Text style={styles.sectionText}>{exercise.benefits}</Text>
        </View>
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
    marginBottom: 16,
  },
  tagsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 32,
  },
  tag: {
    backgroundColor: '#E0E7FF',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  tagText: {
    color: '#4F46E5',
    fontWeight: 'bold',
    fontSize: 14,
  },
  levelTag: {
    backgroundColor: '#ECFDF5',
  },
  levelTagText: {
    color: '#059669',
    fontWeight: 'bold',
    fontSize: 14,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 12,
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  musclesCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#3B82F6',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  sectionText: {
    fontSize: 16,
    color: '#4B5563',
    lineHeight: 24,
  },
  boldText: {
    fontWeight: '700',
    color: '#111827',
  }
});
