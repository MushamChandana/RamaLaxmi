import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const members = [
    {
        id: '1',
        name: 'Ramesh Kumar',
        mobile: '9876543210',
        address: 'Vijayawada',
        chitAmount: '₹1,00,000',
        month: '12/20',
    },
    {
        id: '2',
        name: 'Suresh',
        mobile: '9123456780',
        address: 'Guntur',
        chitAmount: '₹50,000',
        month: '5/20',
    },
];

const MemberCard = ({ item }) => {
    return (
        <View style={styles.card}>

            {/* Name */}
            <View style={styles.row}>
                <Icon name="person" size={20} color="#333" />
                <Text style={styles.name}>{item.name}</Text>
            </View>

            {/* Mobile */}
            <View style={styles.row}>
                <Icon name="phone" size={18} color="#555" />
                <Text style={styles.text}>{item.mobile}</Text>
            </View>

            {/* Address */}
            <View style={styles.row}>
                <Icon name="location-on" size={18} color="#555" />
                <Text style={styles.text}>{item.address}</Text>
            </View>

            {/* Chit Details */}
            <View style={styles.chitBox}>
                <Icon name="account-balance-wallet" size={18} color="green" />
                <Text style={styles.chitText}>
                    {item.chitAmount} | Month: {item.month}
                </Text>
            </View>

        </View>
    );
};

const FormatsScreen = () => {
    return (
        <View style={styles.container}>

            <Text style={styles.header}>Chitti Members</Text>

            <FlatList
                data={members}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => <MemberCard item={item} />}
                showsVerticalScrollIndicator={false}
            />

            {/* Add Button */}
            <TouchableOpacity style={styles.addButton}>
                <Icon name="add" size={22} color="#fff" />
                <Text style={styles.addText}>Add Member</Text>
            </TouchableOpacity>

        </View>
    );
}
export default FormatsScreen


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

        // Shadow (iOS)
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 3 },

        // Shadow (Android)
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

    chitBox: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 10,
        padding: 10,
        backgroundColor: '#eaf7ea',
        borderRadius: 8,
    },

    chitText: {
        marginLeft: 8,
        fontSize: 15,
        fontWeight: 'bold',
        color: 'green',
    },

    addButton: {
        flexDirection: 'row',
        backgroundColor: '#007bff',
        padding: 14,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10,
    },

    addText: {
        color: '#fff',
        marginLeft: 6,
        fontWeight: 'bold',
        fontSize: 16,
    },
});