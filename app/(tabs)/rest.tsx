import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { useState, useEffect } from 'react';
import { Ionicons } from '@expo/vector-icons';

export default function RestScreen() {
  const [timeLeft, setTimeLeft] = useState(90); // default 90s
  const [isActive, setIsActive] = useState(false);
  const [initialTime, setInitialTime] = useState(90);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(time => time - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      if (interval) clearInterval(interval);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft]);

  const toggleTimer = () => {
    if (timeLeft > 0) {
      setIsActive(!isActive);
    }
  };

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(initialTime);
  };

  const setPreset = (seconds: number) => {
    setIsActive(false);
    setInitialTime(seconds);
    setTimeLeft(seconds);
  };

  const addTime = (seconds: number) => {
    setTimeLeft(prev => prev + seconds);
  };

  const formatTime = (totalSeconds: number) => {
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const presets = [
    { label: '30s', value: 30 },
    { label: '1m', value: 60 },
    { label: '1m 30s', value: 90 },
    { label: '2m', value: 120 },
    { label: '3m', value: 180 },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Descanso</Text>
      </View>
      
      <View style={styles.timerContainer}>
        <View style={[styles.circle, isActive && styles.circleActive]}>
          <Text style={styles.timeText}>{formatTime(timeLeft)}</Text>
          <Text style={styles.timeLabel}>
            {timeLeft === 0 ? '¡Tiempo terminado!' : isActive ? 'En curso...' : 'Pausado'}
          </Text>
        </View>
      </View>

      <View style={styles.presetsContainer}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          contentContainerStyle={styles.presetsScroll}
        >
          {presets.map(preset => (
            <TouchableOpacity 
              key={preset.value} 
              style={[
                styles.presetChip, 
                initialTime === preset.value && !isActive && styles.presetChipActive
              ]}
              onPress={() => setPreset(preset.value)}
            >
              <Text 
                style={[
                  styles.presetText, 
                  initialTime === preset.value && !isActive && styles.presetTextActive
                ]}
              >
                {preset.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity style={[styles.button, styles.secondaryButton]} onPress={() => addTime(30)}>
          <Text style={[styles.buttonText, styles.secondaryButtonText]}>+30s</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.button, styles.primaryButton, isActive && styles.pauseButton]} 
          onPress={toggleTimer}
        >
          <Ionicons name={isActive ? "pause" : "play"} size={20} color="#FFFFFF" style={styles.buttonIcon} />
          <Text style={styles.primaryButtonText}>{isActive ? 'Pausar' : 'Iniciar'}</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={[styles.button, styles.secondaryButton]} onPress={() => addTime(60)}>
          <Text style={[styles.buttonText, styles.secondaryButtonText]}>+1m</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.resetButton} onPress={resetTimer}>
        <Ionicons name="refresh" size={18} color="#9CA3AF" />
        <Text style={styles.resetButtonText}>Reiniciar Temporizador</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111827', // Tema oscuro para la pantalla de descanso
  },
  header: {
    padding: 20,
    paddingTop: 60,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  timerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  circle: {
    width: 280,
    height: 280,
    borderRadius: 140,
    borderWidth: 8,
    borderColor: '#374151',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1F2937',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  circleActive: {
    borderColor: '#3B82F6',
    shadowColor: '#3B82F6',
    shadowOpacity: 0.5,
  },
  timeText: {
    fontSize: 64,
    fontWeight: 'bold',
    color: '#FFFFFF',
    fontVariant: ['tabular-nums'],
  },
  timeLabel: {
    fontSize: 14,
    color: '#9CA3AF',
    marginTop: 8,
  },
  presetsContainer: {
    height: 60,
    marginBottom: 20,
  },
  presetsScroll: {
    paddingHorizontal: 20,
    alignItems: 'center',
    gap: 12,
  },
  presetChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#1F2937',
    borderWidth: 1,
    borderColor: '#374151',
  },
  presetChipActive: {
    backgroundColor: '#3B82F6',
    borderColor: '#3B82F6',
  },
  presetText: {
    color: '#D1D5DB',
    fontWeight: '600',
  },
  presetTextActive: {
    color: '#FFFFFF',
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  button: {
    paddingVertical: 16,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  primaryButton: {
    backgroundColor: '#3B82F6',
    flex: 2,
  },
  pauseButton: {
    backgroundColor: '#F59E0B',
  },
  secondaryButton: {
    backgroundColor: '#1F2937',
    flex: 1,
  },
  buttonIcon: {
    marginRight: 8,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  secondaryButtonText: {
    color: '#D1D5DB',
  },
  resetButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 40,
    gap: 8,
  },
  resetButtonText: {
    color: '#9CA3AF',
    fontSize: 16,
    fontWeight: '600',
  }
});
