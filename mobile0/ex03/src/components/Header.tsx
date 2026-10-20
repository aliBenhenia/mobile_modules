import { StyleSheet, Text, View } from 'react-native';

interface HeaderProps {
  title: string;
  height: number;
  fontSize: number;
}

export default function Header({ title, height, fontSize }: HeaderProps) {
  return (
    <View style={[styles.bar, { height }]} accessibilityRole="header">
      <Text style={[styles.title, { fontSize }]} numberOfLines={1} testID="app-title">
        {title}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    backgroundColor: '#1e293b',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  title: {
    color: '#f8fafc',
    fontWeight: '700',
  },
});
