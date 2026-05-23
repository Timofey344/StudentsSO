import React, { useState, useEffect } from 'react';

const STORAGE_KEY = 'focusos-data-v1';

const initialData = {
  xp: 0,
  level: 1,
  username: 'Student', // <-- Имя пользователя
  theme: 'dark',       // <-- Тема по умолчанию
  moodLogs: [],
  health: { water: 0, sleep: 7, food: 0, activity: 0 },
  settings: { focusMinutes: 25, breakMinutes: 5 },
  sessions: [],
  reminders: [],
  quickNotes: []       // <-- Быстрые заметки
};

export function useGameStats() {
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return { ...initialData, ...parsed, settings: { ...initialData.settings, ...parsed.settings }, health: { ...initialData.health, ...parsed.health } };
      }
      return initialData;
    } catch {
      return initialData;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    // Применяем тему к body
    document.body.className = data.theme;
  }, [data.theme, data]); // Перезапускаем при смене темы или данных

  // ... (старые функции addXP, addSession и т.д. остаются без изменений)
  // Для экономии места я не буду их дублировать, добавь их из предыдущего кода или просто добавь новые ниже:
  
  const addXP = (amount) => setData(prev => ({ ...prev, xp: prev.xp + amount, level: Math.floor((prev.xp + amount) / 100) + 1 }));
  const addSession = (duration, xp) => setData(prev => ({ ...prev, xp: prev.xp + xp, level: Math.floor((prev.xp + xp) / 100) + 1, sessions: [{ id: Date.now(), date: new Date().toISOString(), duration, xp }, ...prev.sessions] }));
  const addMoodLog = (log) => setData(prev => ({ ...prev, moodLogs: [log, ...prev.moodLogs] }));
  const deleteMoodLog = (id) => setData(prev => ({ ...prev, moodLogs: prev.moodLogs.filter(l => l.id !== id) }));
  const updateHealth = (field, value) => setData(prev => ({ ...prev, health: { ...prev.health, [field]: value } }));
  const updateSettings = (newSettings) => setData(prev => ({ ...prev, settings: { ...prev.settings, ...newSettings } }));
  
  // Напоминания
  const addReminder = (title, time) => setData(prev => ({ ...prev, reminders: [...prev.reminders, { id: Date.now(), title, time, completed: false, notified: false }] }));
  const deleteReminder = (id) => setData(prev => ({ ...prev, reminders: prev.reminders.filter(r => r.id !== id) }));
  const toggleReminder = (id) => setData(prev => ({ ...prev, reminders: prev.reminders.map(r => r.id === id ? { ...r, completed: !r.completed } : r) }));
  const markNotified = (id) => setData(prev => ({ ...prev, reminders: prev.reminders.map(r => r.id === id ? { ...r, notified: true } : r) }));

  // 🔥 НОВЫЕ ФУНКЦИИ:
  
  const setUsername = (name) => setData(prev => ({ ...prev, username: name }));
  const setTheme = (theme) => setData(prev => ({ ...prev, theme }));
  
  const addQuickNote = (text) => {
    setData(prev => ({ ...prev, quickNotes: [{ id: Date.now(), text, time: new Date().toLocaleTimeString() }, ...prev.quickNotes] }));
  };
  
  const deleteQuickNote = (id) => setData(prev => ({ ...prev, quickNotes: prev.quickNotes.filter(n => n.id !== id) }));

  return { 
    xp: data.xp, level: data.level, username: data.username, theme: data.theme,
    moodLogs: data.moodLogs, health: data.health, settings: data.settings, sessions: data.sessions, reminders: data.reminders, quickNotes: data.quickNotes,
    addXP, addSession, addMoodLog, deleteMoodLog, updateHealth, updateSettings,
    addReminder, deleteReminder, toggleReminder, markNotified,
    setUsername, setTheme, addQuickNote, deleteQuickNote
  };
}