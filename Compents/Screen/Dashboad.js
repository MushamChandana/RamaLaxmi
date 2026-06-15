import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const Dashboard = ({navigation}) => {
    const Card = ({ title, count, icon, color }) => (
        <TouchableOpacity style={[styles.card, { borderLeftColor: color }]}>
            <View style={styles.cardContent}>
                <View>
                    <Text style={styles.cardTitle}>{title}</Text>
                    <Text style={styles.cardCount}>{count}</Text>
                </View>
                <Icon name={icon} size={40} color={color} />
            </View>
        </TouchableOpacity>
    );

    const handleAddMember = () => {
         navigation.navigate('AddMember')

    }
   const handleViewPayment = () => {
         navigation.navigate('About')

    }

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.header}>Dashboard</Text>

            <View style={styles.row}>
                <Card title="Members" count="120" icon="group" color="#4CAF50" />
            </View>
            <View style={styles.row}>


                <Card title="Formats" count="35" icon="description" color="#2196F3" />
            </View>


            <View style={styles.row}>
                <Card title="Payments" count="₹75,000" icon="payment" color="#FF9800" />
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Quick Actions</Text>

                <TouchableOpacity style={styles.actionBtn}
                onPress={handleAddMember}
                >
                    <Text style={styles.actionText}>Add Member</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionBtn}>
                    <Text style={styles.actionText}>Create Format</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionBtn}
                                onPress={handleViewPayment}
                >
                    <Text style={styles.actionText}>View Payments</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};

export default Dashboard;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F7FA',
        padding: 15,
    },
    header: {
        fontSize: 26,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#333',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    card: {
        backgroundColor: '#fff',
        flex: 1,
        margin: 5,
        padding: 15,
        borderRadius: 12,
        borderLeftWidth: 5,
        elevation: 4,
    },
    cardContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    cardTitle: {
        fontSize: 16,
        color: '#777',
    },
    cardCount: {
        fontSize: 22,
        fontWeight: 'bold',
        marginTop: 5,
        color: '#333',
    },
    section: {
        marginTop: 25,
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 12,
        elevation: 3,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    actionBtn: {
        backgroundColor: '#4CAF50',
        padding: 12,
        borderRadius: 8,
        marginVertical: 5,
    },
    actionText: {
        color: '#fff',
        textAlign: 'center',
        fontWeight: '600',
    },
});