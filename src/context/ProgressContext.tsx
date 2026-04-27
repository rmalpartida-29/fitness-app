import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';

export interface ProgressLog {
  id: string;
  date: string;
  weight: string;
  waist: string;
  chest: string;
  hips: string;
  photos: string[];
}

interface ProgressContextType {
  logs: ProgressLog[];
  addLog: (log: ProgressLog) => void;
  deleteLog: (id: string) => void;
}

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export function ProgressProvider({ children }: { children: ReactNode }) {
  // Inicializamos con un dato de muestra para que la gráfica no esté vacía.
  const [logs, setLogs] = useState<ProgressLog[]>([
    {
      id: 'mock-1',
      date: '10 Abr 2026',
      weight: '75.5',
      waist: '85',
      chest: '100',
      hips: '95',
      photos: []
    },
    {
      id: 'mock-2',
      date: '17 Abr 2026',
      weight: '74.8',
      waist: '84',
      chest: '101',
      hips: '94',
      photos: []
    }
  ]);

  const addLog = (log: ProgressLog) => {
    // Almacenamos al principio (más reciente primero)
    setLogs((prevLogs) => [log, ...prevLogs]);
  };

  const deleteLog = (id: string) => {
    setLogs((prevLogs) => prevLogs.filter(log => log.id !== id));
  };

  return (
    <ProgressContext.Provider value={{ logs, addLog, deleteLog }}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (context === undefined) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
}
