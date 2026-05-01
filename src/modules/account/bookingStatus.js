/** Maps API booking status → step 0–3 for Verified / Started / Completed UI. */
export const statusToStep = status => {
  const s = String(status || '')
    .trim()
    .toLowerCase();
  if (s === 'completed' || s === 'complete' || s === 'done') {
    return 3;
  }
  if (s === 'started' || s === 'in_progress' || s === 'in progress') {
    return 2;
  }
  if (s === 'verified' || s === 'confirmed' || s === 'accepted') {
    return 1;
  }
  return 0;
};

export const isCompletedStatus = status => statusToStep(status) >= 3;

/** Cancel is allowed only after verification and before completion. */
export const canCancelBooking = status => {
  const step = statusToStep(status);
  return step >= 1 && step < 3;
};
