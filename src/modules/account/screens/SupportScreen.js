import React, { useCallback, useState } from 'react';
import {
  Alert,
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
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import MaterialCommunityIcons from '@react-native-vector-icons/material-design-icons';

import CustomButton from '../../../components/CustomButton';
import CustomHeader from '../../../components/CustomHeader';
import { SCREEN_NAMES, SUPPORT_ISSUE_OPTIONS } from '../../../constants';
import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import { hp, wp, fp } from '../../../Utils/responsive';

const INPUT_RADIUS = wp(8);
const H_PADDING = wp(20);
const FIELD_GAP = hp(18);

const LabeledField = ({ label, children }) => (
  <View style={styles.fieldBlock}>
    <Text style={styles.fieldLabel}>{label}</Text>
    {children}
  </View>
);

const SupportScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [reportIssue, setReportIssue] = useState('');
  const [description, setDescription] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [issueModalVisible, setIssueModalVisible] = useState(false);

  const goBack = useCallback(() => {
    navigation.navigate(SCREEN_NAMES.settings);
  }, [navigation]);

  const onPostFeedback = useCallback(() => {
    if (!reportIssue.trim()) {
      Alert.alert('Report issue', 'Please select an issue type from the list.');
      return;
    }
    if (!description.trim()) {
      Alert.alert('Describe your issue', 'Please add a short description.');
      return;
    }
    Alert.alert(
      'Thank you',
      'Your feedback has been received. Our team will get back to you soon.',
      [{ text: 'OK' }]
    );
    setDescription('');
    setEmail('');
    setPhone('');
  }, [reportIssue, description]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <CustomHeader
        title="Support"
        onBackPress={goBack}
        backgroundColor={colors.supportScreenBg}
        accentColor={colors.shopAccent}
      />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? hp(8) : 0}
      >
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingBottom: Math.max(insets.bottom, hp(28)) },
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <LabeledField label="Report Issue">
            <Pressable
              onPress={() => setIssueModalVisible(true)}
              style={({ pressed }) => [
                styles.inputRow,
                pressed && styles.inputPressed,
              ]}
              accessibilityRole="button"
              accessibilityLabel="Report issue, select type"
            >
              <Text
                style={[styles.inputLikeText, !reportIssue && styles.placeholder]}
                numberOfLines={1}
              >
                {reportIssue || 'Select an issue'}
              </Text>
              <MaterialCommunityIcons
                name="chevron-down"
                size={fp(22)}
                color={colors.black}
              />
            </Pressable>
          </LabeledField>

          <LabeledField label="Describe your issue">
            <TextInput
              style={styles.textArea}
              value={description}
              onChangeText={setDescription}
              placeholder="Tell us what happened"
              placeholderTextColor={colors.textSecondary}
              multiline
              textAlignVertical="top"
            />
          </LabeledField>

          <LabeledField label="Email">
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              placeholder="your@email.com"
              placeholderTextColor={colors.textSecondary}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
          </LabeledField>

          <LabeledField label="Phone Number">
            <TextInput
              style={styles.input}
              value={phone}
              onChangeText={t => setPhone(t.replace(/\D/g, '').slice(0, 15))}
              placeholder="Phone number"
              placeholderTextColor={colors.textSecondary}
              keyboardType="phone-pad"
            />
          </LabeledField>

          <CustomButton
            title="Post Feedback"
            onPress={onPostFeedback}
            buttonColor={colors.shopAccent}
            style={styles.cta}
          />
        </ScrollView>
      </KeyboardAvoidingView>

      <Modal
        visible={issueModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setIssueModalVisible(false)}
      >
        <View style={styles.modalRoot}>
          <Pressable
            style={styles.sheetBackdrop}
            onPress={() => setIssueModalVisible(false)}
          />
          <View
            style={[
              styles.sheet,
              { paddingBottom: Math.max(insets.bottom, hp(16)) },
            ]}
          >
            <Text style={styles.sheetTitle}>Report issue</Text>
            {SUPPORT_ISSUE_OPTIONS.map(option => (
              <Pressable
                key={option}
                style={styles.sheetRow}
                onPress={() => {
                  setReportIssue(option);
                  setIssueModalVisible(false);
                }}
              >
                <Text style={styles.sheetRowText}>{option}</Text>
                {reportIssue === option ? (
                  <MaterialCommunityIcons
                    name="check"
                    size={fp(20)}
                    color={colors.shopAccent}
                  />
                ) : null}
              </Pressable>
            ))}
            <Pressable
              style={styles.sheetCancel}
              onPress={() => setIssueModalVisible(false)}
            >
              <Text style={styles.sheetCancelText}>Cancel</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.supportScreenBg,
  },
  flex: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: H_PADDING,
    paddingTop: hp(16),
  },
  fieldBlock: {
    marginBottom: FIELD_GAP,
  },
  fieldLabel: {
    fontFamily: fonts.regular,
    fontSize: fp(14),
    color: colors.black,
    marginBottom: hp(8),
  },
  input: {
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.profileInputBorder,
    borderRadius: INPUT_RADIUS,
    backgroundColor: colors.white,
    paddingHorizontal: wp(14),
    paddingVertical: hp(12),
    minHeight: hp(48),
    fontFamily: fonts.regular,
    fontSize: fp(14),
    color: colors.textPrimary,
  },
  textArea: {
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.profileInputBorder,
    borderRadius: INPUT_RADIUS,
    backgroundColor: colors.white,
    paddingHorizontal: wp(14),
    paddingVertical: hp(12),
    minHeight: hp(120),
    fontFamily: fonts.regular,
    fontSize: fp(14),
    color: colors.textPrimary,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.profileInputBorder,
    borderRadius: INPUT_RADIUS,
    backgroundColor: colors.white,
    paddingHorizontal: wp(14),
    paddingVertical: hp(12),
    minHeight: hp(48),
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
  cta: {
    marginTop: hp(4),
    paddingVertical: hp(14),
    borderRadius: wp(12),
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
    color: colors.shopAccent,
  },
});

export default SupportScreen;
