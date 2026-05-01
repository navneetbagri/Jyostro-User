import React, { useCallback } from 'react';
import {
  Alert,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from '@react-native-vector-icons/material-design-icons';

import CustomHeader from '../../../components/CustomHeader';
import { POLICY_DOCUMENT_LINKS, SCREEN_NAMES } from '../../../constants';
import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import { hp, wp, fp } from '../../../Utils/responsive';

const POLICY_ROWS = [
  {
    id: 'terms',
    title: 'Terms & Conditions',
    icon: 'file-document-outline',
    urlKey: 'terms',
  },
  {
    id: 'privacy',
    title: 'Privacy Policy',
    icon: 'shield-outline',
    urlKey: 'privacy',
  },
  {
    id: 'refund',
    title: 'Cancellation & refund Policy',
    icon: 'autorenew',
    urlKey: 'refund',
  },
];

const PoliciesDocumentsScreen = ({ navigation }) => {
  const goBack = useCallback(() => {
    navigation.navigate(SCREEN_NAMES.settings);
  }, [navigation]);

  const openLink = useCallback(async urlKey => {
    const url = POLICY_DOCUMENT_LINKS[urlKey];
    if (!url) {
      Alert.alert('Link unavailable', 'Please try again later.');
      return;
    }
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert('Link unavailable', 'Cannot open this URL on your device.');
      }
    } catch {
      Alert.alert('Link unavailable', 'Could not open the page.');
    }
  }, []);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <CustomHeader
        title="Policies & Documents"
        onBackPress={goBack}
        backgroundColor={colors.settingsScreenBg}
        accentColor={colors.shopAccent}
      />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {POLICY_ROWS.map(row => (
          <Pressable
            key={row.id}
            onPress={() => openLink(row.urlKey)}
            style={({ pressed }) => [
              styles.card,
              pressed && styles.cardPressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel={row.title}
          >
            <MaterialCommunityIcons
              name={row.icon}
              size={fp(24)}
              color={colors.shopAccent}
              style={styles.rowIcon}
            />
            <Text style={styles.rowTitle}>{row.title}</Text>
            <MaterialCommunityIcons
              name="chevron-right"
              size={fp(22)}
              color={colors.black}
              style={styles.chevron}
            />
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.settingsScreenBg,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: wp(16),
    paddingTop: hp(12),
    paddingBottom: hp(28),
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: wp(12),
    paddingVertical: hp(16),
    paddingHorizontal: wp(14),
    marginBottom: hp(12),
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: hp(2) },
        shadowOpacity: 0.08,
        shadowRadius: wp(5),
      },
      android: { elevation: 3 },
    }),
  },
  cardPressed: {
    opacity: 0.92,
  },
  rowIcon: {
    marginRight: wp(14),
  },
  rowTitle: {
    flex: 1,
    fontFamily: fonts.semiBold,
    fontSize: fp(15),
    color: colors.black,
    lineHeight: fp(21),
    paddingRight: wp(8),
  },
  chevron: {
    marginLeft: wp(4),
  },
});

export default PoliciesDocumentsScreen;
