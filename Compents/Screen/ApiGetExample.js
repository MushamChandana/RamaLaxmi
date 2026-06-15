import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

const ApiGetExample = () => {

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
        console.log( 'error testying');


  // API GET CALL
  const getUsers = async () => {

    const
    //  Apiurl ='https://amicably-surfboard-arbitrary.ngrok-free.dev/user'
      Apiurl= 'http://192.168.1.5:3000/user'

    try {

      const response = await fetch(Apiurl);

      const json = await response.json();

      setUsers(json);

    } catch (error) {

      console.log('API Error:', error);

    } finally {

      setLoading(false);

    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  // LOADING
  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="blue" />
      </View>
    );
  }

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        API GET Example 
      </Text>

      <FlatList
        data={users}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (

          <View style={styles.card}>

            <Text style={styles.name}>
             name : {item.name}
            </Text>

            <Text style={styles.title}>
              Role :{item.title}
            </Text>

          

          </View>
        )}
      />

    </View>
  );
};

export default ApiGetExample;

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    padding: 15,
  },

  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
    fontcolor:'black',
  },

  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 3,
  },

  name: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
        fontcolor:'black',

  },

});




// https://amicably-surfboard-arbitrary.ngrok-free.dev'