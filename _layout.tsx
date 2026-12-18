import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        tabBarShowLabel: false,

        tabBarActiveTintColor: '#FFFFFF',
        tabBarInactiveTintColor: '#8E8E93',

        tabBarStyle: {
          backgroundColor: '#090D12',
          borderTopColor: '#252525',
          borderTopWidth: 0.5,
          height: 85,
          paddingTop: 10,
          paddingBottom: 22,
        },
      }}>
      //home
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? 'home' : 'home-outline'}
              size={size + 3}
              color={color}/>
          ),
        }}/>

      //reels
      <Tabs.Screen
        name="reels"
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? 'play-circle' : 'play-circle-outline'}
              size={size + 3}
              color={color}/>
          ),
        }}/>

      // search
      <Tabs.Screen
        name="search"
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="search-outline"
              size={size + 3}
              color={color}
            />
          ),
        }}
      />

      // mesasges
      <Tabs.Screen
        name="messages"
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? 'chatbubble' : 'chatbubble-outline'}
              size={size + 3}
              color={color}/>
          ),
        }}/>

       //profile
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? 'person-circle' : 'person-circle-outline'}
              size={size + 3}
              color={color}/>
          ),
        }}/>
    </Tabs>
  );
}