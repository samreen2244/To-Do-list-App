import React, { useEffect, useState } from 'react';
import { View, FlatList, Text, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import TaskItem from '../components/TaskItem';
import { useIsFocused } from '@react-navigation/native'; // 👈 Add this line

export default function CompletedScreen() {
  const [completedTasks, setCompletedTasks] = useState([]);
  const isFocused = useIsFocused(); // 👈 Track when screen is active

  useEffect(() => {
    const loadCompleted = async () => {
      try {
        const savedTasks = await AsyncStorage.getItem('tasks');
        if (savedTasks) {
          const allTasks = JSON.parse(savedTasks);
          const completed = allTasks.filter(t => t.completed);
          setCompletedTasks(completed);
        }
      } catch (e) {
        console.log('Error loading completed tasks:', e);
      }
    };
    if (isFocused) { // 👈 Reload when tab is opened again
      loadCompleted();
    }
  }, [isFocused]);

  return (
    <View style={styles.container}>
      {completedTasks.length === 0 ? (
        <Text style={styles.emptyText}>No completed tasks yet!</Text>
      ) : (
        <FlatList
          data={completedTasks}
          renderItem={({ item }) => (
            <TaskItem task={item} onComplete={() => {}} onDelete={() => {}} />
          )}
          keyExtractor={(item) => item.id}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  emptyText: { textAlign: 'center', marginTop: 30, color: '#999' },
});
