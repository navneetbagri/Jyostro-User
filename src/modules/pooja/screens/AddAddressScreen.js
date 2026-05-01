import React, { useCallback, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import CustomButton from '../../../components/CustomButton';
import CustomTextInput from '../../../components/CustomTextInput';
import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import { bookingTheme } from '../../../theme/bookingTheme';
import { hp, wp, fp } from '../../../Utils/responsive';
import endpoint from '../../../constants/endpoint';
import { getRequest, postRequest } from '../../../Services/apiService';
import { useDispatch } from 'react-redux';
import { addUserAddress, setUserAddresses } from '../../../redux/slices/authSlice';
import { buildSaveAddressPayload, normalizeProfileAddresses } from '../../account/addressUtils';

const AddAddressScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const insets = useSafeAreaInsets();
  const [label, setLabel] = useState('Home');
  const [line1, setLine1] = useState('');
  const [line2, setLine2] = useState('');
  const [city, setCity] = useState('');
  const [stateValue, setStateValue] = useState('');
  const [country, setCountry] = useState('IN');
  const [pin, setPin] = useState('');
  const [phone, setPhone] = useState('');
  const [isDefault, setIsDefault] = useState(true);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const footerPad = Math.max(insets.bottom, hp(12));

  const onSave = useCallback(async () => {
    setError('');
    if (!line1.trim()) {
      setError('Please enter address line 1.');
      return;
    }
    if (!city.trim()) {
      setError('Please enter city.');
      return;
    }
    if (!stateValue.trim()) {
      setError('Please enter state.');
      return;
    }
    if (!country.trim()) {
      setError('Please enter country.');
      return;
    }
    if (!pin.trim() || pin.replace(/\D/g, '').length < 6) {
      setError('Please enter a valid 6-digit PIN.');
      return;
    }
    if (saving) {
      return;
    }
    setSaving(true);
    try {
      const payload = buildSaveAddressPayload({
        addressLine1: line1,
        addressLine2: line2,
        city,
        state: stateValue,
        country,
        pincode: pin,
        isDefault,
      });
      const saveResponse = await postRequest(endpoint.SAVE_ADDRESS, payload);

      try {
        const profileResponse = await getRequest(endpoint.GET_PROFILE);
        dispatch(setUserAddresses(normalizeProfileAddresses(profileResponse)));
      } catch {
        // Keep UI responsive even if refresh fails; fallback to optimistic append.
        const addedAddress = {
          id: String(saveResponse?.data?.id || `local_${Date.now()}`),
          title: label.trim() || 'Saved',
          tag: isDefault ? 'Default' : 'Saved address',
          detail: [
            payload.address_line1,
            payload.address_line2,
            payload.city,
            payload.state,
            payload.pincode,
          ]
            .filter(Boolean)
            .join(', '),
          phone: phone.trim(),
          is_default: Boolean(payload.is_default),
          ...payload,
        };
        dispatch(addUserAddress(addedAddress));
      }
      navigation.goBack();
    } catch (apiError) {
      setError(apiError?.message || 'Could not save address. Try again.');
    } finally {
      setSaving(false);
    }
  }, [
    city,
    country,
    dispatch,
    isDefault,
    label,
    line1,
    line2,
    navigation,
    phone,
    pin,
    saving,
    stateValue,
  ]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} hitSlop={12}>
          <Text style={styles.backIcon}>‹</Text>
        </Pressable>
        <Text style={styles.headerTitle}>Add New Address</Text>
        <View style={styles.headerSpacer} />
      </View>

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={hp(8)}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.scroll,
            { paddingBottom: hp(100) + footerPad },
          ]}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.sectionLabel}>Address label</Text>
          <TextInput
            style={styles.input}
            value={label}
            onChangeText={setLabel}
            placeholder="Home, Work, Other"
            placeholderTextColor={bookingTheme.muted}
          />

          <CustomTextInput
            label="Address line 1"
            value={line1}
            onChangeText={setLine1}
            placeholder="House / flat, street"
          />
          <CustomTextInput
            label="Address line 2 (optional)"
            value={line2}
            onChangeText={setLine2}
            placeholder="Area, landmark"
          />
          <CustomTextInput
            label="City"
            value={city}
            onChangeText={setCity}
            placeholder="City"
          />
          <CustomTextInput
            label="State"
            value={stateValue}
            onChangeText={setStateValue}
            placeholder="State (e.g. MH)"
            autoCapitalize="words"
            maxLength={32}
          />
          <CustomTextInput
            label="Country"
            value={country}
            onChangeText={setCountry}
            placeholder="Country (e.g. IN)"
            autoCapitalize="characters"
            maxLength={3}
          />
          <CustomTextInput
            label="PIN code"
            value={pin}
            onChangeText={setPin}
            placeholder="6-digit PIN"
            keyboardType="number-pad"
            maxLength={6}
          />
          <CustomTextInput
            label="Phone (optional)"
            value={phone}
            onChangeText={setPhone}
            placeholder="Contact number"
            keyboardType="phone-pad"
          />
          <Pressable
            onPress={() => setIsDefault(prev => !prev)}
            style={({ pressed }) => [
              styles.defaultToggleRow,
              pressed && styles.pressed,
            ]}
          >
            <View style={[styles.checkbox, isDefault && styles.checkboxOn]}>
              {isDefault ? <Text style={styles.checkboxTick}>✓</Text> : null}
            </View>
            <Text style={styles.defaultToggleText}>Set as default address</Text>
          </Pressable>

          {error ? <Text style={styles.error}>{error}</Text> : null}
        </ScrollView>

        <View style={[styles.footer, { paddingBottom: footerPad }]}>
          <CustomButton
            title={saving ? 'Saving…' : 'Save address'}
            onPress={onSave}
            buttonColor={colors.primary}
            disabled={saving}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: bookingTheme.screenBg,
  },
  flex: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: wp(16),
    paddingVertical: hp(10),
  },
  backIcon: {
    fontSize: fp(32),
    color: bookingTheme.primaryOrange,
    fontFamily: fonts.bold,
    width: wp(36),
    lineHeight: fp(36),
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontFamily: fonts.bold,
    fontSize: fp(18),
    color: bookingTheme.navy,
  },
  headerSpacer: { width: wp(36) },
  scroll: {
    paddingHorizontal: wp(16),
    paddingTop: hp(8),
  },
  sectionLabel: {
    fontFamily: fonts.bold,
    fontSize: fp(14),
    color: bookingTheme.navy,
    marginBottom: hp(8),
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: wp(10),
    paddingHorizontal: wp(12),
    paddingVertical: hp(12),
    backgroundColor: colors.surface,
    color: colors.textPrimary,
    fontFamily: fonts.regular,
    fontSize: fp(14),
    marginBottom: hp(16),
  },
  error: {
    marginTop: hp(8),
    fontFamily: fonts.medium,
    fontSize: fp(13),
    color: colors.danger,
  },
  defaultToggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: hp(8),
  },
  checkbox: {
    width: wp(22),
    height: wp(22),
    borderRadius: wp(5),
    borderWidth: 1.5,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: wp(10),
    backgroundColor: colors.white,
  },
  checkboxOn: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  checkboxTick: {
    color: colors.white,
    fontFamily: fonts.bold,
    fontSize: fp(13),
  },
  defaultToggleText: {
    fontFamily: fonts.medium,
    color: colors.textPrimary,
    fontSize: fp(14),
  },
  pressed: {
    opacity: 0.88,
  },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: wp(16),
    paddingTop: hp(10),
    backgroundColor: bookingTheme.screenBg,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: bookingTheme.borderLight,
  },
});

export default AddAddressScreen;
