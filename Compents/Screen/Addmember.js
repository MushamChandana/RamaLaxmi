import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

const AddMember = ({navigation}) => {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [address, setAddress] = useState('');
  const [chitti1, setChitti1] = useState(''); 
  const [chitti2, setChitti2] = useState('');

  const handleSave = () => {
    const data = { name, mobile, address, chitti1, chitti2 };
    console.log('Saved Data:', data);
    // alert('Member Saved Successfully');
navigation.navigate('MainDrawer');  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Add Member</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Full Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter full name"
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>Mobile Number</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter mobile number"
          keyboardType="numeric"
          value={mobile}
          onChangeText={setMobile}
        />

        <Text style={styles.label}>Address</Text>
        <TextInput
          style={[styles.input, { height: 80 }]}
          placeholder="Enter address"
          multiline
          value={address}
          onChangeText={setAddress}
        />

        <Text style={styles.label}>Chitti 1</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter chitti amount"
          keyboardType="numeric"
          value={chitti1}
          onChangeText={setChitti1}
        />

        <Text style={styles.label}>Chitti 2</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter chitti amount"
          keyboardType="numeric"
          value={chitti2}
          onChangeText={setChitti2}
        />

        <TouchableOpacity style={styles.button} onPress={handleSave}>
          <Text style={styles.buttonText}>Save Member</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default AddMember;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6F8',
    padding: 15,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    elevation: 4,
  },
  label: {
    fontSize: 14,
    marginTop: 10,
    color: '#555',
  },
  input: {
    backgroundColor: '#F9F9F9',
    borderRadius: 8,
    padding: 12,
    marginTop: 5,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  button: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
  },
  buttonText: {
    textAlign: 'center',
    color: '#fff',
    fontWeight: 'bold',
  },
});