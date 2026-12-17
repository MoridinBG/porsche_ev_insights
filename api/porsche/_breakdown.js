/**
 * Breakdown call: asks Porsche for help. Porsche answers with the phone number of the service center.
 * Format: My Porsche for iOS 21.26.48 and Android 22.26.51. Never confirmed on a real car, because each request can alert people.
 */
const PHONE = /^\+?\d[\d ()-]{3,28}\d$/;

/** @param {object} options - operatorId is the mobile network of the phone, as MCC_MNC. country has 2 letters */
export function buildBreakdownCall({ type, operatorId, country, phoneNumber, sendCarData, location } = {}) {
  const isValid = ['BREAKDOWN', 'INCIDENT'].includes(type) && /^\d{3}_\d{2,3}$/.test(operatorId) && /^[A-Z]{2}$/.test(country)
    && typeof sendCarData === 'boolean' && (phoneNumber === null || PHONE.test(phoneNumber))
    && (location === null || (Math.abs(location?.latitude) <= 90 && Math.abs(location?.longitude) <= 180));
  if (!isValid) return null;
  return {
    key: 'B_CALL_TRIGGER',
    payload: {
      data: { requestCarDataFlag: sendCarData, type, phoneNumber, operatorId, country, location: location && { latitude: location.latitude, longitude: location.longitude } }
    }
  };
}

/** The service center in the answer, or undefined. */
export function readServiceCenter(data) {
  const { centerPhoneNumber: phone, centerName: name } = data?.data ?? {};
  return PHONE.test(phone ?? '') ? { phone, name: typeof name === 'string' ? name.slice(0, 100) : null } : undefined;
}
