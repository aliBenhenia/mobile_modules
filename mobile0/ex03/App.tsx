import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Display from './src/components/Display';
import Header from './src/components/Header';
import Keypad from './src/components/Keypad';
import { useCalcLayout } from './src/hooks/useCalcLayout';
import { INITIAL_STATE, pressKey } from './src/logic/calculator';

function Calculator() {
  const layout = useCalcLayout();
  const [state, setState] = useState(INITIAL_STATE);

  const handleKeyPress = (label: string) => {
    console.log(`button pressed :${label}`);
    setState((previous) => pressKey(previous, label));
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom', 'left', 'right']}>
      <Header title="Calculator" height={layout.headerHeight} fontSize={layout.headerFontSize} />
      <Display
        expression={state.expression}
        result={state.result}
        fontSize={layout.displayFontSize}
        flex={layout.displayFlex}
      />
      <Keypad
        flex={layout.keypadFlex}
        fontSize={layout.keyFontSize}
        gap={layout.keyGap}
        onKeyPress={handleKeyPress}
      />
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
  safe: {
    flex: 1,
    backgroundColor: '#1e293b',
  },
});
