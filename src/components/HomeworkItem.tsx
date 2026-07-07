import { View, Text, StyleSheet, Pressable } from 'react-native';

interface HomeworkItemProps {
  title?: string | null;
}

export function HomeworkItem({ title }: HomeworkItemProps) {
  return (
    <Pressable style={styles.item}>
      <Text style={styles.text}>{title ?? 'Untitled Task'}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  item: {
    padding: 20,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    marginVertical: 5,
  },
  text: {
    fontSize: 16,
  },
});