import { Tabs } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors } from '@/constants/theme';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: 'rgba(21, 27, 45, 0.5)',
          borderTopWidth: 1,
          borderTopColor: 'rgba(59, 73, 75, 0.3)',
          height: 70,
          paddingBottom: 10,
          paddingTop: 8,
        },
        tabBarActiveTintColor: Colors.primaryFixedDim,
        tabBarInactiveTintColor: 'rgba(185, 202, 203, 0.5)',
        tabBarShowLabel: false,
      }}
    >
      <Tabs.Screen
        name="history"
        options={{
          tabBarIcon: ({ color, focused }) => (
            <MaterialIcons
              name="history"
              size={26}
              color={color}
              style={focused ? { textShadowColor: Colors.primaryFixedDim, textShadowRadius: 8 } : {}}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ color, focused }) => (
            <MaterialIcons
              name="mic"
              size={26}
              color={color}
              style={focused ? { textShadowColor: Colors.primaryFixedDim, textShadowRadius: 8 } : {}}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="chat"
        options={{
          tabBarIcon: ({ color, focused }) => (
            <MaterialIcons
              name="chat"
              size={26}
              color={color}
              style={focused ? { textShadowColor: Colors.primaryFixedDim, textShadowRadius: 8 } : {}}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ color, focused }) => (
            <MaterialIcons
              name="person"
              size={26}
              color={color}
              style={focused ? { textShadowColor: Colors.primaryFixedDim, textShadowRadius: 8 } : {}}
            />
          ),
        }}
      />
    </Tabs>
  );
}
