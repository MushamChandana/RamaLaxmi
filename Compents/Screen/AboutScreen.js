import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const payments = [
  {
    id: '1',
    name: 'Ramesh Kumar',
    amount: '₹5,000',
    date: '10-Apr-2026',
    status: 'Paid',
    month: 'Month 12',
  },
  {
    id: '2',
    name: 'Suresh',
    amount: '₹5,000',
    date: '12-Apr-2026',
    status: 'Pending',
    month: 'Month 12',
  },
];

const PaymentCard = ({ item }) => {
  const isPaid = item.status === 'Paid';

  return (
    <View style={styles.card}>
      
      {/* Name */}
      <View style={styles.row}>
        <Icon name="person" size={20} color="#333" />
        <Text style={styles.name}>{item.name}</Text>
      </View>

      {/* Month */}
      <View style={styles.row}>
        <Icon name="calendar-today" size={18} color="#555" />
        <Text style={styles.text}>{item.month}</Text>
      </View>

      {/* Date */}
      <View style={styles.row}>
        <Icon name="event" size={18} color="#555" />
        <Text style={styles.text}>{item.date}</Text>
      </View>

      {/* Amount */}
      <View style={styles.amountBox}>
        <Icon name="currency-rupee" size={18} color="green" />
        <Text style={styles.amount}>{item.amount}</Text>
      </View>

      {/* Status */}
      <View style={[styles.statusBox, { backgroundColor: isPaid ? '#e6f7ee' : '#fff3e6' }]}>
        <Icon 
          name={isPaid ? 'check-circle' : 'hourglass-empty'} 
          size={18} 
          color={isPaid ? 'green' : 'orange'} 
        />
        <Text style={[styles.statusText, { color: isPaid ? 'green' : 'orange' }]}>
          {item.status}
        </Text>
      </View>

    </View>
  );
};

const AboutScreen = () => {
  return (
    <View style={styles.container}>
      
      <Text style={styles.header}>Payments Details</Text>

      <FlatList
        data={payments}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PaymentCard item={item} />}
        showsVerticalScrollIndicator={false}
      />

    </View>
  );
}
export default AboutScreen


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f6f8',
    padding: 15,
  },

  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#222',
  },

  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,

    // Shadow
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },

  name: {
    marginLeft: 8,
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111',
  },

  text: {
    marginLeft: 8,
    fontSize: 14,
    color: '#555',
  },

  amountBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    padding: 10,
    backgroundColor: '#eaf7ea',
    borderRadius: 8,
  },

  amount: {
    marginLeft: 8,
    fontSize: 16,
    fontWeight: 'bold',
    color: 'green',
  },

  statusBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    padding: 8,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },

  statusText: {
    marginLeft: 6,
    fontWeight: 'bold',
  },
});
