import React from 'react';
import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import MaterialCommunityIcons from '@react-native-vector-icons/material-design-icons';
import colors from '../theme/colors';
import fonts from '../theme/fonts';
import { wp, hp, fp } from '../Utils/responsive';

const SearchBar = ({
  value,
  onChangeText,
  placeholder = 'Search for pooja services',
  onSubmit,
  style,
}) => (
  <View style={[styles.mainContainer, style]}>
    <View style={[styles.container]}>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textSecondary}
        style={styles.input}
        returnKeyType="search"
        onSubmitEditing={onSubmit}
      />
      <TouchableOpacity
        style={styles.iconBtn}
        activeOpacity={0.7}
        onPress={onSubmit}
      >
        <MaterialCommunityIcons
          name="magnify"
          size={fp(22)}
          color={colors.textSecondary}
        />
      </TouchableOpacity>
    </View>
  </View>
);

const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: colors.primary,
    padding: wp(15),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: wp(15),
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: wp(8),
    paddingLeft: wp(16),
    paddingRight: wp(6),
    borderWidth: 0,
    borderColor: colors.primary,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: hp(1) },
    shadowOpacity: 0.06,
    shadowRadius: wp(4),
    elevation: 2,
  },
  input: {
    flex: 1,
    paddingVertical: hp(8),
    fontFamily: fonts.regular,
    fontSize: fp(14),
    color: colors.textPrimary,
  },
  iconBtn: {
    width: wp(36),
    height: wp(36),
    borderRadius: wp(10),
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default SearchBar;
