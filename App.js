import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from './screens/HomeScreens';
import FavoritesScreen from './screens/FavoritesScreen';
import { initDB } from './database/db'; 
import { useEffect, useState } from 'react';
import { ActivityIndicator } from 'react-native';

const Tab = createBottomTabNavigator();

export default function App() 
{
  const [dbReady, setDbReady] = useState(false);

  useEffect(() => {
    async function setup()
    {
      await initDB();
      setDbReady(true);
    }
    setup();
  }, []);

  if(!dbReady)
  {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
        <Text>Loading database...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text>Open up App.js to start working on your app!</Text>
      <StatusBar style="auto" />
    </View>,
    <NavigationContainer>
      <Tab.Navigator screenOptions = {({ route }) => ({
            tabBarIcon: ({ color,size }) => {
              if (route.name === 'Home') return <Ionicons name='home' size={size} color={color}/>
              else return <Ionicons name='star' size={size} color={color} />
            },
      })}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Favorite" component={FavoritesScreen} />   
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
