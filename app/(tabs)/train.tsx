import { StyleSheet, Text, View, ScrollView, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { useState } from 'react';
import { useWorkouts } from '../../src/context/WorkoutContext';
import { useRouter } from 'expo-router';
import { workoutTemplates } from '../../src/data/templates';

export default function TrainScreen() {
  const { addWorkout } = useWorkouts();
  const router = useRouter();

  const [routineName, setRoutineName] = useState('Nuevo Entrenamiento');
  const [startTime, setStartTime] = useState(Date.now());
  const [exercises, setExercises] = useState([
    {
      id: '1',
      name: '',
      sets: [{ id: '1', reps: '', weight: '' }]
    }
  ]);

  const loadTemplate = (template: any) => {
    Alert.alert(
      'Cargar Plantilla',
      `¿Deseas cargar la plantilla "${template.name}"? Esto reemplazará tu rutina actual.`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Cargar', 
          style: 'destructive',
          onPress: () => {
            setRoutineName(template.name);
            setStartTime(Date.now());
            
            const clonedExercises = template.exercises.map((ex: any, exIndex: number) => ({
              id: Date.now().toString() + exIndex,
              name: ex.name,
              sets: ex.sets.map((set: any, setIndex: number) => ({
                id: Date.now().toString() + exIndex + setIndex,
                reps: set.reps,
                weight: set.weight
              }))
            }));
            
            setExercises(clonedExercises);
          }
        }
      ]
    );
  };

  const addExercise = () => {
    setExercises([
      ...exercises, 
      { id: Date.now().toString(), name: '', sets: [{ id: Date.now().toString(), reps: '', weight: '' }] }
    ]);
  };

  const addSet = (exerciseId: string) => {
    setExercises(exercises.map(ex => {
      if (ex.id === exerciseId) {
        return {
          ...ex,
          sets: [...ex.sets, { id: Date.now().toString(), reps: '', weight: '' }]
        };
      }
      return ex;
    }));
  };

  const updateExerciseName = (id: string, newName: string) => {
    setExercises(exercises.map(ex => ex.id === id ? { ...ex, name: newName } : ex));
  };

  const updateSet = (exerciseId: string, setId: string, field: string, value: string) => {
    setExercises(exercises.map(ex => {
      if (ex.id === exerciseId) {
        return {
          ...ex,
          sets: ex.sets.map(s => s.id === setId ? { ...s, [field]: value } : s)
        };
      }
      return ex;
    }));
  };

  const removeExercise = (id: string) => {
    setExercises(exercises.filter(ex => ex.id !== id));
  };

  const handleSave = () => {
    if (!routineName.trim() || exercises.length === 0) {
      Alert.alert('Error', 'Añade al menos un ejercicio a la rutina.');
      return;
    }

    let totalVolume = 0;
    exercises.forEach(ex => {
      ex.sets.forEach(s => {
        const reps = parseInt(s.reps) || 0;
        const weight = parseFloat(s.weight) || 0;
        totalVolume += reps * weight;
      });
    });

    const durationMs = Date.now() - startTime;
    const durationMinutes = Math.max(1, Math.round(durationMs / 60000));
    const h = Math.floor(durationMinutes / 60);
    const m = durationMinutes % 60;
    const durationStr = h > 0 ? `${h}h ${m}m` : `${m}m`;
    
    const now = new Date();
    const dateStr = now.toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });

    const newWorkout = {
      id: Date.now().toString(),
      name: routineName,
      date: dateStr,
      duration: durationStr,
      volume: totalVolume,
      exercises: exercises
    };

    addWorkout(newWorkout);
    Alert.alert('¡Excelente!', 'Entrenamiento guardado correctamente.', [
      { text: 'Ir al Historial', onPress: () => {
        setRoutineName('Nuevo Entrenamiento');
        setExercises([{ id: Date.now().toString(), name: '', sets: [{ id: Date.now().toString(), reps: '', weight: '' }] }]);
        setStartTime(Date.now());
        router.push('/history');
      }}
    ]);
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <Text style={styles.headerTitle}>Entrenar</Text>
        
        <View style={styles.templatesSection}>
          <Text style={styles.sectionSubtitle}>Plantillas Rápidas</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.templatesScroll}>
            {workoutTemplates.map(template => (
              <TouchableOpacity 
                key={template.id} 
                style={styles.templateChip}
                onPress={() => loadTemplate(template)}
              >
                <Text style={styles.templateChipText}>{template.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.headerCard}>
          <Text style={styles.routineSubtitle}>Rutina Actual</Text>
          <TextInput 
            style={styles.routineTitleInput}
            value={routineName}
            onChangeText={setRoutineName}
            placeholder="Nombre de la rutina"
            placeholderTextColor="#9CA3AF"
          />
        </View>

        <View style={styles.exercisesList}>
          {exercises.map((exercise, index) => (
            <View key={exercise.id} style={styles.exerciseCard}>
              <View style={styles.exerciseHeader}>
                <View style={styles.exerciseNumber}>
                  <Text style={styles.exerciseNumberText}>{index + 1}</Text>
                </View>
                <TextInput 
                  style={styles.exerciseNameInput}
                  value={exercise.name}
                  onChangeText={(text) => updateExerciseName(exercise.id, text)}
                  placeholder="Nombre del ejercicio..."
                  placeholderTextColor="#9CA3AF"
                />
                {exercises.length > 1 && (
                  <TouchableOpacity onPress={() => removeExercise(exercise.id)} style={styles.deleteButton}>
                    <Text style={styles.deleteButtonText}>✕</Text>
                  </TouchableOpacity>
                )}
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
                      <View style={styles.setIndexBadge}>
                        <Text style={styles.setIndexText}>{setIndex + 1}</Text>
                      </View>
                    </View>
                    <View style={[styles.setCell, { flex: 1 }]}>
                      <TextInput 
                        style={styles.setInput}
                        value={set.reps}
                        onChangeText={(text) => updateSet(exercise.id, set.id, 'reps', text)}
                        keyboardType="numeric"
                        placeholder="0"
                        placeholderTextColor="#D1D5DB"
                      />
                    </View>
                    <View style={[styles.setCell, { flex: 1 }]}>
                      <TextInput 
                        style={styles.setInput}
                        value={set.weight}
                        onChangeText={(text) => updateSet(exercise.id, set.id, 'weight', text)}
                        keyboardType="numeric"
                        placeholder="0"
                        placeholderTextColor="#D1D5DB"
                      />
                    </View>
                  </View>
                ))}
                
                <TouchableOpacity style={styles.addSetButton} onPress={() => addSet(exercise.id)}>
                  <Text style={styles.addSetButtonText}>+ Añadir Serie</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        <TouchableOpacity style={styles.addExerciseButton} onPress={addExercise}>
          <Text style={styles.addExerciseButtonText}>+ Añadir Ejercicio</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Guardar Entrenamiento</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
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
    marginBottom: 20,
  },
  templatesSection: {
    marginBottom: 24,
  },
  sectionSubtitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#4B5563',
    marginBottom: 12,
  },
  templatesScroll: {
    gap: 12,
  },
  templateChip: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  templateChipText: {
    color: '#111827',
    fontWeight: 'bold',
    fontSize: 14,
  },
  headerCard: {
    backgroundColor: '#111827',
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
  },
  routineSubtitle: {
    color: '#9CA3AF',
    fontSize: 14,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
  },
  routineTitleInput: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    padding: 0,
    borderBottomWidth: 1,
    borderBottomColor: '#374151',
    paddingBottom: 4,
  },
  exercisesList: {
    gap: 16,
    marginBottom: 16,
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
  exerciseNameInput: {
    flex: 1,
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    padding: 0,
  },
  deleteButton: {
    padding: 8,
    marginLeft: 8,
  },
  deleteButtonText: {
    color: '#9CA3AF',
    fontWeight: 'bold',
    fontSize: 18,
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
    marginBottom: 8,
  },
  setCell: {
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  setIndexBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  setIndexText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#4B5563',
  },
  setInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    padding: 8,
    width: '100%',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  addSetButton: {
    marginTop: 8,
    paddingVertical: 8,
    alignItems: 'center',
  },
  addSetButtonText: {
    color: '#3B82F6',
    fontWeight: '600',
    fontSize: 14,
  },
  addExerciseButton: {
    backgroundColor: '#EEF2FF',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 24,
    borderWidth: 2,
    borderColor: '#C7D2FE',
    borderStyle: 'dashed',
  },
  addExerciseButtonText: {
    color: '#4F46E5',
    fontSize: 16,
    fontWeight: 'bold',
  },
  saveButton: {
    backgroundColor: '#3B82F6',
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: 'center',
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  }
});
