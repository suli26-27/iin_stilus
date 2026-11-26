import { StatusBar } from 'expo-status-bar';
import { 
  StyleSheet, 
  Text, 
  TextInput, 
  View 
} from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      
      <View style={styles.header}>
        <Text style={styles.headerText}>Fejrész</Text>
      </View>
      <View style={styles.body}>
        <Text style={styles.bodyText}>
          Törzs
        </Text>

        <View>
          <Text>Név</Text>
          <TextInput 
            style={styles.input}
          />
        </View>
     
      </View>

      <StatusBar style="auto" />

    </View>
    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    backgroundColor: 'lightgreen',
    width: '100%',
    padding: '10px',
    alignItems: 'center',
  },
  headerText: {
    fontSize: 24,
    color: 'brown',

  },
  body: {
    flex: 1,
    backgroundColor: 'yellow',
    width: '100%',
  },
  bodyText: {
    fontSize: 24,
  },
  input: {
    backgroundColor: 'white',
    width: '90%',
  },
});
