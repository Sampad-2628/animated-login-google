# Animated Login Page with Google Sign-In

This is a lightweight, animated login page inspired by the provided design. It includes:

- Animated gradient background and decorative shapes
- Email/password form with basic validation
- Google Sign-In using Google Identity Services (popup mode)

## Quick Start

1. Open `index.html` in a browser to view the page.
2. Replace the placeholder `YOUR_GOOGLE_CLIENT_ID` in `index.html` (inside the `#g_id_onload` element) with your real client ID.

## Getting a Google Client ID

1. Go to the Google Cloud console and create a project.
2. Enable "Google Identity Services" (OAuth 2.0) and create OAuth credentials.
3. Add your authorized JavaScript origins (e.g., `http://localhost` if opening locally).
4. Copy the Client ID and paste it in `index.html` under the `data-client_id` attribute of `#g_id_onload`.

## Notes

- The Google callback `handleCredentialResponse` is implemented in `app.js`. In production, send the returned JWT (`response.credential`) to your backend for verification.
- The email/password form is a demo only.


