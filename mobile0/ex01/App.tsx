import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export const INITIAL_TEXT = 'A simple text';
export const HELLO_TEXT = 'Hello World!';

export default function App() {
  const [showHello, setShowHello] = useState(false);
  const { width, height } = useWindowDimensions();
  const fontSize = Math.max(18, Math.min(Math.min(width, height) * 0.07, 40));

  const handlePress = () => {
    console.log('Button pressed');
    setShowHello((previous) => !previous);
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safe}>
        <ScrollView contentContainerStyle={styles.container}>
          <Text style={[styles.text, { fontSize }]} testID="display-text">
            {showHello ? HELLO_TEXT : INITIAL_TEXT}
          </Text>
          <Pressable
            accessibilityRole="button"
            onPress={handlePress}
            style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
            testID="main-button"
          >
            <Text style={[styles.buttonLabel, { fontSize: fontSize * 0.6 }]}>Click me</Text>
          </Pressable>
        </ScrollView>
        <StatusBar style="auto" />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  text: {
    color: '#1f2937',
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 24,
  },
  button: {
    backgroundColor: '#4f46e5',
    borderRadius: 24,
    paddingHorizontal: 28,
    paddingVertical: 12,
  },
  buttonPressed: {
    opacity: 0.7,
  },
  buttonLabel: {
    color: '#fff',
    fontWeight: '600',
  },
});
