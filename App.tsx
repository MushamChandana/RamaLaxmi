

import { StatusBar, StyleSheet, useColorScheme, View, Text } from 'react-native';
import Appscreen from './Compents/Screen/Appscreen'
import Dashboard from './Compents/Screen/Dashboad';
const App = () => {

  return (
    <View style={styles.container}>
      <Appscreen/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App; 
