import React, { useState, useEffect } from 'react';
import { View, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import TaskItem from '../components/TaskItem';
import AddTaskModal from '../components/AddTaskModal';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function HomeScreen({ navigation }) {
  const [tasks, setTasks] = useState([]);
  const [showModal, setShowModal] = useState(false);

  // ✅ Load tasks from AsyncStorage (when app starts)
  useEffect(() => {
    const loadTasks = async () => {
      try {
        const savedTasks = await AsyncStorage.getItem('tasks');
        if (savedTasks) {
          setTasks(JSON.parse(savedTasks));
        }
      } catch (e) {
        console.log('Error loading tasks:', e);
      }
    };
    loadTasks();
  }, []);

  // ✅ Save tasks function
  const saveTasks = async (newTasks) => {
    try {
      setTasks(newTasks);
      await AsyncStorage.setItem('tasks', JSON.stringify(newTasks));
    } catch (e) {
      console.log('Error saving tasks:', e);
    }
  };

  // ✅ Add a new task
  const addTask = (taskTitle) => {
    if (!taskTitle) return;
    const newList = [...tasks, { id: Date.now().toString(), title: taskTitle, completed: false }];
    saveTasks(newList);
    setShowModal(false);
  };

  // ✅ Toggle task completion
  const toggleTask = (id) => {
    const updated = tasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
    saveTasks(updated);
  };

  // ✅ Delete a task
  const deleteTask = (id) => {
    const filtered = tasks.filter(t => t.id !== id);
    saveTasks(filtered);
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={tasks}
        renderItem={({ item }) => (
          <TaskItem task={item} onComplete={toggleTask} onDelete={deleteTask} />
        )}
        keyExtractor={(item) => item.id}
      />
      <TouchableOpacity style={styles.addButton} onPress={() => setShowModal(true)}>
        <Ionicons name="add" size={32} color="white" />
      </TouchableOpacity>

      <AddTaskModal visible={showModal} onAddTask={addTask} onClose={() => setShowModal(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  addButton: {
    position: 'absolute',
    bottom: 30,
    alignSelf: 'center',  // 👈 Center me show karega
    backgroundColor: '#007AFF',
    borderRadius: 50,
    padding: 15,
    elevation: 5,
    zIndex: 10,
  },
});
