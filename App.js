import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/screens/HomeScreen';
import SignToTextScreen from './src/screens/SignToTextScreen';
import TextToSignScreen from './src/screens/TextToSignScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#2196F3',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen 
          name="Home" 
          component={HomeScreen}
          options={{ title: 'LSM Traductor' }}
        />
        <Stack.Screen 
          name="SignToText" 
          component={SignToTextScreen}
          options={{ title: 'Señas a Texto' }}
        />
        <Stack.Screen 
          name="TextToSign" 
          component={TextToSignScreen}
          options={{ title: 'Texto a Señas' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}