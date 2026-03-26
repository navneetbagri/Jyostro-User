/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';

jest.mock('../src/Navigation/RootNavigator', () => {
  const MockReact = require('react');
  return function MockedNavigator() {
    return MockReact.createElement('View', null);
  };
});

jest.mock('../src/redux/store', () => ({
  __esModule: true,
  default: {
    getState: () => ({ app: { username: '' } }),
    dispatch: () => {},
    subscribe: () => () => {},
  },
}));

test('renders correctly', async () => {
  await ReactTestRenderer.act(() => {
    ReactTestRenderer.create(<App />);
  });
});
