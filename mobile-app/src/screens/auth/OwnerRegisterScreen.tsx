import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView, Alert } from 'react-native';

export default function OwnerRegisterScreen({ navigation }: any) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    businessName: '',
    parkingAddress: ''
  });

  const handleRegister = () => {
    console.log('Register Owner', formData);
    Alert.alert("Registration Submitted", "Your application is pending admin approval.");
    navigation.navigate('Welcome');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Register Parking Space</Text>
      
      <TextInput style={styles.input} placeholder="Full Name" onChangeText={(v) => setFormData({...formData, name: v})} />
      <TextInput style={styles.input} placeholder="Business Name" onChangeText={(v) => setFormData({...formData, businessName: v})} />
      <TextInput style={styles.input} placeholder="Email" keyboardType="email-address" autoCapitalize="none" onChangeText={(v) => setFormData({...formData, email: v})} />
      <TextInput style={styles.input} placeholder="Phone Number" keyboardType="phone-pad" onChangeText={(v) => setFormData({...formData, phone: v})} />
      <TextInput style={styles.input} placeholder="Parking Address" onChangeText={(v) => setFormData({...formData, parkingAddress: v})} />
      <TextInput style={styles.input} placeholder="Password" secureTextEntry onChangeText={(v) => setFormData({...formData, password: v})} />
      <TextInput style={styles.input} placeholder="Confirm Password" secureTextEntry onChangeText={(v) => setFormData({...formData, confirmPassword: v})} />
      
      {/* Upload document placeholders would go here */}
      <View style={styles.uploadStub}>
        <Text>Upload ID & Ownership Proof (Stub)</Text>
      </View>

      <Button title="Submit Application" onPress={handleRegister} color="#e67e22" />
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
    color: '#e67e22',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 15,
    borderRadius: 5,
  },
  uploadStub: {
    padding: 15,
    backgroundColor: '#eee',
    marginBottom: 15,
    alignItems: 'center',
    borderRadius: 5
  }
});
