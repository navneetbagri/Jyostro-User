import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Saves JSON-serializable data into async storage.
 * @param {string} key
 * @param {unknown} value
 * @returns {Promise<void>}
 */
export const setItem = async (key, value) => {
  try {
    const serializedValue = JSON.stringify(value);
    await AsyncStorage.setItem(key, serializedValue);
  } catch (error) {
    throw new Error(`Failed to save "${key}" in storage.`);
  }
};

/**
 * Reads data from async storage and parses JSON.
 * @param {string} key
 * @returns {Promise<unknown | null>}
 */
export const getItem = async key => {
  try {
    const rawValue = await AsyncStorage.getItem(key);
    if (rawValue == null) {
      return null;
    }
    return JSON.parse(rawValue);
  } catch (error) {
    throw new Error(`Failed to read "${key}" from storage.`);
  }
};

/**
 * Removes data from async storage.
 * @param {string} key
 * @returns {Promise<void>}
 */
export const removeItem = async key => {
  try {
    await AsyncStorage.removeItem(key);
  } catch (error) {
    throw new Error(`Failed to remove "${key}" from storage.`);
  }
};
