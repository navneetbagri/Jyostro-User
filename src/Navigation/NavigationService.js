import { createNavigationContainerRef, CommonActions, StackActions } from '@react-navigation/native';
import { SCREEN_NAMES } from '../constants';

export const navigationRef = createNavigationContainerRef();

/**
 * Navigate to a screen.
 * @param {string} name - Route name
 * @param {object} [params] - Route params
 */
export const navigate = (name, params) => {
  if (navigationRef.isReady()) {
    navigationRef.navigate(name, params);
  }
};

/**
 * Go back to the previous screen.
 */
export const goBack = () => {
  if (navigationRef.isReady() && navigationRef.canGoBack()) {
    navigationRef.goBack();
  }
};

/**
 * Replace the current screen with a new one.
 * @param {string} name - Route name
 * @param {object} [params] - Route params
 */
export const replace = (name, params) => {
  if (navigationRef.isReady()) {
    navigationRef.dispatch(StackActions.replace(name, params));
  }
};

/**
 * Reset the navigation state back to the Home tab.
 */
export const resetToHome = () => {
  if (navigationRef.isReady()) {
    navigationRef.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: SCREEN_NAMES.tabs }],
      }),
    );
  }
};
