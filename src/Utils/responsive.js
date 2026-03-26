import { Dimensions } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Design baseline (standard mobile: 375 x 812)
const BASE_WIDTH = 375;
const BASE_HEIGHT = 812;

/**
 * Width-percentage helper.
 * Scales a value relative to screen width.
 * @param {number} px – design pixel value (based on 375px width)
 * @returns {number} scaled value
 */
export const wp = (px) => (px / BASE_WIDTH) * SCREEN_WIDTH;

/**
 * Height-percentage helper.
 * Scales a value relative to screen height.
 * @param {number} px – design pixel value (based on 812px height)
 * @returns {number} scaled value
 */
export const hp = (px) => (px / BASE_HEIGHT) * SCREEN_HEIGHT;

/**
 * Font-size helper (scales with width for consistency).
 * @param {number} size – design font size
 * @returns {number} scaled font size
 */
export const fp = (size) => (size / BASE_WIDTH) * SCREEN_WIDTH;
