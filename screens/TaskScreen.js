import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import TaskItem from '../components/TaskItem';
import AddTaskModal from '../components/AddTaskModal';
import { useIsFocused } from '@react-navigation/native';

export default function TasksScreen({ darkMode }) {
  const [tasks, setTasks] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const isFocused = useIsFocused();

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

  const saveTasks = async (newTasks) => {
    try {
      setTasks(newTasks);
      await AsyncStorage.setItem('tasks', JSON.stringify(newTasks));
    } catch (e) {
      console.log('Error saving tasks:', e);
    }
  };

  const addTask = (taskTitle) => {
    if (!taskTitle) return;
    const today = new Date().toISOString().split('T')[0];
    const newList = [...tasks, { id: Date.now().toString(), title: taskTitle, completed: false, date: today }];
    saveTasks(newList);
    setShowModal(false);
  };

  const toggleTask = (id) => {
    const updated = tasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
    saveTasks(updated);
  };

  const deleteTask = (id) => {
    const filtered = tasks.filter(t => t.id !== id);
    saveTasks(filtered);
  };

  const incompleteTasks = tasks.filter(t => !t.completed);
  const completedTasks = tasks.filter(t => t.completed);

  return (
    <View style={[styles.container, { backgroundColor: darkMode ? '#121212' : '#fff' }]}>

      {/* My Tasks */}
      <Text style={[styles.sectionTitle, { color: darkMode ? '#fff' : '#000' }]}>
        My Tasks
      </Text>

      {incompleteTasks.length === 0 ? (
        <Text style={[styles.emptyText, { color: darkMode ? '#aaa' : '#555' }]}>
          No tasks yet.
        </Text>
      ) : (
        <FlatList
          data={incompleteTasks}
          renderItem={({ item }) => (
            <TaskItem task={item} onComplete={toggleTask} onDelete={deleteTask} darkMode={darkMode} />
          )}
          keyExtractor={(item) => item.id}
        />
      )}

      {/* Completed Tasks */}
      <Text style={[styles.sectionTitle, { color: darkMode ? '#fff' : '#000', marginTop: 30 }]}>
        Completed Tasks
      </Text>

      {completedTasks.length === 0 ? (
        <Text style={[styles.emptyText, { color: darkMode ? '#aaa' : '#555' }]}>
          No completed tasks.
        </Text>
      ) : (
        <FlatList
          data={completedTasks}
          renderItem={({ item }) => (
            <TaskItem task={item} onComplete={toggleTask} onDelete={deleteTask} darkMode={darkMode} />
          )}
          keyExtractor={(item) => item.id}
        />
      )}

      {/* Floating Add Button */}
      <TouchableOpacity style={styles.addButton} onPress={() => setShowModal(true)}>
        <Ionicons name="add" size={32} color="white" />
      </TouchableOpacity>

      {/* Add Task Modal */}
      <AddTaskModal
        visible={showModal}
        onAddTask={addTask}
        onClose={() => setShowModal(false)}
        darkMode={darkMode}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 20, paddingTop: 100 }, // 🔹 Thoda top se space diya
  sectionTitle: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
  emptyText: { textAlign: 'center', marginTop: 10 },
  addButton: {
    position: 'absolute',
    bottom: 30,
    alignSelf: 'center',
    backgroundColor: '#007AFF',
    borderRadius: 50,
    padding: 15,
    elevation: 5,
    zIndex: 10,
  },
});
