import React, { memo, useCallback, useRef } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import colors from '../theme/colors';
import fonts from '../theme/fonts';
import { hp, wp, fp } from '../Utils/responsive';

/**
 * Four (or `length`) white boxes with a single hidden numeric input for OTP entry.
 */
const OtpDigitBoxes = ({ value, onChange, length = 4, editable = true }) => {
  const inputRef = useRef(null);

  const raw = (value || '').replace(/\D/g, '').slice(0, length);
  const chars = raw.split('');
  while (chars.length < length) {
    chars.push('');
  }

  const handleChange = useCallback(
    text => {
      const next = text.replace(/\D/g, '').slice(0, length);
      onChange(next);
    },
    [length, onChange],
  );

  const focusInput = useCallback(() => {
    if (editable) {
      inputRef.current?.focus();
    }
  }, [editable]);

  return (
    <Pressable
      onPress={focusInput}
      style={styles.wrap}
      disabled={!editable}
      accessibilityRole="none"
    >
      <View style={styles.row}>
        {chars.slice(0, length).map((ch, i) => (
          <View key={i} style={styles.box}>
            <Text style={styles.digit}>{ch}</Text>
          </View>
        ))}
      </View>
      {editable ? (
        <TextInput
          ref={inputRef}
          value={raw}
          onChangeText={handleChange}
          keyboardType="number-pad"
          maxLength={length}
          style={styles.hiddenInput}
          caretHidden
          importantForAutofill="no"
        />
      ) : null}
    </Pressable>
  );
};

const BOX_W = wp(46);

const styles = StyleSheet.create({
  wrap: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: wp(280),
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  box: {
    width: BOX_W,
    height: hp(46),
    borderRadius: wp(9),
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: hp(1) },
    shadowOpacity: 0.06,
    shadowRadius: wp(2),
    elevation: 2,
  },
  digit: {
    fontFamily: fonts.bold,
    fontSize: fp(20),
    color: colors.textPrimary,
  },
  hiddenInput: {
    position: 'absolute',
    width: 1,
    height: 1,
    opacity: 0,
  },
});

export default memo(OtpDigitBoxes);
