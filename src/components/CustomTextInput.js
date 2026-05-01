import React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import colors from '../theme/colors';
import fonts from '../theme/fonts';

/**
 * Reusable text input with optional label.
 * @param {Object} props
 * @param {string} [props.label]
 * @param {string} props.value
 * @param {(text: string) => void} props.onChangeText
 * @param {string} [props.placeholder]
 * @returns {JSX.Element}
 */
const CustomTextInput = ({
  label,
  value,
  onChangeText,
  placeholder = 'Enter value',
  keyboardType = 'default',
  secureTextEntry = false,
  maxLength,
  variant = 'default',
  editable = true,
  dense = false,
  ...restProps
}) => {
  const onDark = variant === 'onDarkPanel';
  return (
    <View style={[styles.container, dense && styles.containerDense]}>
      {label ? (
        <Text
          style={[
            styles.label,
            onDark && styles.labelOnDark,
            dense && styles.labelDense,
          ]}
        >
          {label}
        </Text>
      ) : null}
      <TextInput
        style={[
          styles.input,
          onDark && styles.inputOnDark,
          dense && styles.inputDense,
        ]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={onDark ? colors.overlayWhite55 : colors.textSecondary}
        keyboardType={keyboardType}
        secureTextEntry={secureTextEntry}
        maxLength={maxLength}
        editable={editable}
        {...restProps}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  containerDense: {
    marginBottom: 12,
  },
  label: {
    marginBottom: 6,
    color: colors.textPrimary,
    fontFamily: fonts.medium,
    fontSize: 14,
  },
  labelDense: {
    marginBottom: 4,
    fontSize: 13,
  },
  labelOnDark: {
    color: colors.white,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: colors.surface,
    color: colors.textPrimary,
    fontFamily: fonts.regular,
  },
  inputDense: {
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 14,
  },
  inputOnDark: {
    borderColor: colors.white,
    backgroundColor: 'transparent',
    color: colors.white,
  },
});

export default CustomTextInput;
