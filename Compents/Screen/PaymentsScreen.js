
import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const data = [
  { id: '1', name: 'Ramesh', amount: '₹5000', status: 'Paid', month: 'April' },
  { id: '2', name: 'Suresh', amount: '₹5000', status: 'Pending', month: 'April' },
  { id: '3', name: 'Mahesh', amount: '₹5000', status: 'Paid', month: 'March' },
];

const PaymentsScreen = () => {
      const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [month, setMonth] = useState('All');

  const filteredData = data.filter(item => {
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filter === 'All' || item.status === filter;
    const matchMonth = month === 'All' || item.month === month;
    return matchSearch && matchStatus && matchMonth;
  });

  const renderCard = ({ item }) => {
    const isPaid = item.status === 'Paid';

    return (
      <View style={styles.card}>
        <View style={styles.row}>
          <Icon name="person" size={20} />
          <Text style={styles.name}>{item.name}</Text>
        </View>

        <View style={styles.row}>
          <Icon name="calendar-today" size={18} />
          <Text style={styles.text}>{item.month}</Text>
        </View>

        <View style={styles.amountBox}>
          <Icon name="currency-rupee" size={18} color="green" />
          <Text style={styles.amount}>{item.amount}</Text>
        </View>

        <View style={[styles.status, { backgroundColor: isPaid ? '#e6f7ee' : '#fff3e6' }]}>
          <Text style={{ color: isPaid ? 'green' : 'orange', fontWeight: 'bold' }}>
            {item.status}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      
      {/* Header */}
      <Text style={styles.header}>Payments</Text>

      {/* Search */}
      <View style={styles.searchBox}>
        <Icon name="search" size={20} color="#666" />
        <TextInput
          placeholder="Search member..."
          value={search}
          onChangeText={setSearch}
          style={styles.input}
        />
      </View>

      {/* Filters */}
      <View style={styles.filterRow}>
        {['All', 'Paid', 'Pending'].map(item => (
          <TouchableOpacity
            key={item}
            style={[styles.filterBtn, filter === item && styles.activeFilter]}
            onPress={() => setFilter(item)}
          >
            <Text style={filter === item ? styles.activeText : styles.filterText}>
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Month Dropdown (Simple Toggle) */}
      <View style={styles.monthRow}>
        {['All', 'April', 'March'].map(m => (
          <TouchableOpacity
            key={m}
            style={[styles.monthBtn, month === m && styles.activeFilter]}
            onPress={() => setMonth(m)}
          >
            <Text style={month === m ? styles.activeText : styles.filterText}>
              {m}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* List */}
      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.id}
        renderItem={renderCard}
        showsVerticalScrollIndicator={false}
      />

      {/* Bottom Buttons */}
      <View style={styles.bottomRow}>
        
        <TouchableOpacity style={styles.exportBtn}>
          <Icon name="file-download" size={20} color="#fff" />
          <Text style={styles.btnText}>Export</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.addBtn}>
          <Icon name="add" size={22} color="#fff" />
          <Text style={styles.btnText}>Add Payment</Text>
        </TouchableOpacity>

      </View>

    </View>
  );
}
export default PaymentsScreen


const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#f4f6f8' },

  header: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },

  searchBox: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
    elevation: 2,
  },

  input: { marginLeft: 8, flex: 1 },

  filterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },

  filterBtn: {
    padding: 8,
    backgroundColor: '#ddd',
    borderRadius: 8,
    flex: 1,
    marginRight: 5,
    alignItems: 'center',
  },

  activeFilter: { backgroundColor: '#007bff' },

  filterText: { color: '#333',fontWeight:600 },

  activeText: { color: '#fff', fontWeight: 'bold' },

  monthRow: {
    flexDirection: 'row',
    marginBottom: 10,
  },

  monthBtn: {
    padding: 8,
    backgroundColor: '#ddd',
    borderRadius: 8,
    marginRight: 5,
  },

  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 3,
  },

  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 5 },

  name: { marginLeft: 8, fontWeight: 'bold', fontSize: 16 },

  text: { marginLeft: 8,fontSize:14,fontWeight:500 },

  amountBox: {
    flexDirection: 'row',
    marginTop: 8,
    backgroundColor: '#eaf7ea',
    padding: 8,
    borderRadius: 8,
  },

  amount: { marginLeft: 8, color: 'green', fontWeight: 'bold' },

  status: {
    marginTop: 8,
    padding: 6,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },

  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },

  exportBtn: {
    flexDirection: 'row',
    backgroundColor: '#28a745',
    padding: 12,
    borderRadius: 10,
    flex: 1,
    marginRight: 5,
    justifyContent: 'center',
  },

  addBtn: {
    flexDirection: 'row',
    backgroundColor: '#007bff',
    padding: 12,
    borderRadius: 10,
    flex: 1,
    marginLeft: 5,
    justifyContent: 'center',
  },

  btnText: { color: '#fff', marginLeft: 5, fontWeight: 'bold' },
});