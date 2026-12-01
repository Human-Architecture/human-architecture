/*
 * BODY LANGUAGE booking configuration
 * Update confirmed commercial details here before enabling payment.
 */
window.BodyLanguageBooking = {
  workshop_title_de: 'BODY LANGUAGE | KÖRPERSPRACHE',
  workshop_title_en: 'BODY LANGUAGE | KÖRPERSPRACHE',
  date: '2026-11-28',
  start_time: '15:00',
  end_time: '17:00',
  venue_name: 'Clever Fit Amberg-Kümmersbruck',
  venue_address: null,
  capacity: 12,
  // Operational contingency only. Never rendered to participants.
  internal_max_capacity: 15,
  price: null,
  prices: {
    member_single: 29,
    member_pair: 52.2,
    non_member_single: 49,
    member_plus_non_member: 70.2,
    non_member_pair: 88.2
  },
  currency: 'EUR',
  payment_provider: null,
  booking_closes_at: '2026-11-28T17:00:00+01:00',
  studio_payment_venue: 'Clever Fit Amberg-Kümmersbruck',
  payment_links: {},
  booking_confirmation_email: 'hello@human-architecture.info',
  cancellation_policy_url: '/body-language/terms/#cancellation',
  privacy_policy_url: '/datenschutz/',
  terms_url: '/body-language/terms/',
  // No payment method is available until legal review, consumer information and
  // data-processing controls have been signed off for this exact offer.
  status: 'legal_review_hold'
};
