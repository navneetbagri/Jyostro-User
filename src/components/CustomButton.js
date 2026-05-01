import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import colors from '../theme/colors';
import fonts from '../theme/fonts';
import { hp, wp, fp } from '../Utils/responsive';

/**
 * Reusable button for app actions.
 *
 * @param {Object} props
 * @param {string} props.title
 * @param {() => void} props.onPress
 * @param {boolean} [props.disabled]
 * @param {string} [props.buttonColor] — fill (solid) or border + label (outline)
 * @param {boolean} [props.compact] — slightly smaller padding / type
 * @param {'solid' | 'outline'} [props.variant] — default solid (filled)
 */
const CustomButton = ({
  style = {},
  title,
  onPress,
  disabled = false,
  buttonColor = colors.primary,
  compact = false,
  variant = 'solid',
}) => {
  const isOutline = variant === 'outline';

  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        isOutline ? styles.buttonOutline : styles.buttonSolid,
        isOutline ? { borderColor: buttonColor } : { backgroundColor: buttonColor },
        compact && (isOutline ? styles.buttonOutlineCompact : styles.buttonSolidCompact),
        disabled && styles.buttonDisabled,
        pressed && !disabled && styles.buttonPressed,
        style,
      ]}
      onPress={onPress}
      disabled={disabled}
    >
      <Text
        style={[
          styles.buttonTextBase,
          isOutline
            ? [styles.buttonTextOutline, { color: buttonColor }]
            : styles.buttonTextSolid,
          compact && styles.buttonTextCompact,
        ]}
      >
        {title}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonSolid: {
    paddingVertical: hp(12),
    borderRadius: wp(10),
  },
  buttonSolidCompact: {
    paddingVertical: hp(9),
    borderRadius: wp(9),
  },
  buttonOutline: {
    backgroundColor: colors.white,
    borderWidth: 1.5,
    paddingVertical: hp(14),
    borderRadius: wp(14),
  },
  buttonOutlineCompact: {
    paddingVertical: hp(10),
    borderRadius: wp(11),
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonPressed: {
    opacity: 0.88,
  },
  buttonTextBase: {
    fontSize: fp(16),
  },
  buttonTextSolid: {
    color: colors.white,
    fontFamily: fonts.semiBold,
  },
  buttonTextOutline: {
    fontFamily: fonts.bold,
  },
  buttonTextCompact: {
    fontSize: fp(15),
  },
});

export default CustomButton;
