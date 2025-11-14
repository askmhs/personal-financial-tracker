import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const LaporanScreen = () => {
  return (
    <View style={styles.container}>
      <Text>Laporan Screen</Text>
    </View>
  );
};

export default LaporanScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  }
});
