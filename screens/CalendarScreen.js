import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { Calendar } from 'react-native-calendars';
import AsyncStorage from '@react-native-async-storage/async-storage';
import TaskItem from '../components/TaskItem';
import { useIsFocused } from '@react-navigation/native';

export default function CalendarScreen({ darkMode }) {
  const [tasks, setTasks] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const isFocused = useIsFocused();

  // Load tasks when screen is focused
  useEffect(() => {
    const loadTasks = async () => {
      try {
        const savedTasks = await AsyncStorage.getItem('tasks');
        if (savedTasks) setTasks(JSON.parse(savedTasks));
      } catch (e) {
        console.log('Error loading tasks:', e);
      }
    };
    if (isFocused) loadTasks();
  }, [isFocused]);

  // Filter tasks for the selected date
  const tasksForDate = tasks.filter(task => task.date === selectedDate);

  return (
    <View style={[styles.container, { backgroundColor: darkMode ? '#121212' : '#fff' }]}>
      
      {/* Calendar */}
      <Calendar
        onDayPress={day => setSelectedDate(day.dateString)}
        markedDates={{
          [selectedDate]: { selected: true, selectedColor: '#007AFF' },
        }}
        theme={{
          backgroundColor: darkMode ? '#121212' : '#fff',
          calendarBackground: darkMode ? '#121212' : '#fff',
          textSectionTitleColor: darkMode ? '#fff' : '#000',
          monthTextColor: darkMode ? '#fff' : '#000',
          arrowColor: darkMode ? '#fff' : '#000',
          todayTextColor: '#007AFF',
          selectedDayBackgroundColor: '#007AFF',
          dayTextColor: darkMode ? '#fff' : '#000',
        }}
      />

      {/* Tasks for selected date */}
      <Text style={[styles.subtitle, { color: darkMode ? '#fff' : '#000' }]}>
        {selectedDate === new Date().toISOString().split('T')[0] ? "Today's Tasks" : `Tasks for ${selectedDate}`}
      </Text>

      {tasksForDate.length === 0 ? (
        <Text style={[styles.noTasksText, { color: darkMode ? '#aaa' : '#555' }]}>
          No tasks for this date.
        </Text>
      ) : (
        <FlatList
          data={tasksForDate}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TaskItem task={item} onComplete={() => {}} onDelete={() => {}} darkMode={darkMode} />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  subtitle: { fontSize: 18, fontWeight: 'bold', marginTop: 15, marginBottom: 5 },
  noTasksText: { textAlign: 'center', marginTop: 10 },
});
