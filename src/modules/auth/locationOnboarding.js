import { PermissionsAndroid, Platform } from 'react-native';
import Geolocation from '@react-native-community/geolocation';

const NOMINATIM_URL = 'https://nominatim.openstreetmap.org/reverse';

/**
 * Map a Nominatim-style `address` object (or any similar flat geocoder payload)
 * into the four manual-address fields. No comma parsing — use structured keys only.
 *
 * Example: road, county, city, postcode (US); or house_number, suburb, city (IN).
 *
 * @param {Record<string, string | undefined>} a
 * @returns {{ house: string, area: string, city: string, pin: string }}
 */
export const mapGeocoderAddressToPrefill = a => {
  if (!a || typeof a !== 'object') {
    return { house: '', area: '', city: '', pin: '' };
  }

  const house = [a.house_number, a.building, a.road].filter(Boolean).join(' ').trim();

  const area = [
    a.suburb,
    a.neighbourhood,
    a.quarter,
    a.city_district,
    a.county,
    a.state_district,
  ]
    .filter(Boolean)
    .join(', ');

  const city =
    a.city ||
    a.town ||
    a.village ||
    a.hamlet ||
    a.municipality ||
    '';

  const pin = String(a.postcode ?? '').trim();

  return {
    house,
    area,
    city,
    pin,
  };
};

/**
 * @returns {Promise<{ coords: { latitude: number, longitude: number } }>}
 */
export const requestLocationPermissionAndPosition = () => {
  const getPosition = () =>
    new Promise((resolve, reject) => {
      Geolocation.getCurrentPosition(
        resolve,
        reject,
        {
          enableHighAccuracy: true,
          timeout: 25000,
          maximumAge: 10000,
        },
      );
    });

  if (Platform.OS === 'android') {
    return PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
    ).then(result => {
      if (result !== PermissionsAndroid.RESULTS.GRANTED) {
        const err = new Error('Location permission denied');
        err.code = 'DENIED';
        throw err;
      }
      return getPosition();
    });
  }

  return new Promise((resolve, reject) => {
    Geolocation.requestAuthorization(
      () => getPosition().then(resolve).catch(reject),
      err => reject(err ?? new Error('Location permission denied')),
    );
  });
};

/**
 * Reverse geocode via OpenStreetMap Nominatim (usage policy: low volume + valid User-Agent).
 * @param {number} latitude
 * @param {number} longitude
 */
export const reverseGeocodeLatLng = async (latitude, longitude) => {
  const params = new URLSearchParams({
    lat: String(latitude),
    lon: String(longitude),
    format: 'json',
  });
  const res = await fetch(`${NOMINATIM_URL}?${params}`, {
    headers: {
      'User-Agent': 'JyostroUser/1.0',
    },
  });
  if (!res.ok) {
    throw new Error('Could not resolve address');
  }
  const data = await res.json();
  const prefill = mapGeocoderAddressToPrefill(data.address || {});
  const displayName =
    typeof data.display_name === 'string' ? data.display_name : '';

  return {
    prefill,
    formattedSummary:
      displayName ||
      [prefill.house, prefill.area, prefill.city, prefill.pin]
        .filter(Boolean)
        .join(', '),
    latitude,
    longitude,
  };
};
