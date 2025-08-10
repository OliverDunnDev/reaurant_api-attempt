import axios from 'axios';

const BASE_URL = "http://localhost:8547/api/ConsumerApi/v1/Restaurant/TheHungryUnicorn";

const TOKEN = process.env.TOKEN_ENV_VAR_NAME || 
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bmlxdWVfbmFtZSI6ImFwcGVsbGErYXBpQHJlc2RpYXJ5LmNvbSIsIm5iZiI6MTc1NDQzMDgwNSwiZXhwIjoxNzU0NTE3MjA1LCJpYXQiOjE3NTQ0MzA4MDUsImlzcyI6IlNlbGYiLCJhdWQiOiJodHRwczovL2FwaS5yZXNkaWFyeS5jb20ifQ.g3yLsufdk8Fn2094SB3J3XW-KdBc0DY9a2Jiu_56ud8";

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    Authorization: `Bearer ${TOKEN}`
  },
  timeout: 5000,
});

async function safeRequest(promise) {
  try {
    const res = await promise;
    return res.data;
  } catch (err) {
    if (err.response) {
      // HTTP error response from server
      return { error: true, status: err.response.status, message: err.response.data || err.response.statusText };
    } else {
      // Network or other error
      return { error: true, message: err.message };
    }
  }
}

export async function checkAvailability(dateIso, partySize, channelCode = 'WEB') {
  const formData = new URLSearchParams();
  formData.append('VisitDate', dateIso);
  formData.append('PartySize', partySize);
  formData.append('ChannelCode', channelCode);

  return safeRequest(api.post('/AvailabilitySearch', formData.toString(), {
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
  }));
}

export async function createBooking(dateIso, timeStr, partySize, customerName, phone = '') {
  const formData = new URLSearchParams();
  formData.append('VisitDate', dateIso);
  formData.append('VisitTime', timeStr);
  formData.append('PartySize', partySize);
  formData.append('ChannelCode', 'WEB');
  formData.append('Customer[FirstName]', customerName);
  formData.append('Customer[Phone]', phone);
  formData.append('StripeToken', 'tok_mock');

  return safeRequest(api.post('/BookingWithStripeToken', formData.toString(), {
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
  }));
}

export async function getBooking(bookingRef) {
  return safeRequest(api.get(`/Booking/${bookingRef}`));
}

export async function modifyBooking(bookingRef, dateIso = null, timeStr = null, partySize = null) {
  const formData = new URLSearchParams();
  if (dateIso) formData.append('VisitDate', dateIso);
  if (timeStr) formData.append('VisitTime', timeStr);
  if (partySize) formData.append('PartySize', partySize);

  console.debug(`DEBUG modifyBooking URL: /Booking/${bookingRef}/Modify`);
  console.debug(`DEBUG modifyBooking payload: ${formData.toString()}`);

  return safeRequest(api.patch(`/Booking/${bookingRef}/Modify`, formData.toString(), {
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
  }));
}

export async function cancelBooking(bookingRef, reasonId = 1, micrositeName = 'TheHungryUnicorn') {
  const formData = new URLSearchParams();
  formData.append('micrositeName', micrositeName);
  formData.append('bookingReference', bookingRef);
  formData.append('cancellationReasonId', reasonId);

  console.debug(`DEBUG cancelBooking URL: /Booking/${bookingRef}/Cancel`);
  console.debug(`DEBUG cancelBooking payload: ${formData.toString()}`);

  return safeRequest(api.post(`/Booking/${bookingRef}/Cancel`, formData.toString(), {
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
  }));
}
