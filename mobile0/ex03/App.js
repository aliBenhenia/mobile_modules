import { useRef, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { INITIAL_STATE, pressKey } from './calculator';

export const ROWS = [
  ['7', '8', '9', 'C', 'AC'],
  ['4', '5', '6', '+', '-'],
  ['1', '2', '3', 'x', '/'],
  ['0', '.', '00', '='],
];

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

function keyColor(key) {
  if (key === 'C' || key === 'AC') return '#dc2626';
  if (key === '=') return '#16a34a';
  if (['+', '-', 'x', '/'].includes(key)) return '#f59e0b';
  return '#334155';
}

// One line of the display: shrinks long text and scrolls to the end.
function Line({ value, size, color, testID }) {
  const scrollRef = useRef(null);
  const fontSize = value.length > 12 ? size * Math.max(12 / value.length, 0.5) : size;

  return (
    <ScrollView
      ref={scrollRef}
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.line}
      contentContainerStyle={styles.lineContent}
      onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: false })}
    >
      <Text
        style={[styles.text, { fontSize, lineHeight: fontSize * 1.2, color }]}
        numberOfLines={1}
        testID={testID}
        accessibilityLabel={`${testID}: ${value}`}
      >
        {value}
      </Text>
    </ScrollView>
  );
}

function Calculator() {
  const [state, setState] = useState(INITIAL_STATE);

  // Sizes based on the screen size
  const window = useWindowDimensions();
  const width = Math.max(window.width, 1);
  const height = Math.max(window.height, 1);
  const landscape = width > height;
  const headerHeight = clamp(height * 0.08, 36, 64);
  const displayFlex = landscape ? 1 : 2;
  const keypadFlex = landscape ? 2.2 : 3.2;
  const bodyHeight = Math.max(height - headerHeight, 1);
  const keypadHeight = (bodyHeight * keypadFlex) / (displayFlex + keypadFlex);
  const keySize = Math.min(keypadHeight / 4, width / 5);
  const displayFont = clamp((bodyHeight - keypadHeight) * 0.22, 16, 56);
  const keyFont = clamp(keySize * 0.38, 12, 40);
  const gap = clamp(keySize * 0.06, 2, 8);

  const onPress = (key) => {
    console.log(`button pressed :${key}`);
    setState((previous) => pressKey(previous, key));
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom', 'left', 'right']}>
      <View style={[styles.header, { height: headerHeight }]} accessibilityRole="header">
        <Text style={[styles.title, { fontSize: clamp(headerHeight * 0.42, 16, 28) }]} numberOfLines={1} testID="app-title">
          Calculator
        </Text>
      </View>

      <View style={[styles.display, { flex: displayFlex }]}>
        <Line value={state.expression} size={displayFont} color="#e2e8f0" testID="expression" />
        <Line value={state.result} size={displayFont * 0.8} color="#94a3b8" testID="result" />
      </View>

      <View style={[styles.keypad, { flex: keypadFlex, padding: gap }]} testID="keypad">
        {ROWS.map((row, i) => (
          <View key={i} style={styles.row}>
            {row.map((key) => (
              <View key={key} style={{ height: '100%', width: key === '=' ? '40%' : '20%', padding: gap }}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={key}
                  testID={`key-${key}`}
                  onPress={() => onPress(key)}
                  style={({ pressed }) => [styles.button, { backgroundColor: keyColor(key) }, pressed && styles.pressed]}
                >
                  <Text style={[styles.label, { fontSize: keyFont }]} numberOfLines={1}>
                    {key}
                  </Text>
                </Pressable>
              </View>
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
  safe: { flex: 1, backgroundColor: '#1e293b' },
  header: { backgroundColor: '#1e293b', justifyContent: 'center', alignItems: 'center', paddingHorizontal: 16 },
  title: { color: '#f8fafc', fontWeight: '700' },
  display: { backgroundColor: '#0f172a', justifyContent: 'flex-end', paddingHorizontal: 16, paddingVertical: 8 },
  line: { flexGrow: 0 },
  lineContent: { flexGrow: 1, justifyContent: 'flex-end', alignItems: 'center' },
  text: { textAlign: 'right', fontVariant: ['tabular-nums'] },
  keypad: { backgroundColor: '#1e293b' },
  row: { flex: 1, flexDirection: 'row' },
  button: { flex: 1, borderRadius: 12, justifyContent: 'center', alignItems: 'center', minWidth: 0, minHeight: 0 },
  pressed: { opacity: 0.6 },
  label: { color: '#ffffff', fontWeight: '600' },
});
