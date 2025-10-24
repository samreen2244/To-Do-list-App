import React, { useState } from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen({ darkMode, setDarkMode }) {
  // Local state for switches
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [helpSportsEnabled, setHelpSportsEnabled] = useState(true);

  const rowStyle = { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    paddingVertical: 15, 
    borderBottomWidth: 1, 
    borderBottomColor: '#ccc' 
  };

  const leftRowStyle = { flexDirection: 'row', alignItems: 'center' };
  const textStyle = { color: darkMode ? '#fff' : '#000', fontSize: 16, marginLeft: 10 };

  return (
    <View style={[styles.container, { backgroundColor: darkMode ? '#121212' : '#fff' }]}>
      <Text style={[styles.title, { color: darkMode ? '#fff' : '#000' }]}>Profile</Text>

      {/* Dark Mode */}
      <View style={rowStyle}>
        <View style={leftRowStyle}>
          <Ionicons name="moon" size={24} color={darkMode ? '#fff' : '#007AFF'} />
          <Text style={textStyle}>Dark Mode</Text>
        </View>
        <Switch
          value={darkMode}
          onValueChange={(value) => setDarkMode(value)}
          thumbColor={darkMode ? '#fff' : '#007AFF'}
          trackColor={{ false: '#767577', true: '#007AFF' }}
        />
      </View>

      {/* Notifications */}
      <View style={rowStyle}>
        <View style={leftRowStyle}>
          <Ionicons name="notifications" size={24} color={darkMode ? '#fff' : '#007AFF'} />
          <Text style={textStyle}>Notifications</Text>
        </View>
        <Switch
          value={notificationsEnabled}
          onValueChange={(value) => setNotificationsEnabled(value)}
          thumbColor={notificationsEnabled ? '#007AFF' : '#fff'}
          trackColor={{ false: '#767577', true: '#007AFF' }}
        />
      </View>

      {/* Help & Sports */}
      <View style={rowStyle}>
        <View style={leftRowStyle}>
          <Ionicons name="help-circle" size={24} color={darkMode ? '#fff' : '#007AFF'} />
          <Text style={textStyle}>Help & Sports</Text>
        </View>
        <Switch
          value={helpSportsEnabled}
          onValueChange={(value) => setHelpSportsEnabled(value)}
          thumbColor={helpSportsEnabled ? '#007AFF' : '#fff'}
          trackColor={{ false: '#767577', true: '#007AFF' }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 30 },
});
