import axios from 'axios';
import { API_BASE_URL, API_TIMEOUT_MS } from '../constants';

let authToken = '';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT_MS,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const setApiAuthToken = token => {
  authToken = token ? String(token) : '';
};

export const clearApiAuthToken = () => {
  authToken = '';
};

apiClient.interceptors.request.use(config => {
  const nextConfig = { ...config };
  const headers = { ...(nextConfig.headers || {}) };
  if (authToken) {
    headers.Authorization = `Bearer ${authToken}`;
  } else if (headers.Authorization) {
    delete headers.Authorization;
  }
  nextConfig.headers = headers;
  return nextConfig;
});

const handleApiError = error => {
  if (axios.isAxiosError(error)) {
    if (error.code === 'ECONNABORTED') {
      throw new Error('API request timed out.');
    }

    const statusCode = error.response?.status;
    const responseMessage = error.response?.data?.message;
    const errorMessage =
      responseMessage ||
      (statusCode
        ? `API request failed with status ${statusCode}.`
        : 'Network request failed.');

    throw new Error(errorMessage);
  }

  if (error instanceof Error) {
    throw error;
  }

  if (String(error).includes('timeout')) {
    throw new Error('API request timed out.');
  }

  throw new Error('Unexpected API error occurred.');
};

/**
 * Performs an API request with common axios error handling.
 * @param {'GET'|'POST'|'PUT'|'DELETE'} method
 * @param {string} endpoint
 * @param {{data?: unknown, params?: Record<string, unknown>, headers?: Record<string, string>}} [options]
 * @returns {Promise<unknown>}
 */
export const apiRequest = async (method, endpoint, options = {}) => {
  try {
    const response = await apiClient.request({
      method,
      url: endpoint,
      data: options.data,
      params: options.params,
      headers: options.headers,
    });
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

/**
 * Sends GET request.
 * @param {string} endpoint
 * @param {{params?: Record<string, unknown>, headers?: Record<string, string>}} [options]
 * @returns {Promise<unknown>}
 */
export const getRequest = (endpoint, options = {}) =>
  apiRequest('GET', endpoint, options);

/**
 * Sends POST request.
 * @param {string} endpoint
 * @param {unknown} data
 * @param {{params?: Record<string, unknown>, headers?: Record<string, string>}} [options]
 * @returns {Promise<unknown>}
 */
export const postRequest = (endpoint, data, options = {}) =>
  apiRequest('POST', endpoint, { ...options, data });

/**
 * Sends PUT request.
 * @param {string} endpoint
 * @param {unknown} data
 * @param {{params?: Record<string, unknown>, headers?: Record<string, string>}} [options]
 * @returns {Promise<unknown>}
 */
export const putRequest = (endpoint, data, options = {}) =>
  apiRequest('PUT', endpoint, { ...options, data });

/**
 * Sends DELETE request.
 * @param {string} endpoint
 * @param {{data?: unknown, params?: Record<string, unknown>, headers?: Record<string, string>}} [options]
 * @returns {Promise<unknown>}
 */
export const deleteRequest = (endpoint, options = {}) =>
  apiRequest('DELETE', endpoint, options);

export const withPathParam = (endpoint, key, value) =>
  endpoint.replace(`{{${key}}}`, encodeURIComponent(String(value)));

/**
 * Fetches posts list as sample endpoint.
 * @returns {Promise<unknown>}
 */
export const getPosts = async () => getRequest('/posts');
