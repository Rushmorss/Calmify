import React, { useState, createContext, useContext } from 'react';
interface DiaryEntry {
  id: string;
  date: string;
  emotion: string;
  emoji: string;
  note: string;
  activities: string[];
  images?: string[];
}
interface TestResult {
  id: string;
  testId: string;
  testName: string;
  date: string;
  score: number;
  totalQuestions: number;
  answers: number[];
}
interface AppContextType {
  userName: string;
  setUserName: (name: string) => void;
  diaryEntries: DiaryEntry[];
  addDiaryEntry: (entry: DiaryEntry) => void;
  updateDiaryEntry: (id: string, entry: DiaryEntry) => void;
  deleteDiaryEntry: (id: string) => void;
  testResults: TestResult[];
  addTestResult: (result: TestResult) => void;
}
const AppContext = createContext<AppContextType | undefined>(undefined);
export function AppProvider({
  children
}: {
  children: ReactNode;
}) {
  const [userName, setUserName] = useState('ABC');
  const [diaryEntries, setDiaryEntries] = useState<DiaryEntry[]>([{
    id: '1',
    date: '2024-01-15',
    emotion: 'Rất tốt',
    emoji: '😊',
    note: 'Hôm nay làm việc hiệu quả, gặp bạn bè và có những khoảnh khắc vui vẻ',
    activities: ['Tập thể dục', 'Gặp bạn bè', 'Làm việc'],
    images: []
  }]);
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const addDiaryEntry = (entry: DiaryEntry) => {
    setDiaryEntries([entry, ...diaryEntries]);
  };
  const updateDiaryEntry = (id: string, updatedEntry: DiaryEntry) => {
    setDiaryEntries(diaryEntries.map(entry => entry.id === id ? updatedEntry : entry));
  };
  const deleteDiaryEntry = (id: string) => {
    setDiaryEntries(diaryEntries.filter(entry => entry.id !== id));
  };
  const addTestResult = (result: TestResult) => {
    setTestResults([result, ...testResults]);
  };
  return <AppContext.Provider value={{
    userName,
    setUserName,
    diaryEntries,
    addDiaryEntry,
    updateDiaryEntry,
    deleteDiaryEntry,
    testResults,
    addTestResult
  }}>
      {children}
    </AppContext.Provider>;
}
export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
}