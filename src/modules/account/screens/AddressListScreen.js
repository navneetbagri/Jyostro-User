import React, { useCallback, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import MaterialCommunityIcons from '@react-native-vector-icons/material-design-icons';
import { useDispatch, useSelector } from 'react-redux';

import CustomHeader from '../../../components/CustomHeader';
import { SCREEN_NAMES } from '../../../constants';
import endpoint from '../../../constants/endpoint';
import { getRequest } from '../../../Services/apiService';
import { normalizeProfileAddresses } from '../addressUtils';
import {
  removeUserAddress,
  setDefaultUserAddress,
  setUserAddresses,
} from '../../../redux/slices/authSlice';
import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import { hp, wp, fp } from '../../../Utils/responsive';

const SHEET_OPTIONS = [
  {
    key: 'delete',
    label: 'Delete address',
    icon: 'trash-can-outline',
  },
  { key: 'edit', label: 'Edit address', icon: 'pencil-outline' },
  {
    key: 'default',
    label: 'Set as default',
    icon: 'map-marker-outline',
  },
];

const AddressListScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const insets = useSafeAreaInsets();
  const addresses = useSelector(state => state.auth.addresses || []);
  const [loading, setLoading] = useState(false);
  const [sheetVisible, setSheetVisible] = useState(false);
  const [menuAddressId, setMenuAddressId] = useState(null);
  const [error, setError] = useState('');

  const fetchAddressesFromProfile = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const profileResponse = await getRequest(endpoint.GET_PROFILE);
      dispatch(setUserAddresses(normalizeProfileAddresses(profileResponse)));
    } catch (apiError) {
      setError(apiError?.message || 'Could not load addresses.');
    } finally {
      setLoading(false);
    }
  }, [dispatch]);

  useFocusEffect(
    useCallback(() => {
      fetchAddressesFromProfile();
    }, [fetchAddressesFromProfile]),
  );

  const goBack = useCallback(() => {
    navigation.navigate(SCREEN_NAMES.settings);
  }, [navigation]);

  const openSheet = useCallback(id => {
    setMenuAddressId(id);
    setSheetVisible(true);
  }, []);

  const closeSheet = useCallback(() => {
    setSheetVisible(false);
    setMenuAddressId(null);
  }, []);

  const onAddNewAddress = useCallback(() => {
    navigation.navigate(SCREEN_NAMES.tabs, {
      screen: SCREEN_NAMES.pooja,
      params: { screen: SCREEN_NAMES.addAddress },
    });
  }, [navigation]);

  const onSheetOption = useCallback(
    key => {
      const id = menuAddressId;
      if (!id) {
        return;
      }
      if (key === 'delete') {
        closeSheet();
        Alert.alert(
          'Delete address',
          'Remove this saved address?',
          [
            { text: 'Cancel', style: 'cancel' },
            {
              text: 'Delete',
              style: 'destructive',
              onPress: () =>
                dispatch(removeUserAddress(id)),
            },
          ],
          { cancelable: true }
        );
        return;
      }
      if (key === 'edit') {
        closeSheet();
        Alert.alert(
          'Edit address',
          'Edit flow will open here when connected to your backend.',
        );
        return;
      }
      if (key === 'default') {
        dispatch(setDefaultUserAddress(id));
        closeSheet();
      }
    },
    [menuAddressId, closeSheet, dispatch]
  );

  const hasAddresses = useMemo(() => addresses.length > 0, [addresses.length]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <CustomHeader
        title="Address"
        onBackPress={goBack}
        backgroundColor={colors.addressListScreenBg}
        accentColor={colors.shopAccent}
      />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: Math.max(insets.bottom, hp(24)) },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Pressable
          onPress={onAddNewAddress}
          style={({ pressed }) => [styles.addLinkWrap, pressed && styles.pressed]}
          accessibilityRole="button"
          accessibilityLabel="Add new address"
        >
          <Text style={styles.addLink}>+ Add new address</Text>
        </Pressable>

        <Text style={styles.sectionLabel}>Your saved address</Text>

        {loading ? (
          <View style={styles.centerBlock}>
            <ActivityIndicator color={colors.primary} />
          </View>
        ) : null}

        {!loading && error ? (
          <Text style={styles.errorText}>{error}</Text>
        ) : null}

        {!loading && !hasAddresses ? (
          <Text style={styles.emptyText}>No saved addresses found.</Text>
        ) : null}

        {!loading &&
          addresses.map(item => (
            <View key={item.id} style={styles.card}>
              <View style={styles.cardInner}>
                <View style={styles.iconBox}>
                  <MaterialCommunityIcons
                    name="home-variant-outline"
                    size={fp(22)}
                    color={colors.white}
                  />
                </View>
                <View style={styles.cardBody}>
                  <Text style={styles.cardTitleLine}>
                    <Text style={styles.cardTitleBold}>{item.title} </Text>
                    <Text style={styles.cardTitleRest}>
                      {item.is_default ? 'Default' : item.tag}
                    </Text>
                  </Text>
                  <Text style={styles.cardDetail}>{item.detail}</Text>
                  <Text style={styles.phoneLine}>
                    <Text style={styles.phoneLabel}>Phone number: </Text>
                    <Text style={styles.phoneDigits}>{item.phone || '-'}</Text>
                  </Text>
                  <Pressable
                    onPress={() => openSheet(item.id)}
                    hitSlop={12}
                    style={({ pressed }) => [
                      styles.dotsBtn,
                      pressed && styles.pressed,
                    ]}
                    accessibilityRole="button"
                    accessibilityLabel="Address options"
                  >
                    <MaterialCommunityIcons
                      name="dots-horizontal"
                      size={fp(22)}
                      color={colors.shopAccent}
                    />
                  </Pressable>
                </View>
              </View>
            </View>
          ))}
      </ScrollView>

      <Modal
        visible={sheetVisible}
        transparent
        animationType="slide"
        onRequestClose={closeSheet}
      >
        <View style={styles.modalRoot}>
          <Pressable style={styles.sheetBackdrop} onPress={closeSheet} />
          <View
            style={[
              styles.sheet,
              { paddingBottom: Math.max(insets.bottom, hp(20)) },
            ]}
          >
            <Text style={styles.sheetTitle}>Select option</Text>
            {SHEET_OPTIONS.map((opt, index) => (
              <View key={opt.key}>
                {index > 0 ? <View style={styles.sheetDivider} /> : null}
                <Pressable
                  onPress={() => onSheetOption(opt.key)}
                  style={({ pressed }) => [
                    styles.sheetRow,
                    pressed && styles.pressed,
                  ]}
                  accessibilityRole="button"
                  accessibilityLabel={opt.label}
                >
                  <MaterialCommunityIcons
                    name={opt.icon}
                    size={fp(22)}
                    color={colors.shopAccent}
                    style={styles.sheetRowIcon}
                  />
                  <Text style={styles.sheetRowLabel}>{opt.label}</Text>
                  <MaterialCommunityIcons
                    name="chevron-right"
                    size={fp(22)}
                    color={colors.black}
                  />
                </Pressable>
              </View>
            ))}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.addressListScreenBg,
  },
  centerBlock: {
    marginVertical: hp(18),
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    fontFamily: fonts.regular,
    color: colors.textSecondary,
    fontSize: fp(13),
    marginBottom: hp(12),
  },
  errorText: {
    fontFamily: fonts.regular,
    color: colors.danger,
    fontSize: fp(13),
    marginBottom: hp(12),
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: wp(20),
    paddingTop: hp(12),
  },
  addLinkWrap: {
    alignSelf: 'flex-start',
    marginBottom: hp(16),
  },
  addLink: {
    fontFamily: fonts.bold,
    fontSize: fp(15),
    color: colors.black,
  },
  sectionLabel: {
    fontFamily: fonts.regular,
    fontSize: fp(13),
    color: colors.textSecondary,
    marginBottom: hp(12),
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: wp(12),
    borderWidth: 1,
    borderColor: colors.addressCardBorder,
    paddingVertical: hp(14),
    paddingHorizontal: wp(14),
    marginBottom: hp(14),
  },
  cardInner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  iconBox: {
    width: wp(44),
    height: wp(44),
    borderRadius: wp(10),
    backgroundColor: colors.addressIconBoxBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: wp(12),
  },
  cardBody: {
    flex: 1,
    minWidth: 0,
  },
  cardTitleLine: {
    marginBottom: hp(6),
  },
  cardTitleBold: {
    fontFamily: fonts.bold,
    fontSize: fp(15),
    color: colors.black,
  },
  cardTitleRest: {
    fontFamily: fonts.regular,
    fontSize: fp(15),
    color: colors.black,
  },
  cardDetail: {
    fontFamily: fonts.regular,
    fontSize: fp(13),
    lineHeight: fp(20),
    color: colors.black,
    marginBottom: hp(8),
  },
  phoneLine: {
    marginBottom: hp(4),
  },
  phoneLabel: {
    fontFamily: fonts.regular,
    fontSize: fp(13),
    color: colors.black,
  },
  phoneDigits: {
    fontFamily: fonts.bold,
    fontSize: fp(13),
    color: colors.black,
  },
  dotsBtn: {
    alignSelf: 'flex-start',
    marginTop: hp(4),
    paddingVertical: hp(2),
    paddingRight: wp(8),
  },
  pressed: {
    opacity: 0.88,
  },
  modalRoot: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  sheetBackdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  sheet: {
    backgroundColor: colors.addressSheetBg,
    borderTopLeftRadius: wp(20),
    borderTopRightRadius: wp(20),
    paddingHorizontal: wp(20),
    paddingTop: hp(18),
  },
  sheetTitle: {
    fontFamily: fonts.bold,
    fontSize: fp(16),
    color: colors.black,
    marginBottom: hp(14),
  },
  sheetDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.dividerMuted,
    marginVertical: hp(8),
  },
  sheetRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: wp(12),
    paddingVertical: hp(14),
    paddingHorizontal: wp(14),
  },
  sheetRowIcon: {
    marginRight: wp(12),
  },
  sheetRowLabel: {
    flex: 1,
    fontFamily: fonts.regular,
    fontSize: fp(15),
    color: colors.black,
  },
});

export default AddressListScreen;
