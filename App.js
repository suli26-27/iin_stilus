{/* 
  Erős István, 
  2026-11-26,
  II-N
  */}

import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { 
  Button,
  Image,
  ScrollView,
  StyleSheet, 
  Text, 
  TextInput, 
  View
} from 'react-native';

export default function App() {

  const [content, setContent] = React.useState('alma')
  const [password, setPassword] = React.useState('')

  function csinal() {
    console.log('Működik...')
    setContent('körte')
  }
  return (
    <ScrollView style={styles.container}>
      
      <View style={styles.header}>
        <Text style={styles.headerText}>Fejrész</Text>
      </View>
      <View style={styles.body}>
        <Text style={styles.bodyText}>
          {content}  {password}
        </Text>

        <View>
          <Text style={styles.bodyText}>Név</Text>
          <TextInput 
            style={styles.input}
            onChangeText={text => setContent(text)}
          />
        </View>
        <View>
          <Text style={styles.bodyText}>Jelszó</Text>
          <TextInput 
            style={styles.input}
            secureTextEntry={true}
            onChangeText={text => setPassword(text)}
          />
        </View>



        <Button 
          title="Mehet"
          onPress={csinal}
        />

        <Text style={styles.bodyText}>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nesciunt doloribus ullam, quasi perferendis corporis ad accusantium fugit enim ratione quos eum et harum numquam quae inventore, maiores blanditiis! Mollitia, possimus.
        </Text>

        <Image 
          source={require('./assets/icon.png')}
          style={{width: 100, height: 100,}}
        />


        <Text style={styles.bodyText}>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nesciunt doloribus ullam, quasi perferendis corporis ad accusantium fugit enim ratione quos eum et harum numquam quae inventore, maiores blanditiis! Mollitia, possimus.
        </Text>

        <Image 
          source={{
            width: 300,
            height: 200,
            uri: "https://picsum.photos/200/300",
          }}
        />
        <Text style={styles.bodyText}>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nesciunt doloribus ullam, quasi perferendis corporis ad accusantium fugit enim ratione quos eum et harum numquam quae inventore, maiores blanditiis! Mollitia, possimus.
        </Text>

        <Text style={styles.bodyText}>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nesciunt doloribus ullam, quasi perferendis corporis ad accusantium fugit enim ratione quos eum et harum numquam quae inventore, maiores blanditiis! Mollitia, possimus.
        </Text>

        <Text style={styles.bodyText}>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nesciunt doloribus ullam, quasi perferendis corporis ad accusantium fugit enim ratione quos eum et harum numquam quae inventore, maiores blanditiis! Mollitia, possimus.
        </Text>

        <Text style={styles.bodyText}>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nesciunt doloribus ullam, quasi perferendis corporis ad accusantium fugit enim ratione quos eum et harum numquam quae inventore, maiores blanditiis! Mollitia, possimus.
        </Text>

        <Text style={styles.bodyText}>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nesciunt doloribus ullam, quasi perferendis corporis ad accusantium fugit enim ratione quos eum et harum numquam quae inventore, maiores blanditiis! Mollitia, possimus.
        </Text>

        <Text style={styles.bodyText}>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nesciunt doloribus ullam, quasi perferendis corporis ad accusantium fugit enim ratione quos eum et harum numquam quae inventore, maiores blanditiis! Mollitia, possimus.
        </Text>

        <Text style={styles.bodyText}>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nesciunt doloribus ullam, quasi perferendis corporis ad accusantium fugit enim ratione quos eum et harum numquam quae inventore, maiores blanditiis! Mollitia, possimus.
        </Text>

        <Text style={styles.bodyText}>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nesciunt doloribus ullam, quasi perferendis corporis ad accusantium fugit enim ratione quos eum et harum numquam quae inventore, maiores blanditiis! Mollitia, possimus.
        </Text>



      </View>

      <StatusBar style="auto" />

    </ScrollView>
    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0',
    // alignItems: 'center',
    // justifyContent: 'center',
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
    alignItems: 'center',
  },
  bodyText: {
    fontSize: 24,
  },
  input: {
    backgroundColor: 'white',
    width: '90%',
    // margin: 'auto',
    height: 30,
    fontSize: 28,
    marginBottom: 5,
  },
});
