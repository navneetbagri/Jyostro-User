import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import colors from '../theme/colors';
import fonts from '../theme/fonts';

/**
 * Reusable button component for app actions.
 * @param {Object} props
 * @param {string} props.title
 * @param {() => void} props.onPress
 * @param {boolean} [props.disabled]
 * @returns {JSX.Element}
 */
const CustomButton = ({
  title,
  onPress,
  disabled = false,
  buttonColor = colors.primary,
}) => (
  <Pressable
    style={[
      styles.button,
      { backgroundColor: buttonColor },
      disabled && styles.buttonDisabled,
    ]}
    onPress={onPress}
    disabled={disabled}
  >
    <Text style={styles.buttonText}>{title}</Text>
  </Pressable>
);

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.primary,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: colors.white,
    fontSize: 16,
    fontFamily: fonts.semiBold,
  },
});

export default CustomButton;
