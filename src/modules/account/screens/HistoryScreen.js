import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import colors from '../../../theme/colors';

const HistoryScreen = () => (
  <SafeAreaView style={styles.container} edges={['top']}>
    <View style={styles.inner}>
      <Text style={styles.title}>History</Text>
      <Text style={styles.subtitle}>
        Previous orders and bookings will appear here.
      </Text>
    </View>
  </SafeAreaView>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF7F0',
  },
  inner: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 22,
    fontFamily: 'System',
    fontWeight: '600',
    color: colors.textPrimary,
  },
  subtitle: {
    marginTop: 8,
    color: colors.textSecondary,
    textAlign: 'center',
    fontSize: 13,
  },
});

export default HistoryScreen;

