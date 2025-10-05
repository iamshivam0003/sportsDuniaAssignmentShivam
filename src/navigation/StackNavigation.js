import { View, Text, Image } from 'react-native';
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import Splash from '../screen/Splash';
import Home from '../screen/Home';

const Stack = createStackNavigator();

const StackNavigation = () => {
  return (
    <Stack.Navigator initialRouteName="Splash">
      <Stack.Screen
        name="Splash"
        component={Splash}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Home"
        component={Home}
        options={{
          headerTitle: () => (
            <Image
              source={require('../assets/sd-logo.png')}
              style={{
                width: 180,
                height: 50,
                resizeMode: 'contain',
              }}
            />
          ),
          headerTitleAlign: 'center',
          headerStyle: {
            backgroundColor: '#89b4daff',
          },
        }}
      />
    </Stack.Navigator>
  );
};

export default StackNavigation;
