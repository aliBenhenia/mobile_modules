
import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function App() {
  const [showHello, setShowHello] = useState(false);

  function handlePress() {
    console.log('Button pressed');
    setShowHello(!showHello);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        {showHello ? 'Hello World!' : 'A simple text'}
      </Text>

      <Pressable onPress={handlePress} style={styles.button}>
        <Text style={styles.buttonText}>Click me</Text>
      </Pressable>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 24,
    marginBottom: 24,
  },
  button: {
    backgroundColor: '#4f46e5',
    padding: 15,
    borderRadius: 12,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
  },
});
