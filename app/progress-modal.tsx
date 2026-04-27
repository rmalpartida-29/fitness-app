import { StyleSheet, Text, View, ScrollView, TouchableOpacity, TextInput, Image, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { useProgress } from '../src/context/ProgressContext';

export default function ProgressModalScreen() {
  const router = useRouter();
  const { logs, addLog, deleteLog } = useProgress();

  const [weight, setWeight] = useState('');
  const [waist, setWaist] = useState('');
  const [chest, setChest] = useState('');
  const [hips, setHips] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permiso denegado', 'Necesitamos acceso a tu galería para añadir fotos de progreso.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.8,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      setPhotos([...photos, result.assets[0].uri]);
    }
  };

  const handleSave = () => {
    if (!weight) {
      Alert.alert('Error', 'Por favor ingresa al menos tu peso actual.');
      return;
    }

    const now = new Date();
    const dateStr = now.toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });

    addLog({
      id: Date.now().toString(),
      date: dateStr,
      weight,
      waist,
      chest,
      hips,
      photos
    });

    setWeight('');
    setWaist('');
    setChest('');
    setHips('');
    setPhotos([]);

    Alert.alert('Guardado', 'Tu registro de progreso se ha guardado correctamente.');
  };

  const chartData = [...logs].reverse().slice(-7);
  const weights = chartData.map(l => parseFloat(l.weight) || 0).filter(w => w > 0);
  const minWeight = weights.length > 0 ? Math.min(...weights) - 5 : 0;
  const maxWeight = weights.length > 0 ? Math.max(...weights) + 5 : 100;

  return (
    <KeyboardAvoidingView style={{flex: 1}} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.closeButton}>
          <Ionicons name="close" size={28} color="#111827" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Mi Progreso</Text>
        <View style={{ width: 28 }} />
      </View>

      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        
        {/* GRÁFICA NATIVA SIMPLE */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Evolución del Peso (kg)</Text>
          {weights.length > 0 ? (
            <View style={styles.chartContainer}>
              {chartData.map((log, index) => {
                const w = parseFloat(log.weight) || 0;
                const heightPercent = w > 0 ? ((w - minWeight) / (maxWeight - minWeight)) * 100 : 0;
                return (
                  <View key={index} style={styles.barColumn}>
                    <Text style={styles.barValue}>{w}</Text>
                    <View style={styles.barTrack}>
                      <View style={[styles.barFill, { height: `${Math.max(5, heightPercent)}%` }]} />
                    </View>
                    <Text style={styles.barLabel}>{log.date.split(' ')[0]}</Text>
                  </View>
                );
              })}
            </View>
          ) : (
            <Text style={styles.emptyText}>No hay suficientes datos para la gráfica.</Text>
          )}
        </View>

        {/* FORMULARIO DE REGISTRO */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Nuevo Registro</Text>
          
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Peso Corporal (kg)</Text>
            <TextInput style={styles.input} value={weight} onChangeText={setWeight} keyboardType="numeric" placeholder="Ej: 75.5" />
          </View>
          
          <View style={styles.row}>
            <View style={[styles.inputGroup, { flex: 1 }]}>
              <Text style={styles.inputLabel}>Cintura (cm)</Text>
              <TextInput style={styles.input} value={waist} onChangeText={setWaist} keyboardType="numeric" placeholder="Opcional" />
            </View>
            <View style={[styles.inputGroup, { flex: 1, marginLeft: 12 }]}>
              <Text style={styles.inputLabel}>Pecho (cm)</Text>
              <TextInput style={styles.input} value={chest} onChangeText={setChest} keyboardType="numeric" placeholder="Opcional" />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Fotos de Progreso</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.photoScroll}>
              {photos.map((uri, idx) => (
                <Image key={idx} source={{ uri }} style={styles.photoThumbnail} />
              ))}
              <TouchableOpacity style={styles.addPhotoButton} onPress={pickImage}>
                <Ionicons name="camera" size={24} color="#3B82F6" />
                <Text style={styles.addPhotoText}>Añadir</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>

          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Guardar Registro</Text>
          </TouchableOpacity>
        </View>

        {/* HISTORIAL */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Historial de Medidas</Text>
          {logs.length === 0 && <Text style={styles.emptyText}>No hay registros guardados.</Text>}
          {logs.map((log) => (
            <View key={log.id} style={styles.logItem}>
              <View style={styles.logHeader}>
                <Text style={styles.logDate}>{log.date}</Text>
                <TouchableOpacity onPress={() => deleteLog(log.id)}>
                  <Ionicons name="trash-outline" size={20} color="#EF4444" />
                </TouchableOpacity>
              </View>
              <Text style={styles.logWeight}>{log.weight} kg</Text>
              
              <View style={styles.logMeasurements}>
                {log.waist ? <Text style={styles.measureText}>Cintura: {log.waist} cm</Text> : null}
                {log.chest ? <Text style={styles.measureText}>Pecho: {log.chest} cm</Text> : null}
                {log.hips ? <Text style={styles.measureText}>Cadera: {log.hips} cm</Text> : null}
              </View>
              
              {log.photos && log.photos.length > 0 && (
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{marginTop: 8}}>
                  {log.photos.map((uri, i) => (
                    <Image key={i} source={{uri}} style={styles.logPhoto} />
                  ))}
                </ScrollView>
              )}
            </View>
          ))}
        </View>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
  },
  closeButton: {
    padding: 4,
  },
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  content: {
    padding: 20,
    paddingBottom: 100,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 16,
  },
  chartContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    height: 150,
    paddingTop: 20,
  },
  barColumn: {
    alignItems: 'center',
    flex: 1,
  },
  barTrack: {
    width: 24,
    height: 100,
    backgroundColor: '#EEF2FF',
    borderRadius: 12,
    justifyContent: 'flex-end',
    overflow: 'hidden',
    marginVertical: 8,
  },
  barFill: {
    width: '100%',
    backgroundColor: '#3B82F6',
    borderRadius: 12,
  },
  barValue: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#4B5563',
  },
  barLabel: {
    fontSize: 10,
    color: '#9CA3AF',
  },
  emptyText: {
    color: '#6B7280',
    fontStyle: 'italic',
    textAlign: 'center',
    paddingVertical: 20,
  },
  inputGroup: {
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4B5563',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    color: '#111827',
  },
  photoScroll: {
    flexDirection: 'row',
    marginTop: 8,
  },
  photoThumbnail: {
    width: 80,
    height: 80,
    borderRadius: 12,
    marginRight: 12,
  },
  addPhotoButton: {
    width: 80,
    height: 80,
    borderRadius: 12,
    backgroundColor: '#EEF2FF',
    borderWidth: 2,
    borderColor: '#C7D2FE',
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addPhotoText: {
    fontSize: 12,
    color: '#3B82F6',
    fontWeight: '600',
    marginTop: 4,
  },
  saveButton: {
    backgroundColor: '#10B981',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  logItem: {
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    paddingVertical: 16,
  },
  logHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  logDate: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '600',
  },
  logWeight: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
  },
  logMeasurements: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  measureText: {
    fontSize: 14,
    color: '#4B5563',
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  logPhoto: {
    width: 100,
    height: 100,
    borderRadius: 8,
    marginRight: 8,
  }
});
