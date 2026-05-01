import React, { useCallback, useMemo, useState } from 'react';
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { DrawerActions } from '@react-navigation/native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import MaterialCommunityIcons from '@react-native-vector-icons/material-design-icons';
import { useSelector } from 'react-redux';

import CustomHeader from '../../../components/CustomHeader';
import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import { hp, wp, fp } from '../../../Utils/responsive';

const LANGUAGES = ['English', 'Hindi', 'Marathi', 'Telugu', 'Kannada'];

const IMAGE_OPTIONS = {
  mediaType: 'photo',
  quality: 0.85,
  maxWidth: 1600,
  maxHeight: 1600,
};

const pad2 = n => String(n).padStart(2, '0');

const formatDob = date => {
  if (!date) {
    return '';
  }
  return `${pad2(date.getDate())}/${pad2(date.getMonth() + 1)}/${date.getFullYear()}`;
};

const ProfileScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const savedPhone = useSelector(s => s.auth.phoneNumber);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [language, setLanguage] = useState('');
  const [altPhone, setAltPhone] = useState('');
  const [contactPhone, setContactPhone] = useState(
    () => (savedPhone ? String(savedPhone) : ''),
  );
  const [dob, setDob] = useState(null);
  const [avatarUri, setAvatarUri] = useState(null);

  const [photoModalVisible, setPhotoModalVisible] = useState(false);
  const [languageModalVisible, setLanguageModalVisible] = useState(false);
  const [dobPickerVisible, setDobPickerVisible] = useState(false);
  const [iosDobModal, setIosDobModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const openMenu = useCallback(() => {
    navigation.dispatch(DrawerActions.openDrawer());
  }, [navigation]);

  const applyImageResponse = useCallback(response => {
    if (response.didCancel) {
      return;
    }
    if (response.errorCode || response.errorMessage) {
      Alert.alert(
        'Photo',
        response.errorMessage || 'Could not access camera or photos.',
      );
      return;
    }
    const uri = response.assets?.[0]?.uri;
    if (uri) {
      setAvatarUri(uri);
    }
  }, []);

  const onPickCamera = useCallback(() => {
    setPhotoModalVisible(false);
    launchCamera(IMAGE_OPTIONS, applyImageResponse);
  }, [applyImageResponse]);

  const onPickGallery = useCallback(() => {
    setPhotoModalVisible(false);
    launchImageLibrary(IMAGE_OPTIONS, applyImageResponse);
  }, [applyImageResponse]);

  const onDobChange = useCallback((event, selectedDate) => {
    if (Platform.OS === 'android') {
      setDobPickerVisible(false);
    }
    if (event?.type === 'dismissed') {
      return;
    }
    if (selectedDate) {
      setDob(selectedDate);
    }
  }, []);

  const openDobPicker = useCallback(() => {
    if (Platform.OS === 'ios') {
      setIosDobModal(true);
    } else {
      setDobPickerVisible(true);
    }
  }, []);

  const onSubmit = useCallback(() => {
    if (!fullName.trim()) {
      Alert.alert('Profile', 'Please enter your full name.');
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      Alert.alert('Profile', 'Your details have been saved locally.');
    }, 400);
  }, [fullName]);

  const bottomPad = useMemo(
    () => Math.max(insets.bottom, hp(16)) + hp(100),
    [insets.bottom],
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <CustomHeader
        title="Profile Completion"
        onMenuPress={openMenu}
        backgroundColor={colors.profileScreenCream}
      />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? hp(8) : 0}
      >
        <ScrollView
          contentContainerStyle={[
            styles.scrollInner,
            { paddingBottom: bottomPad },
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.avatarWrap}>
            <View style={styles.avatarRing}>
              {avatarUri ? (
                <Image
                  source={{ uri: avatarUri }}
                  style={styles.avatarImage}
                />
              ) : (
                <MaterialCommunityIcons
                  name="account"
                  size={fp(56)}
                  color={colors.textSecondary}
                />
              )}
            </View>
            <Pressable
              onPress={() => setPhotoModalVisible(true)}
              style={({ pressed }) => [
                styles.cameraFab,
                pressed && styles.cameraFabPressed,
              ]}
              accessibilityRole="button"
              accessibilityLabel="Change profile photo"
            >
              <MaterialCommunityIcons
                name="camera"
                size={fp(20)}
                color={colors.white}
              />
            </Pressable>
          </View>

          <LabeledField label="Full Name">
            <TextInput
              style={styles.input}
              value={fullName}
              onChangeText={setFullName}
              placeholder="Full Name"
              placeholderTextColor={colors.textSecondary}
            />
          </LabeledField>

          <LabeledField label="Email ID (optional)">
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              placeholder="Email ID (optional)"
              placeholderTextColor={colors.textSecondary}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </LabeledField>

          <LabeledField label="Language">
            <Pressable
              onPress={() => setLanguageModalVisible(true)}
              style={({ pressed }) => [
                styles.inputRow,
                pressed && styles.inputPressed,
              ]}
            >
              <Text
                style={[styles.inputLikeText, !language && styles.placeholder]}
                numberOfLines={1}
              >
                {language || 'Preferred language'}
              </Text>
              <MaterialCommunityIcons
                name="chevron-down"
                size={fp(22)}
                color={colors.black}
              />
            </Pressable>
          </LabeledField>

          <LabeledField label="Alternate Contact number">
            <TextInput
              style={styles.input}
              value={altPhone}
              onChangeText={t => setAltPhone(t.replace(/\D/g, '').slice(0, 15))}
              placeholder="Alternate contact number"
              placeholderTextColor={colors.textSecondary}
              keyboardType="phone-pad"
            />
          </LabeledField>

          <LabeledField label="Contact number">
            <TextInput
              style={styles.input}
              value={contactPhone}
              onChangeText={t =>
                setContactPhone(t.replace(/\D/g, '').slice(0, 15))
              }
              placeholder="Contact number"
              placeholderTextColor={colors.textSecondary}
              keyboardType="phone-pad"
            />
          </LabeledField>

          <LabeledField label="Date of Birth">
            <Pressable
              onPress={openDobPicker}
              style={({ pressed }) => [
                styles.inputRow,
                pressed && styles.inputPressed,
              ]}
            >
              <Text
                style={[styles.inputLikeText, !dob && styles.placeholder]}
              >
                {dob ? formatDob(dob) : 'DD/MM/YYYY'}
              </Text>
              <MaterialCommunityIcons
                name="calendar-month-outline"
                size={fp(22)}
                color={colors.primary}
              />
            </Pressable>
          </LabeledField>

          {Platform.OS === 'android' && dobPickerVisible ? (
            <DateTimePicker
              value={dob || new Date(1995, 0, 1)}
              mode="date"
              display="default"
              onChange={onDobChange}
              maximumDate={new Date()}
            />
          ) : null}

          {Platform.OS === 'ios' && iosDobModal ? (
            <Modal transparent animationType="slide" visible>
              <View style={styles.modalRoot}>
                <Pressable
                  style={styles.dobModalBackdrop}
                  onPress={() => setIosDobModal(false)}
                />
                <View style={styles.dobModalSheet}>
                  <View style={styles.dobModalBar}>
                    <Pressable onPress={() => setIosDobModal(false)}>
                      <Text style={styles.dobModalBtn}>Cancel</Text>
                    </Pressable>
                    <Pressable onPress={() => setIosDobModal(false)}>
                      <Text style={[styles.dobModalBtn, styles.dobModalDone]}>
                        Done
                      </Text>
                    </Pressable>
                  </View>
                  <DateTimePicker
                    value={dob || new Date(1995, 0, 1)}
                    mode="date"
                    display="spinner"
                    onChange={(_, d) => d && setDob(d)}
                    maximumDate={new Date()}
                    themeVariant="light"
                  />
                </View>
              </View>
            </Modal>
          ) : null}

          <Pressable
            onPress={onSubmit}
            disabled={submitting}
            style={({ pressed }) => [
              styles.submitBtn,
              (pressed || submitting) && styles.submitBtnPressed,
            ]}
          >
            <Text style={styles.submitBtnText}>
              {submitting ? 'Please wait…' : 'Submit'}
            </Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>

      <Modal
        visible={photoModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setPhotoModalVisible(false)}
      >
        <View style={styles.modalRoot}>
          <Pressable
            style={styles.sheetBackdrop}
            onPress={() => setPhotoModalVisible(false)}
          />
          <View
            style={[
              styles.sheet,
              { paddingBottom: Math.max(insets.bottom, hp(16)) },
            ]}
          >
            <Text style={styles.sheetTitle}>Profile photo</Text>
            <Pressable style={styles.sheetRow} onPress={onPickCamera}>
              <MaterialCommunityIcons
                name="camera-outline"
                size={fp(22)}
                color={colors.textPrimary}
                style={styles.sheetRowIcon}
              />
              <Text style={styles.sheetRowText}>Camera</Text>
            </Pressable>
            <Pressable style={styles.sheetRow} onPress={onPickGallery}>
              <MaterialCommunityIcons
                name="image-outline"
                size={fp(22)}
                color={colors.textPrimary}
                style={styles.sheetRowIcon}
              />
              <Text style={styles.sheetRowText}>Gallery</Text>
            </Pressable>
            <Pressable
              style={styles.sheetCancel}
              onPress={() => setPhotoModalVisible(false)}
            >
              <Text style={styles.sheetCancelText}>Cancel</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      <Modal
        visible={languageModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setLanguageModalVisible(false)}
      >
        <View style={styles.modalRoot}>
          <Pressable
            style={styles.sheetBackdrop}
            onPress={() => setLanguageModalVisible(false)}
          />
          <View
            style={[
              styles.sheet,
              { paddingBottom: Math.max(insets.bottom, hp(16)) },
            ]}
          >
            <Text style={styles.sheetTitle}>Preferred language</Text>
            {LANGUAGES.map(lang => (
              <Pressable
                key={lang}
                style={styles.sheetRow}
                onPress={() => {
                  setLanguage(lang);
                  setLanguageModalVisible(false);
                }}
              >
                <Text style={styles.sheetRowText}>{lang}</Text>
                {language === lang ? (
                  <MaterialCommunityIcons
                    name="check"
                    size={fp(20)}
                    color={colors.primary}
                  />
                ) : null}
              </Pressable>
            ))}
            <Pressable
              style={styles.sheetCancel}
              onPress={() => setLanguageModalVisible(false)}
            >
              <Text style={styles.sheetCancelText}>Cancel</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const LabeledField = ({ label, children }) => (
  <View style={styles.fieldBlock}>
    <Text style={styles.fieldLabel}>{label}</Text>
    {children}
  </View>
);

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.profileScreenCream,
  },
  flex: {
    flex: 1,
  },
  scrollInner: {
    paddingHorizontal: wp(18),
    paddingTop: hp(8),
  },
  avatarWrap: {
    alignSelf: 'center',
    marginBottom: hp(20),
    width: wp(128),
    height: wp(128),
  },
  avatarRing: {
    width: wp(128),
    height: wp(128),
    borderRadius: wp(64),
    borderWidth: 2,
    borderColor: colors.primary,
    backgroundColor: colors.profileInputBg,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  cameraFab: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: wp(40),
    height: wp(40),
    borderRadius: wp(20),
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.profileScreenCream,
  },
  cameraFabPressed: {
    opacity: 0.88,
  },
  fieldBlock: {
    marginBottom: hp(14),
  },
  fieldLabel: {
    fontFamily: fonts.bold,
    fontSize: fp(14),
    color: colors.black,
    marginBottom: hp(6),
  },
  input: {
    borderWidth: 1,
    borderColor: colors.profileInputBorder,
    borderRadius: wp(10),
    backgroundColor: colors.profileInputBg,
    paddingHorizontal: wp(12),
    paddingVertical: hp(9),
    fontFamily: fonts.regular,
    fontSize: fp(14),
    color: colors.textPrimary,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.profileInputBorder,
    borderRadius: wp(10),
    backgroundColor: colors.profileInputBg,
    paddingHorizontal: wp(12),
    paddingVertical: hp(9),
  },
  inputPressed: {
    opacity: 0.92,
  },
  inputLikeText: {
    flex: 1,
    fontFamily: fonts.regular,
    fontSize: fp(14),
    color: colors.textPrimary,
  },
  placeholder: {
    color: colors.textSecondary,
  },
  submitBtn: {
    marginTop: hp(8),
    backgroundColor: colors.primary,
    borderRadius: wp(12),
    paddingVertical: hp(11),
    alignItems: 'center',
  },
  submitBtnPressed: {
    opacity: 0.9,
  },
  submitBtnText: {
    fontFamily: fonts.bold,
    fontSize: fp(15),
    color: colors.white,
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
    backgroundColor: colors.white,
    borderTopLeftRadius: wp(18),
    borderTopRightRadius: wp(18),
    paddingHorizontal: wp(18),
    paddingTop: hp(12),
  },
  sheetTitle: {
    fontFamily: fonts.bold,
    fontSize: fp(16),
    color: colors.textPrimary,
    marginBottom: hp(8),
  },
  sheetRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: hp(14),
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  sheetRowIcon: {
    marginRight: wp(12),
  },
  sheetRowText: {
    flex: 1,
    fontFamily: fonts.regular,
    fontSize: fp(16),
    color: colors.textPrimary,
  },
  sheetCancel: {
    marginTop: hp(8),
    paddingVertical: hp(14),
    alignItems: 'center',
  },
  sheetCancelText: {
    fontFamily: fonts.semiBold,
    fontSize: fp(16),
    color: colors.primary,
  },
  dobModalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  dobModalSheet: {
    backgroundColor: colors.white,
    borderTopLeftRadius: wp(16),
    borderTopRightRadius: wp(16),
  },
  dobModalBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: wp(16),
    paddingVertical: hp(12),
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  dobModalBtn: {
    fontFamily: fonts.regular,
    fontSize: fp(16),
    color: colors.textSecondary,
  },
  dobModalDone: {
    color: colors.primary,
    fontFamily: fonts.semiBold,
  },
});

export default ProfileScreen;
