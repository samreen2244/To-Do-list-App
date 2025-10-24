import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import TaskScreen from './screens/TaskScreen';
import CalendarScreen from './screens/CalendarScreen';
import ProfileScreen from './screens/ProfileScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ color, size }) => {
            let iconName;
            if (route.name === 'Tasks') iconName = 'list';
            else if (route.name === 'Calendar') iconName = 'calendar';
            else if (route.name === 'Profile') iconName = 'person';
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#007AFF',
          tabBarInactiveTintColor: 'gray',
          headerShown: false,
          tabBarStyle: { backgroundColor: darkMode ? '#121212' : '#fff' },
        })}
      >
        <Tab.Screen name="Tasks">
          {() => <TaskScreen darkMode={darkMode} />}
        </Tab.Screen>
        <Tab.Screen name="Calendar">
          {() => <CalendarScreen darkMode={darkMode} />}
        </Tab.Screen>
        <Tab.Screen name="Profile">
          {() => <ProfileScreen darkMode={darkMode} setDarkMode={setDarkMode} />}
        </Tab.Screen>
      </Tab.Navigator>
    </NavigationContainer>
  );
}
