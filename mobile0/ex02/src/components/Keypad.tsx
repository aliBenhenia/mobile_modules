import { StyleSheet, View } from 'react-native';
import { KEY_ROWS } from '../constants/keys';
import CalcButton from './CalcButton';

interface KeypadProps {
  flex: number;
  fontSize: number;
  gap: number;
  onKeyPress: (label: string) => void;
}

export default function Keypad({ flex, fontSize, gap, onKeyPress }: KeypadProps) {
  return (
    <View style={[styles.pad, { flex, padding: gap }]} testID="keypad">
      {KEY_ROWS.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((keyDef) => (
            <CalcButton
              key={keyDef.label}
              keyDef={keyDef}
              fontSize={fontSize}
              gap={gap}
              onPress={onKeyPress}
            />
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  pad: {
    backgroundColor: '#1e293b',
  },
  row: {
    flex: 1,
    flexDirection: 'row',
  },
});
