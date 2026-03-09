import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

export default function WelcomeScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to Parking</Text>
      <View style={styles.buttonContainer}>
        <Button title="Continue as Driver" onPress={() => navigation.navigate('DriverLogin')} />
        <View style={styles.space} />
        <Button title="Continue as Parking Owner" onPress={() => navigation.navigate('OwnerLogin')} />
        <View style={styles.space} />
        <Button title="Admin Login" onPress={() => navigation.navigate('AdminLogin')} color="#888" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 40,
  },
  buttonContainer: {
    width: '100%',
  },
  space: {
    height: 15,
  },
});
