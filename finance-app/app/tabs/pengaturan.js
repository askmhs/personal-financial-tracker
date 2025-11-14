import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const PengaturanScreen = () => {
  return (
    <View style={styles.container}>
      <Text>Pengaturan Screen</Text>
    </View>
  );
};

export default PengaturanScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  }
});
