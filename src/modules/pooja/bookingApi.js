import { ANUSANDHAN_VENUES } from '../../data/venues';

const FLOW_TO_API_MODE = {
  premises: 'home',
  anusandhan: 'anusandhan',
  online: 'online',
};

export const apiModeFromFlow = flow => FLOW_TO_API_MODE[flow] || 'home';

export const modeDisplayLabel = mode => {
  const m = String(mode || '').toLowerCase();
  if (m === 'home') return 'Home';
  if (m === 'anusandhan') return 'Anusandhan';
  if (m === 'online') return 'Online';
  return String(mode || '-');
};

export const isBookingDateInPast = ymd => {
  if (!ymd) {
    return true;
  }
  const parts = String(ymd).split('-').map(Number);
  if (parts.length !== 3 || parts.some(n => !Number.isFinite(n))) {
    return false;
  }
  const d = new Date(parts[0], parts[1] - 1, parts[2]);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  d.setHours(0, 0, 0, 0);
  return d < today;
};

export const formatBookingDateYmd = date => {
  if (!date || date.year == null || date.month == null || date.day == null) {
    return '';
  }
  const y = date.year;
  const mo = String(Number(date.month) + 1).padStart(2, '0');
  const d = String(date.day).padStart(2, '0');
  return `${y}-${mo}-${d}`;
};

export const resolveAddressIdForBooking = (flow, addressId, venueId) => {
  const mode = apiModeFromFlow(flow);
  if (mode === 'online') {
    return undefined;
  }
  if (mode === 'home') {
    const id = addressId != null ? Number(addressId) : NaN;
    return Number.isFinite(id) ? id : undefined;
  }
  if (mode === 'anusandhan') {
    const venue = ANUSANDHAN_VENUES.find(v => v.id === venueId);
    const id = venue?.addressId != null ? Number(venue.addressId) : NaN;
    return Number.isFinite(id) ? id : undefined;
  }
  return undefined;
};

export const randomPaymentMethod = () => {
  const methods = ['upi', 'card', 'netbanking'];
  return methods[Math.floor(Math.random() * methods.length)];
};

export const randomTransactionId = () =>
  `txn_${Date.now()}_${Math.random().toString(36).slice(2, 14)}`;

/**
 * Body for POST /api/v1/bookings (create booking).
 */
export const buildCreateBookingPayload = ({
  serviceId,
  flow,
  bookingDateYmd,
  timeSlot,
  addressId,
  venueId,
  kitSelected,
  kitItems,
  languagesPreferred,
  customerNotes,
}) => {
  const service_id = Number(serviceId);
  const mode = apiModeFromFlow(flow);
  const payload = {
    service_id,
    mode,
    booking_date: bookingDateYmd,
    time_slot: String(timeSlot || '').trim(),
    kit_selected: Boolean(kitSelected),
    payment_method: randomPaymentMethod(),
    transaction_id: randomTransactionId(),
  };

  const resolved = resolveAddressIdForBooking(flow, addressId, venueId);
  if (resolved != null) {
    payload.address_id = resolved;
  }

  if (kitSelected && Array.isArray(kitItems) && kitItems.length > 0) {
    const kit_items = kitItems
      .map(row => {
        const rawId = row?.id;
        const item_id =
          typeof rawId === 'number' && Number.isFinite(rawId)
            ? rawId
            : parseInt(String(rawId).replace(/\D/g, '') || '0', 10) ||
              parseInt(String(rawId), 10);
        const quantity = Math.max(
          0,
          Math.floor(Number(row.effective_quantity ?? row.quantity ?? 0)),
        );
        if (!Number.isFinite(item_id) || item_id <= 0 || quantity <= 0) {
          return null;
        }
        return { item_id, quantity };
      })
      .filter(Boolean);
    if (kit_items.length > 0) {
      payload.kit_items = kit_items;
    }
  }

  if (languagesPreferred?.length) {
    payload.languages_preferred = languagesPreferred;
  }
  if (customerNotes) {
    payload.customer_notes = String(customerNotes).trim();
  }

  return payload;
};

export const normalizeBookingCreateResponse = raw => {
  const root = raw?.data != null && typeof raw.data === 'object' ? raw.data : raw;
  const booking =
    root?.booking ||
    root?.data?.booking ||
    (root && typeof root === 'object' && root.id != null ? root : null);

  const pandit_assigned = Boolean(
    root?.pandit_assigned ??
      booking?.pandit_assigned ??
      (booking?.pandit && (booking.pandit.id || booking.pandit.name)),
  );
  const pandit = booking?.pandit || root?.pandit || null;
  const bookingId = booking?.id ?? root?.booking_id ?? root?.id ?? null;
  const otp =
    booking?.otp ??
    booking?.service_otp ??
    root?.otp ??
    root?.service_otp ??
    '';
  const bookingReference =
    booking?.booking_reference ??
    booking?.reference ??
    booking?.booking_code ??
    root?.booking_reference ??
    '';

  return { booking, pandit_assigned, pandit, bookingId, otp, bookingReference };
};

/** e.g. `Oct 24, 2024 • 08:30 AM` from API date + slot label */
export const formatBookingDateTimeDisplay = (bookingDateYmd, timeSlot) => {
  const slot = String(timeSlot || '').trim();
  if (!bookingDateYmd) {
    return slot || '-';
  }
  const parts = String(bookingDateYmd).split('-').map(Number);
  if (parts.length !== 3 || parts.some(n => !Number.isFinite(n))) {
    return slot || '-';
  }
  const [y, m, d] = parts;
  const dt = new Date(y, m - 1, d);
  const dateStr = dt.toLocaleDateString('en-IN', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
  return slot ? `${dateStr} • ${slot}` : dateStr;
};

/** 4-digit OTP for display from API value */
export const formatServiceOtpDisplay = otp => {
  const digits = String(otp ?? '').replace(/\D/g, '').slice(-4);
  if (digits.length >= 4) {
    return digits.slice(-4);
  }
  if (digits.length > 0) {
    return digits.padStart(4, '0');
  }
  return '';
};

export const expandServiceModeLabel = modeLabel => {
  const l = String(modeLabel || '').trim();
  if (l === 'Home') return 'User Premises (Home)';
  if (l === 'Anusandhan') return 'Anusandhan (Sacred Site)';
  if (l === 'Online') return 'Online (Video Call)';
  return l || '-';
};

export const normalizePanditForUi = pandit => {
  if (!pandit || typeof pandit !== 'object') {
    return null;
  }
  let langs = [];
  if (Array.isArray(pandit.languages)) {
    langs = pandit.languages.map(String);
  } else if (typeof pandit.languages === 'string') {
    langs = pandit.languages.split(/[,|]/).map(s => s.trim()).filter(Boolean);
  }
  return {
    name: pandit.name || 'Pandit',
    imageUri: pandit.image || pandit.photo_url || pandit.avatar_url || '',
    rating: Number(pandit.rating || pandit.rating_avg || 5),
    languages: langs.length ? langs : ['Hindi', 'English'],
    experienceYears: Number(pandit.experience_years || pandit.years || 8),
    expertise:
      pandit.expertise ||
      pandit.bio ||
      pandit.description ||
      'Vedic rituals, numerology, and planetary transits.',
  };
};
