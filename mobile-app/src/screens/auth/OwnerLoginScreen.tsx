import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, TouchableOpacity, Alert } from 'react-native';

export default function OwnerLoginScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    console.log('Owner Login', { email, password });
    // Example approval check simulation
    const isApproved = true; 
    if (!isApproved) {
      Alert.alert("Pending Approval", "Your account is under admin review.");
      return;
    }
    // Navigate to owner dashboard
    navigation.replace('Home');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Parking Owner Login</Text>
      
      <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize="none" />
      <TextInput style={styles.input} placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />
      
      <Button title="Login" onPress={handleLogin} />
      
      <View style={styles.links}>
        <TouchableOpacity onPress={() => navigation.navigate('OwnerRegister')}>
          <Text style={styles.linkText}>Register new space</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#e67e22',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 15,
    borderRadius: 5,
  },
  links: {
    alignItems: 'center',
    marginTop: 20,
  },
  linkText: {
    color: '#e67e22',
  }
});
