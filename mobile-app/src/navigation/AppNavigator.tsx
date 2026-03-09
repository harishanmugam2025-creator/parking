import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import SplashScreen from '../screens/auth/SplashScreen';
import WelcomeScreen from '../screens/auth/WelcomeScreen';
import DriverLoginScreen from '../screens/auth/DriverLoginScreen';
import DriverRegisterScreen from '../screens/auth/DriverRegisterScreen';
import OwnerLoginScreen from '../screens/auth/OwnerLoginScreen';
import OwnerRegisterScreen from '../screens/auth/OwnerRegisterScreen';
import AdminLoginScreen from '../screens/auth/AdminLoginScreen';
import HomeScreen from '../screens/HomeScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Splash">
        <Stack.Screen name="Splash" component={SplashScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
        
        {/* Driver Auth */}
        <Stack.Screen name="DriverLogin" component={DriverLoginScreen} options={{ title: 'Driver Login' }} />
        <Stack.Screen name="DriverRegister" component={DriverRegisterScreen} options={{ title: 'Driver Registration' }} />
        
        {/* Owner Auth */}
        <Stack.Screen name="OwnerLogin" component={OwnerLoginScreen} options={{ title: 'Owner Login' }} />
        <Stack.Screen name="OwnerRegister" component={OwnerRegisterScreen} options={{ title: 'Register Parking' }} />
        
        {/* Admin Auth */}
        <Stack.Screen name="AdminLogin" component={AdminLoginScreen} options={{ title: 'Admin Portal', headerShown: false }} />
        
        {/* App Main (Stub) */}
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Dashboard', headerShown: false }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
