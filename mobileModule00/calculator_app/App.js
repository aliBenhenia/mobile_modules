
import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Parser } from 'expr-eval';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';

const ROWS = [
  ['7', '8', '9', 'C', 'AC'],
  ['4', '5', '6', '+', '-'],
  ['1', '2', '3', 'x', '/'],
  ['0', '.', '00', '='],
];

const parser = new Parser();

function Calculator() {
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState('0');

  function handlePress(key) {
    console.log(key);

    if (key === 'AC') {
      setExpression('');
      setResult('0');
      return;
    }

    if (key === 'C') {
      const value = expression.slice(0, -1);
      setExpression(value);
      updateResult(value);
      return;
    }

    if (key === '=') {
      setResult(calculate(expression) || 'Error');
      return;
    }

    const value = expression + key;
    setExpression(value);
    updateResult(value);
  }

  function updateResult(value) {
    setResult(calculate(value));
  }

  function calculate(value) {
    try {
      if (!value) return '';

      const answer = parser.evaluate(value.replace(/x/g, '*'));

      return Number.isFinite(answer)
        ? String(Number(answer.toPrecision(12)))
        : '';
    } catch {
      return '';
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Calculator</Text>
      </View>

      <View style={styles.display}>
        <Text style={styles.expression} numberOfLines={1} adjustsFontSizeToFit>
          {expression}
        </Text>
        <Text style={styles.result} numberOfLines={1} adjustsFontSizeToFit>
          {result}
        </Text>
      </View>

      <View style={styles.keypad}>
        {ROWS.map((row, index) => (
          <View key={index} style={styles.row}>
            {row.map(key => (
              <Pressable
                key={key}
                onPress={() => handlePress(key)}
                style={[
                  styles.button,
                  {
                    backgroundColor:
                      key === 'AC' || key === 'C' ? '#dc2626' :
                      key === '=' ? '#16a34a' :
                      ['+', '-', 'x', '/'].includes(key) ? '#f59e0b' :
                      '#334155',
                    flex: key === '=' ? 2 : 1,
                  },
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
    height: 55,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  display: {
    flex: 2,
    backgroundColor: '#0f172a',
    justifyContent: 'flex-end',
    padding: 16,
  },
  expression: {
    color: 'white',
    fontSize: 35,
    textAlign: 'right',
  },
  result: {
    color: '#94a3b8',
    fontSize: 28,
    textAlign: 'right',
  },
  keypad: {
    flex: 3,
    padding: 4,
  },
  row: {
    flex: 1,
    flexDirection: 'row',
  },
  button: {
    margin: 4,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
});
