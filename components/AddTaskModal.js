import React, { useState } from 'react';
import { Modal, View, TextInput, Button, StyleSheet } from 'react-native';

export default function AddTaskModal({ visible, onAddTask, onClose, darkMode }) {
  const [taskTitle, setTaskTitle] = useState('');

  const handleAdd = () => {
    if (!taskTitle) return;
    const today = new Date();
    const formattedDate = today.toISOString().split('T')[0];
    onAddTask({ title: taskTitle, date: formattedDate });
    setTaskTitle('');
  };

  return (
    <Modal visible={visible} animationType="slide" transparent={true}>
      <View style={styles.modalContainer}>
        <View style={[styles.modalContent, { backgroundColor: darkMode ? '#222' : '#fff' }]}>
          <TextInput
            style={[styles.input, { color: darkMode ? '#fff' : '#000', borderBottomColor: darkMode ? '#555' : '#000' }]}
            placeholder="Enter task..."
            placeholderTextColor={darkMode ? '#aaa' : '#999'}
            value={taskTitle}
            onChangeText={setTaskTitle}
          />
          <Button title="Add Task" onPress={handleAdd} />
          <Button title="Cancel" onPress={onClose} color="red" />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalContainer: { flex: 1, justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.3)' },
  modalContent: { margin: 20, padding: 20, borderRadius: 10 },
  input: { borderBottomWidth: 1, marginBottom: 15, padding: 8 },
});
