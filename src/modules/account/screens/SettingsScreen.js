import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import colors from '../../../theme/colors';

const SettingsScreen = () => (
  <View style={styles.container}>
    <Text style={styles.title}>Settings Screen</Text>
    <Text style={styles.subtitle}>
      Opened from Drawer, so Bottom Tab is hidden.
    </Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  subtitle: {
    marginTop: 8,
    color: colors.textSecondary,
    textAlign: 'center',
    paddingHorizontal: 16,
  },
});

export default SettingsScreen;
