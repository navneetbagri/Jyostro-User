import React, { useCallback, useState } from 'react';
import {
  LayoutAnimation,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  UIManager,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from '@react-native-vector-icons/material-design-icons';

import CustomHeader from '../../../components/CustomHeader';
import { SCREEN_NAMES } from '../../../constants';
import colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import { hp, wp, fp } from '../../../Utils/responsive';

if (
  Platform.OS === 'android' &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const ANSWER_DEFAULT =
  'By using this application, you agree to follow the terms and conditions mentioned below.';

const FAQ_ITEMS = [
  { id: '1', question: 'How can I book a pooja service?', answer: ANSWER_DEFAULT },
  { id: '2', question: 'How can I book a pooja service?', answer: ANSWER_DEFAULT },
  { id: '3', question: 'How can I book a pooja service?', answer: ANSWER_DEFAULT },
  { id: '4', question: 'How can I book a pooja service?', answer: ANSWER_DEFAULT },
  { id: '5', question: 'How can I book a pooja service?', answer: ANSWER_DEFAULT },
];

const FaqScreen = ({ navigation }) => {
  const [openId, setOpenId] = useState('1');

  /** Drawer `goBack()` often returns to tabs (Home), not Settings — go to Settings explicitly. */
  const goBack = useCallback(() => {
    navigation.navigate(SCREEN_NAMES.settings);
  }, [navigation]);

  const toggleItem = useCallback(id => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setOpenId(prev => (prev === id ? null : id));
  }, []);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <CustomHeader
        title="FAQ"
        onBackPress={goBack}
        backgroundColor={colors.faqScreenBg}
        accentColor={colors.faqHeaderAccent}
      />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {FAQ_ITEMS.map(item => {
          const expanded = openId === item.id;
          return (
            <View key={item.id} style={styles.accordion}>
              <Pressable
                onPress={() => toggleItem(item.id)}
                style={({ pressed }) => [
                  styles.accordionHeader,
                  pressed && styles.pressed,
                ]}
                accessibilityRole="button"
                accessibilityState={{ expanded }}
              >
                <Text style={styles.question}>{item.question}</Text>
                <MaterialCommunityIcons
                  name={expanded ? 'chevron-down' : 'chevron-right'}
                  size={fp(22)}
                  color={colors.black}
                  style={styles.chevron}
                />
              </Pressable>
              {expanded ? (
                <View style={styles.answerWrap}>
                  <Text style={styles.answer}>{item.answer}</Text>
                </View>
              ) : null}
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.faqScreenBg,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: wp(16),
    paddingTop: hp(12),
    paddingBottom: hp(28),
  },
  accordion: {
    borderWidth: 1,
    borderColor: colors.faqAccordionBorder,
    borderRadius: wp(10),
    backgroundColor: colors.faqAccordionSurface,
    marginBottom: hp(10),
    overflow: 'hidden',
  },
  accordionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: hp(14),
    paddingHorizontal: wp(14),
    minHeight: hp(52),
  },
  question: {
    flex: 1,
    fontFamily: fonts.semiBold,
    fontSize: fp(15),
    color: colors.black,
    lineHeight: fp(21),
    paddingRight: wp(10),
  },
  chevron: {
    marginLeft: wp(4),
  },
  answerWrap: {
    backgroundColor: colors.white,
    paddingHorizontal: wp(14),
    paddingVertical: hp(14),
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.faqAccordionBorder,
  },
  answer: {
    fontFamily: fonts.regular,
    fontSize: fp(13),
    lineHeight: fp(20),
    color: colors.black,
  },
  pressed: {
    opacity: 0.92,
  },
});

export default FaqScreen;
