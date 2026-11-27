
import { StatusBar } from 'expo-status-bar';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';

const ROWS = [
  ['7', '8', '9', 'C', 'AC'],
  ['4', '5', '6', '+', '-'],
  ['1', '2', '3', '*', '/'],
  ['0', '.', '='],
];

function keyColor(key) {
  if (key === 'C' || key === 'AC') return '#dc2626';
  if (key === '=') return '#16a34a';
  if (['+', '-', '*', '/'].includes(key)) return '#f59e0b';

  return '#334155';
}

function Calculator() {
  function onPress(key) {
    console.log(`button pressed: ${key}`);
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* AppBar */}
      <View style={styles.header}>
        <Text style={styles.title}>Calculator</Text>
      </View>

      {/* Display */}
      <View style={styles.display}>
        <Text style={styles.expression}>0</Text>
        <Text style={styles.result}>0</Text>
      </View>

      {/* Buttons */}
      <View style={styles.keypad}>
        {ROWS.map((row, index) => (
          <View key={index} style={styles.row}>
            {row.map(key => (
              <Pressable
                key={key}
                onPress={() => onPress(key)}
                style={({ pressed }) => [
                  styles.button,
                  { backgroundColor: keyColor(key) },
                  pressed && styles.pressed,
                ]}
              >
                <Text style={styles.label}>{key}</Text>
              </Pressable>
            ))}
          </View>
        ))}
      </View>

      <StatusBar style="light" />
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <Calculator />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1e293b',
  },

  header: {
    padding: 20,
    alignItems: 'center',
  },

  title: {
    color: '#f8fafc',
    fontSize: 24,
    fontWeight: 'bold',
  },

  display: {
    flex: 2,
    backgroundColor: '#0f172a',
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    padding: 20,
  },

  expression: {
    color: '#e2e8f0',
    fontSize: 40,
  },

  result: {
    color: '#94a3b8',
    fontSize: 32,
  },

  keypad: {
    flex: 5,
    padding: 5,
  },

  row: {
    flex: 1,
    flexDirection: 'row',
  },

  button: {
    flex: 1,
    margin: 5,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  label: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: '600',
  },

  pressed: {
    opacity: 0.6,
  },
});
