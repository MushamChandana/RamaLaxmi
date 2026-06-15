import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';

const Members = ({navigation}) => {


    const members = [
  {
    id: '1',
    name: 'Ramesh Kumar',
    mobile: '9876543210',
    address: 'Vijayawada',
    chit: '₹1,00,000',
    month: '12/20',
  },
  {
    id: '2',
    name: 'Suresh',
    mobile: '9123456780',
    address: 'Guntur',
    chit: '₹50,000',
    month: '5/20',
  },
];

const MemberCard = ({ item }) => (
  <View style={styles.card}>
    <Text style={styles.name}>👤 {item.name}</Text>
    <Text>📞 {item.mobile}</Text>
    <Text>🏠 {item.address}</Text>
    <Text style={styles.chit}>💰 {item.chit} | Month: {item.month}</Text>
  </View>
);
    const handleMember = () => {
         navigation.navigate('AddMember')

    }

    return (
    <View style={styles.container}>
      <Text style={styles.header}>Members</Text>

      <FlatList
        data={members}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MemberCard item={item} />}
      />

      <TouchableOpacity style={styles.addButton}
                      onPress={handleMember}

      >
        <Text style={styles.addText}>+ Add Member</Text>
      </TouchableOpacity>
    </View>
  );
}
export default Members


const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#f5f5f5' },

  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  card: {
    backgroundColor: '#fff',
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
    elevation: 3,
  },

  name: {
    fontSize: 16,
    fontWeight: 'bold',
  },

  chit: {
    marginTop: 5,
    fontWeight: 'bold',
    color: 'green',
  },

  addButton: {
    backgroundColor: '#007bff',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },

  addText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});