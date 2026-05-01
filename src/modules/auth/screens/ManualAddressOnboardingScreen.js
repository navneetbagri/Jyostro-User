import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  FlatList,
  Image,
  ImageBackground,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import MaterialCommunityIcons from '@react-native-vector-icons/material-design-icons';

import CustomTextInput from '../../../components/CustomTextInput';
import { markOnboardingCompletedForUser } from '../authStorage';
import { appendSavedAddress } from '../../../storage/userAddressesStorage';
import { completeOnboarding } from '../../../redux/slices/authSlice';
import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import Assets from '../../../Utils/Assets';
import { hp, wp, fp } from '../../../Utils/responsive';

const CITY_OPTIONS = [
  'Mumbai',
  'Delhi',
  'Bengaluru',
  'Hyderabad',
  'Ahmedabad',
  'Chennai',
  'Kolkata',
  'Pune',
  'Jaipur',
  'Lucknow',
  'Surat',
  'Indore',
  'Other',
];

const ManualAddressOnboardingScreen = ({ route }) => {
  const dispatch = useDispatch();
  const phoneNumber = useSelector(s => s.auth.phoneNumber);
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const topSectionHeight = Math.round(height * 0.38);

  const prefillKey = JSON.stringify(route.params?.prefill ?? null);
  const fromGps = Boolean(route.params?.fromGps);
  const formattedSummary = route.params?.formattedSummary ?? '';

  const [house, setHouse] = useState(() => route.params?.prefill?.house ?? '');
  const [area, setArea] = useState(() => route.params?.prefill?.area ?? '');
  const [postal, setPostal] = useState(() =>
    String(route.params?.prefill?.pin ?? '').trim().slice(0, 20),
  );
  const [city, setCity] = useState(() => route.params?.prefill?.city ?? '');
  const [cityModal, setCityModal] = useState(false);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const p = route.params?.prefill;
    if (!p) {
      return;
    }
    setHouse(String(p.house ?? ''));
    setArea(String(p.area ?? ''));
    setPostal(String(p.pin ?? '').trim().slice(0, 20));
    setCity(String(p.city ?? ''));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- prefillKey tracks prefill identity
  }, [prefillKey]);

  const canSubmit = useMemo(() => {
    return (
      house.trim().length > 0 &&
      area.trim().length > 0 &&
      postal.trim().length > 0 &&
      city.trim().length > 0
    );
  }, [house, area, postal, city]);

  const onConfirm = useCallback(async () => {
    setError('');
    if (!canSubmit || saving) {
      if (!canSubmit) {
        setError('Please fill in house, area, postal code, and city.');
      }
      return;
    }
    setSaving(true);
    try {
      await appendSavedAddress({
        label: 'Home',
        line1: house.trim(),
        line2: area.trim(),
        city: city.trim(),
        pin: postal.trim(),
      });
      await markOnboardingCompletedForUser({ phoneNumber });
      dispatch(completeOnboarding());
    } catch (e) {
      setError(
        e instanceof Error ? e.message : 'Could not save. Please try again.',
      );
      setSaving(false);
    }
  }, [canSubmit, saving, house, area, city, postal, phoneNumber, dispatch]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <KeyboardAvoidingView
        style={styles.root}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ImageBackground
          source={Assets.splashBackground}
          style={[styles.topSection, { minHeight: topSectionHeight }]}
          imageStyle={styles.topBgImage}
          resizeMode="cover"
        >
          <View style={styles.topInner}>
            <Image
              source={Assets.homeCard}
              style={styles.heroImage}
              resizeMode="contain"
            />
          </View>
        </ImageBackground>

        <View
          style={[
            styles.orangePanel,
            { paddingBottom: Math.max(insets.bottom, hp(16)) },
          ]}
        >
          <Text style={styles.panelTitle}>Address fields</Text>
          {fromGps || formattedSummary ? (
            <Text style={styles.prefillHint}>
              We&apos;ve filled these fields from your location. Edit anything
              that looks off before continuing.
            </Text>
          ) : null}

          <View style={styles.form}>
            <CustomTextInput
              label="House / Flat / Landmark"
              value={house}
              onChangeText={setHouse}
              placeholder="e.g. Flat 402, Sunrise Apartments"
              variant="onDarkPanel"
              dense
            />
            <CustomTextInput
              label="Area"
              value={area}
              onChangeText={setArea}
              placeholder="Area or locality"
              variant="onDarkPanel"
              dense
            />
            <CustomTextInput
              label="Postal code"
              value={postal}
              onChangeText={t => setPostal(t.slice(0, 20))}
              placeholder="e.g. 94043 or SW1A 1AA"
              keyboardType="default"
              maxLength={20}
              variant="onDarkPanel"
              dense
            />

            <Text style={styles.fieldLabel}>City</Text>
            <Pressable
              onPress={() => setCityModal(true)}
              style={({ pressed }) => [
                styles.cityRow,
                pressed && styles.cityRowPressed,
              ]}
            >
              <Text
                style={[styles.cityText, !city && styles.cityPlaceholder]}
                numberOfLines={1}
              >
                {city || 'Select city'}
              </Text>
              <MaterialCommunityIcons
                name="chevron-down"
                size={fp(22)}
                color={colors.white}
              />
            </Pressable>
          </View>

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <Pressable
            onPress={onConfirm}
            disabled={!canSubmit || saving}
            style={({ pressed }) => [
              styles.confirmBtn,
              (!canSubmit || saving) && styles.confirmBtnDisabled,
              pressed && canSubmit && !saving && styles.confirmBtnPressed,
            ]}
          >
            <Text style={styles.confirmBtnText}>
              {saving ? 'Saving…' : 'Confirm Address'}
            </Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>

      <Modal
        visible={cityModal}
        animationType="slide"
        transparent
        onRequestClose={() => setCityModal(false)}
      >
        <View style={styles.modalRoot}>
          <Pressable
            style={styles.modalBackdrop}
            onPress={() => setCityModal(false)}
          />
          <View style={styles.modalSheet}>
            <Text style={styles.modalTitle}>Select city</Text>
            <FlatList
              data={CITY_OPTIONS}
              keyExtractor={item => item}
              renderItem={({ item }) => (
                <Pressable
                  style={styles.cityOption}
                  onPress={() => {
                    setCity(item);
                    setCityModal(false);
                  }}
                >
                  <Text style={styles.cityOptionText}>{item}</Text>
                </Pressable>
              )}
            />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  root: {
    flex: 1,
  },
  topSection: {
    width: '100%',
    justifyContent: 'flex-end',
    paddingBottom: hp(12),
  },
  topBgImage: {
    opacity: 0.5,
  },
  topInner: {
    alignItems: 'center',
    paddingHorizontal: wp(20),
  },
  heroImage: {
    width: wp(200),
    height: hp(180),
    maxHeight: hp(200),
  },
  orangePanel: {
    flex: 1,
    backgroundColor: colors.loginPanel,
    borderTopLeftRadius: wp(32),
    borderTopRightRadius: wp(32),
    marginTop: hp(-12),
    paddingHorizontal: wp(20),
    paddingTop: hp(24),
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: hp(-2) },
    shadowOpacity: 0.12,
    shadowRadius: wp(8),
    elevation: 8,
  },
  panelTitle: {
    fontFamily: fonts.bold,
    fontSize: fp(22),
    color: colors.white,
  },
  prefillHint: {
    marginTop: hp(10),
    fontFamily: fonts.regular,
    fontSize: fp(13),
    color: colors.white,
    opacity: 0.92,
    lineHeight: fp(18),
  },
  form: {
    marginTop: hp(16),
  },
  fieldLabel: {
    marginBottom: hp(6),
    color: colors.white,
    fontFamily: fonts.medium,
    fontSize: fp(14),
  },
  cityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.white,
    borderRadius: wp(10),
    paddingHorizontal: wp(12),
    paddingVertical: hp(9),
    marginBottom: hp(12),
    backgroundColor: 'transparent',
  },
  cityRowPressed: {
    backgroundColor: colors.overlayWhite12,
  },
  cityText: {
    flex: 1,
    fontFamily: fonts.regular,
    fontSize: fp(15),
    color: colors.white,
  },
  cityPlaceholder: {
    color: colors.overlayWhite55,
  },
  error: {
    color: colors.errorOnDarkPanel,
    fontFamily: fonts.medium,
    fontSize: fp(13),
    marginBottom: hp(8),
  },
  confirmBtn: {
    marginTop: 'auto',
    backgroundColor: colors.loginOtpYellow,
    borderRadius: wp(10),
    paddingVertical: hp(11),
    alignItems: 'center',
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: hp(2) },
    shadowOpacity: 0.15,
    shadowRadius: wp(4),
    elevation: 4,
  },
  confirmBtnDisabled: {
    opacity: 0.55,
  },
  confirmBtnPressed: {
    opacity: 0.92,
  },
  confirmBtnText: {
    fontFamily: fonts.bold,
    fontSize: fp(15),
    color: colors.textPrimary,
  },
  modalRoot: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalBackdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  modalSheet: {
    backgroundColor: colors.white,
    borderTopLeftRadius: wp(20),
    borderTopRightRadius: wp(20),
    maxHeight: '55%',
    paddingBottom: hp(24),
  },
  modalTitle: {
    fontFamily: fonts.bold,
    fontSize: fp(18),
    color: colors.textPrimary,
    paddingHorizontal: wp(20),
    paddingVertical: hp(16),
  },
  cityOption: {
    paddingVertical: hp(14),
    paddingHorizontal: wp(20),
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  cityOptionText: {
    fontFamily: fonts.regular,
    fontSize: fp(16),
    color: colors.textPrimary,
  },
});

export default ManualAddressOnboardingScreen;
