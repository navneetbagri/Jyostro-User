export const normalizeProfileAddresses = profileResponse => {
  const candidateLists = [
    profileResponse?.data?.addresses,
    profileResponse?.data?.user?.addresses,
    profileResponse?.data?.profile?.addresses,
    profileResponse?.addresses,
  ];

  const source = candidateLists.find(Array.isArray) || [];

  return source.map((item, index) => {
    const id = item?.id ?? `local_${index}_${Date.now()}`;
    const addressLine1 = item?.address_line1 || item?.line1 || '';
    const addressLine2 = item?.address_line2 || item?.line2 || '';
    const city = item?.city || '';
    const state = item?.state || '';
    const country = item?.country || 'IN';
    const pincode = item?.pincode || item?.pin || '';
    const phone = item?.phone || item?.mobile || '';

    const title =
      item?.label ||
      (item?.is_default ? 'Home' : 'Saved');

    return {
      id: String(id),
      title,
      tag: item?.is_default ? 'Default' : 'Saved address',
      detail: [addressLine1, addressLine2, city, state, pincode].filter(Boolean).join(', '),
      phone: phone ? String(phone) : '',
      is_default: Boolean(item?.is_default),
      address_line1: addressLine1,
      address_line2: addressLine2 || null,
      city,
      state,
      country,
      pincode,
    };
  });
};

export const buildSaveAddressPayload = form => ({
  address_line1: String(form?.addressLine1 || '').trim(),
  address_line2: form?.addressLine2 ? String(form.addressLine2).trim() : null,
  city: String(form?.city || '').trim(),
  state: String(form?.state || '').trim(),
  country: String(form?.country || 'IN').trim() || 'IN',
  pincode: String(form?.pincode || '').trim(),
  is_default: Boolean(form?.isDefault),
});
