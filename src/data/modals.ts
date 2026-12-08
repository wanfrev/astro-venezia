import type { NewsletterModalData, ReservationModalData } from './types';

export const reservationModalData: ReservationModalData = {
  title: 'Reservations',
  subtitle: 'Join us for an unforgettable evening of classic Italian dining.',
  partySizeLabel: 'Number of Guests',
  partySizes: ['1 Guest', '2 Guests', '3 Guests', '4 Guests', '5 Guests', '6 Guests', '7 Guests', '8+ Guests'],
  dateLabel: 'Preferred Date',
  timeLabel: 'Preferred Time',
  timeSlots: [
    '11:30 AM',
    '12:00 PM',
    '12:30 PM',
    '1:00 PM',
    '5:00 PM',
    '5:30 PM',
    '6:00 PM',
    '6:30 PM',
    '7:00 PM',
    '7:30 PM',
    '8:00 PM',
    '8:30 PM',
    '9:00 PM',
  ],
  submitLabel: 'Find A Table',
  successMessage:
    'Thank you! Your table request has been recorded. Connect Yelp Guest Manager in src/data/yelp.ts to enable live instant bookings.',
  disclaimer:
    'For parties of 8 or more, please call us directly or inquire through Private Dining.',
};

export const newsletterModalData: NewsletterModalData = {
  title: 'Email Signup',
  description: 'Receive seasonal menu previews, wine dinner invitations, and exclusive holiday offers.',
  firstNameLabel: 'First Name',
  lastNameLabel: 'Last Name',
  emailLabel: 'Email Address',
  submitLabel: 'Join VIP List',
  successMessage: 'Grazie! You have been added to our VIP Mailing List.',
  disclaimer: 'We respect your privacy and never share your email address.',
};
