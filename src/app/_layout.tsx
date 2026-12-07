import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function RootLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen
        name="home/index"
        options={{
          tabBarShowLabel: false,
          title: 'Início',
          tabBarIcon: ({ focused, size, color }) => (
            <Ionicons
              name={focused ? 'home' : 'home-outline'}
              size={size}
              color={typeof color === 'number' ? '#000' : color ?? '#000'}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="passwords/index"
        options={{
            tabBarShowLabel: false, 
            title: 'Senhas',
            tabBarIcon: ({ focused, size, color }) => (
            <Ionicons
              name={focused ? 'lock-closed' : 'lock-closed-outline'}
              size={size}
              color={typeof color === 'number' ? '#000' : color ?? '#000'}
            />
          ),
        }}
      />
    </Tabs>
  );
}