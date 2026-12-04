# Voyage de Rêve – Complete React Website

A responsive bilingual (English/French) travel website starter for India, Nepal,
Sri Lanka and Bhutan.

## Included
- Responsive home page and destination cards with travel photography
- Country filters and indicative tour prices in EUR
- English/French language toggle
- Customer registration and login screens
- Separate admin login and dashboard
- Customer account with booking history
- Booking request form and WhatsApp message handoff
- PDF booking-request invoice download
- Admin booking list with Confirm / Cancel status controls
- Instagram, Facebook and WhatsApp contact links

## Run on Windows
1. Install Node.js LTS.
2. Extract this ZIP.
3. Open the extracted `voyage-de-reve-complete` folder in VS Code.
4. Open Terminal > New Terminal (Command Prompt recommended).
5. Run:

   ```bash
   npm install
   npm run dev
   ```

6. Open the local URL shown in the terminal, usually `http://localhost:5173`.

## Demo admin login
- Email: `admin@voyagedereve.com`
- Password: `Admin@123`

## Important before publishing
This is a front-end prototype, not a production booking platform.
- Customer accounts, sessions and bookings use browser `localStorage`.
  Passwords are not securely hashed; do not use real customer passwords.
- Admin demo credentials are visible in the front-end code. Replace this with
  server-side authentication, role-based access control and a database.
- Booking prices and destinations are sample content and must be verified.
- PDF is a booking-request estimate, not a tax invoice or proof of payment.
- WhatsApp opens a pre-filled message; the customer must press Send. The PDF
  is downloaded in the browser and is not automatically attached to WhatsApp.
- Add your actual Instagram and Facebook profile URLs in `src/App.jsx` by
  replacing `REPLACE_WITH_INSTAGRAM_USERNAME` and `REPLACE_WITH_FACEBOOK_PAGE`.
- Images are loaded from Unsplash URLs and require an internet connection.
- Confirm local regulations, permits, taxes, availability and final package
  terms before accepting real bookings.

## WhatsApp
Configured number: +91 62000 62060 (international format: 916200062060).
