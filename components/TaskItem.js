import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const TaskItem = ({ task, onComplete, onDelete, darkMode }) => {
  return (
    <View style={[styles.taskContainer, { backgroundColor: darkMode ? '#333' : '#f5f5f5' }]}>
      <TouchableOpacity onPress={() => onComplete(task.id)} style={{ flex: 1 }}>
        <Text style={[styles.taskText, task.completed && styles.completed, { color: darkMode ? '#fff' : '#333' }]}>
          {task.title}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => onDelete(task.id)}>
        <Text style={styles.deleteBtn}>🗑️</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  taskContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    marginVertical: 5,
    borderRadius: 10,
  },
  taskText: { fontSize: 16 },
  completed: { textDecorationLine: 'line-through', color: '#888' },
  deleteBtn: { fontSize: 18 },
});

export default TaskItem;
