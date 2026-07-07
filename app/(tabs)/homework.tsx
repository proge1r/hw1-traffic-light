import { View, Text, StyleSheet } from 'react-native';

export default function Homework() {
  return (
    <View style={styles.container}>
      <View style={styles.trafficLightBody}>
        <View style={[styles.light, styles.redLight]}>
          <Text style={styles.lightText}>STOP</Text>
        </View>
        <View style={[styles.light, styles.yellowLight]}>
          <Text style={styles.lightText}>READY</Text>
        </View>
        <View style={[styles.light, styles.greenLight]}>
          <Text style={styles.lightText}>GO</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  trafficLightBody: {
    backgroundColor: '#2b2b2b',
    padding: 20,
    borderRadius: 25,
    gap: 15,
    alignItems: 'center',
  },
  light: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  redLight: {
    backgroundColor: '#ff0d00',
  },
  yellowLight: {
    backgroundColor: '#ffcc00',
  },
  greenLight: {
    backgroundColor: '#34c759',
  },
  lightText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});