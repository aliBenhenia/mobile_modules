import { Pressable, StyleSheet, Text, View } from 'react-native';
import { GRID_COLUMNS, type KeyDef, type KeyKind } from '../constants/keys';

interface CalcButtonProps {
  keyDef: KeyDef;
  fontSize: number;
  gap: number;
  onPress: (label: string) => void;
}

const BACKGROUNDS: Record<KeyKind, string> = {
  digit: '#334155',
  operator: '#f59e0b',
  clear: '#dc2626',
  equals: '#16a34a',
};

export default function CalcButton({ keyDef, fontSize, gap, onPress }: CalcButtonProps) {
  const { label, kind, span = 1 } = keyDef;

  return (
    <View style={[styles.cell, { width: `${(span / GRID_COLUMNS) * 100}%`, padding: gap }]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        testID={`key-${label}`}
        onPress={() => onPress(label)}
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: BACKGROUNDS[kind] },
          pressed && styles.pressed,
        ]}
      >
        <Text style={[styles.label, { fontSize }]} numberOfLines={1}>
          {label}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  cell: {
    height: '100%',
  },
  button: {
    flex: 1,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 0,
    minHeight: 0,
  },
  pressed: {
    opacity: 0.6,
  },
  label: {
    color: '#ffffff',
    fontWeight: '600',
  },
});
