import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView, Alert } from 'react-native';
import api from '../../utils/apiConfig';

export default function DriverRegisterScreen({ navigation }: any) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });

  const handleRegister = async () => {
    try {
      console.log('Register Driver Attempt', formData);
      const response = await api.post('/auth/register', {
        ...formData,
        role: 'DRIVER'
      });
      
      if (response.data.token) {
        Alert.alert('Success', 'Registration successful');
        navigation.replace('Home');
      }
    } catch (error: any) {
      console.error('Registration Error:', error);
      Alert.alert('Error', error.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Register as Driver</Text>
      
      <TextInput style={styles.input} placeholder="Full Name" onChangeText={(v) => setFormData({...formData, name: v})} />
      <TextInput style={styles.input} placeholder="Email" keyboardType="email-address" autoCapitalize="none" onChangeText={(v) => setFormData({...formData, email: v})} />
      <TextInput style={styles.input} placeholder="Phone Number" keyboardType="phone-pad" onChangeText={(v) => setFormData({...formData, phone: v})} />
      <TextInput style={styles.input} placeholder="Password" secureTextEntry onChangeText={(v) => setFormData({...formData, password: v})} />
      <TextInput style={styles.input} placeholder="Confirm Password" secureTextEntry onChangeText={(v) => setFormData({...formData, confirmPassword: v})} />
      
      <Button title="Register" onPress={handleRegister} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#fff',
    justifyContent: 'center'
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 15,
    borderRadius: 5,
  },
});
