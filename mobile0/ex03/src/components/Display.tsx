import { useRef } from 'react';
import { ScrollView, type ScrollViewInstance, StyleSheet, Text, View } from 'react-native';

interface DisplayLineProps {
  value: string;
  fontSize: number;
  color: string;
  testID: string;
}

const FULL_SIZE_CHARS = 12;
const MIN_SCALE = 0.5;

function fitFontSize(base: number, length: number): number {
  if (length <= FULL_SIZE_CHARS) return base;
  return base * Math.max(FULL_SIZE_CHARS / length, MIN_SCALE);
}

function DisplayLine({ value, fontSize, color, testID }: DisplayLineProps) {
  const scrollRef = useRef<ScrollViewInstance>(null);
  const size = fitFontSize(fontSize, value.length);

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
        style={[styles.text, { fontSize: size, lineHeight: size * 1.2, color }]}
        numberOfLines={1}
        testID={testID}
        accessibilityLabel={`${testID}: ${value}`}
      >
        {value}
      </Text>
    </ScrollView>
  );
}

interface DisplayProps {
  expression: string;
  result: string;
  fontSize: number;
  flex: number;
}

export default function Display({ expression, result, fontSize, flex }: DisplayProps) {
  return (
    <View style={[styles.container, { flex }]}>
      <DisplayLine value={expression} fontSize={fontSize} color="#e2e8f0" testID="expression" />
      <DisplayLine value={result} fontSize={fontSize * 0.8} color="#94a3b8" testID="result" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#0f172a',
    justifyContent: 'flex-end',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  line: {
    flexGrow: 0,
  },
  lineContent: {
    flexGrow: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  text: {
    textAlign: 'right',
    fontVariant: ['tabular-nums'],
  },
});
