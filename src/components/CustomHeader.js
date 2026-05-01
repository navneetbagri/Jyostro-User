import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import MaterialCommunityIcons from '@react-native-vector-icons/material-design-icons';

import colors from '../theme/colors';
import fonts from '../theme/fonts';
import { hp, wp, fp } from '../Utils/responsive';

/** Matches tab root headers (Home, Pooja); override per screen if needed. */
const DEFAULT_ACCENT = colors.primary;

/**
 * App header: optional back or menu on the left, centered title, optional profile on the right.
 *
 * @param {Object} props
 * @param {string} props.title
 * @param {() => void} [props.onBackPress] — shows orange back button when set
 * @param {() => void} [props.onMenuPress] — shows orange menu button when set (ignored if `onBackPress` is set)
 * @param {() => void} [props.onProfilePress] — shows profile avatar ring when set
 * @param {React.ReactNode} [props.rightSlot] — overrides profile when set
 * @param {React.ReactNode} [props.leftSlot] — overrides back/menu when set
 * @param {string} [props.backgroundColor]
 * @param {string} [props.accentColor] — left button background
 */
const CustomHeader = ({
  title,
  onBackPress,
  onMenuPress,
  onProfilePress,
  rightSlot,
  leftSlot,
  backgroundColor = colors.white,
  accentColor = DEFAULT_ACCENT,
}) => {
  const showBack = Boolean(onBackPress);
  const showMenu = Boolean(onMenuPress) && !showBack;

  const left = leftSlot ? (
    leftSlot
  ) : showBack ? (
    <Pressable
      onPress={onBackPress}
      style={({ pressed }) => [
        styles.iconBtn,
        { backgroundColor: accentColor },
        pressed && styles.iconBtnPressed,
      ]}
      accessibilityRole="button"
      accessibilityLabel="Go back"
    >
      <MaterialCommunityIcons
        name="chevron-left"
        size={fp(26)}
        color={colors.white}
      />
    </Pressable>
  ) : showMenu ? (
    <Pressable
      onPress={onMenuPress}
      style={({ pressed }) => [
        styles.iconBtn,
        { backgroundColor: accentColor },
        pressed && styles.iconBtnPressed,
      ]}
      accessibilityRole="button"
      accessibilityLabel="Open menu"
    >
      <MaterialCommunityIcons name="menu" size={fp(22)} color={colors.white} />
    </Pressable>
  ) : (
    <View style={styles.sideSpacer} />
  );

  const right = rightSlot ? (
    rightSlot
  ) : onProfilePress ? (
    <Pressable
      onPress={onProfilePress}
      style={styles.avatarBtn}
      accessibilityRole="button"
      accessibilityLabel="Profile"
    >
      <View style={[styles.avatarRing, { borderColor: accentColor }]}>
        <MaterialCommunityIcons
          name="account"
          size={fp(22)}
          color={accentColor}
        />
      </View>
    </Pressable>
  ) : (
    <View style={styles.sideSpacer} />
  );

  return (
    <View style={[styles.row, { backgroundColor }]}>
      {left}
      <Text style={styles.title} numberOfLines={1}>
        {title}
      </Text>
      {right}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: wp(18),
    paddingTop: hp(4),
    paddingBottom: hp(10),
  },
  iconBtn: {
    width: wp(38),
    height: wp(38),
    borderRadius: wp(12),
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBtnPressed: {
    opacity: 0.88,
  },
  sideSpacer: {
    width: wp(40),
    height: wp(40),
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontFamily: fonts.bold,
    fontSize: fp(17),
    color: colors.black,
    marginHorizontal: wp(8),
  },
  avatarBtn: {
    padding: wp(2),
  },
  avatarRing: {
    width: wp(40),
    height: wp(40),
    borderRadius: wp(20),
    borderWidth: 2,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
});

export default CustomHeader;
