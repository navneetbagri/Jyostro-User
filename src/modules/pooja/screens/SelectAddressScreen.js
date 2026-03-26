import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import { LOCATION_TYPE } from '../../../constants';
import { hp, wp, fp } from '../../../Utils/responsive';

const labels = {
  [LOCATION_TYPE.premises]: 'User premises',
  [LOCATION_TYPE.anusandhan]: 'Anusandhan location',
  [LOCATION_TYPE.online]: 'Online service',
};

/**
 * Next step after service detail — collect / confirm address (placeholder UI).
 * Receives: serviceId, locationType from ServiceDetailsScreen.
 */
const SelectAddressScreen = ({ route, navigation }) => {
  const { serviceId, locationType } = route.params || {};

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}>
          <Text style={styles.backText}>‹ Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Select address</Text>
      </View>
      <View style={styles.body}>
        <Text style={styles.label}>Service</Text>
        <Text style={styles.value}>{serviceId || '—'}</Text>
        <Text style={[styles.label, styles.mt]}>Location type</Text>
        <Text style={styles.value}>
          {labels[locationType] || locationType || '—'}
        </Text>
        <Text style={styles.hint}>
          Add your address form and map picker here.
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.primaryLight },
  header: {
    paddingHorizontal: wp(16),
    paddingVertical: hp(12),
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  back: { marginBottom: hp(8) },
  backText: {
    fontFamily: fonts.semiBold,
    fontSize: fp(15),
    color: colors.primary,
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: fp(20),
    color: colors.textPrimary,
  },
  body: { padding: wp(16) },
  label: {
    fontFamily: fonts.medium,
    fontSize: fp(12),
    color: colors.textSecondary,
  },
  mt: { marginTop: hp(16) },
  value: {
    marginTop: hp(4),
    fontFamily: fonts.semiBold,
    fontSize: fp(16),
    color: colors.textPrimary,
  },
  hint: {
    marginTop: hp(24),
    fontFamily: fonts.regular,
    fontSize: fp(13),
    color: colors.textSecondary,
    lineHeight: fp(20),
  },
});

export default SelectAddressScreen;
