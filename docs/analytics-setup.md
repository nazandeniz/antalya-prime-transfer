# GA4 conversion tracking

The site includes optional Google Analytics 4 integration and event tracking.

## Vercel configuration

1. Create or open the GA4 property for Antalya Prime Transfer.
2. Copy the Measurement ID (format: `G-XXXXXXXXXX`).
3. In Vercel, open the project settings and add the environment variable:
   - Name: `NEXT_PUBLIC_GA_ID`
   - Value: the GA4 Measurement ID
   - Environments: Production, Preview (and Development if needed)
4. Redeploy the site.

If the variable is absent, the analytics script does not load.

## Events implemented

- `generate_lead`: a visitor submits a transfer quote request to WhatsApp, including route, passenger count and language where available.
- `contact_click`: a visitor clicks a WhatsApp or phone contact link.
- `form_submit`: the contact form is accepted by the API.

## Before launch

Use GA4 DebugView and Tag Assistant to verify events on all four locales (`/`, `/en/`, `/de/`, `/ru/`). A WhatsApp click is a lead intent, not a confirmed booking. Track confirmed bookings separately when a booking or payment workflow exists.
