import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>

      <View style={styles.azul}>
        <Text></Text>
      </View>

      <View style={styles.branco}>
        <Text></Text>
      </View>

      <View style={styles.vermelho}>
        <Text></Text>
      </View>

      <Text></Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },

  azul: {
    width: 150,
    height: 1000,
    backgroundColor: 'blue',
  },
  branco: {
    width: 150,
    height: 1000,
    backgroundColor: 'white',
  },
  vermelho: {
    width: 150,
    height: 1000,
    backgroundColor: 'red',
  },    
});
