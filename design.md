# NammaRepair.com design

NammaRepair is an independent doorstep appliance repair service in Bengaluru for washing machines, refrigerators and ACs. The mobile-first design helps customers identify their appliance, understand the inspection fee, and contact the team.

## Screen references

| Pages | Mockup |
| --- | --- |
| Home, washing machine repair, refrigerator repair | [Browsing and repair screens](design/screens/01-home-washer-refrigerator.png) |
| AC repair, request a visit, service coverage | [AC, booking and coverage screens](design/screens/02-ac-booking-coverage.png) |
| About & Contact, Privacy Policy, callback overlay | [Business and support screens](design/screens/03-about-privacy-callback.png) |
| Raised circular Call button | [Floating contact bar detail](design/screens/homepage-floating-call.png) |

The callback form is an overlay. The site has eight pages. Replace the microwave pictured in the About mockup with an AC.

## Visual style

- Warm ivory canvas **#FAF7F0**, deep petrol for primary controls **#073B31**, dark text **#102E2B**, and mint accent **#B6F5D7**.
- Use a clean sans serif with bold, compact headlines and readable body copy. Instrument Sans is the preferred design reference.
- Use soft corners, thin borders, short paragraphs, and natural appliance photography. Reserve strong fill and elevation for the primary action.
- On mobile, keep the homepage hero copy on the left and the technician on the right. Write the headline and pricing as live text. On wide screens, use a split layout if an overlay crowds the image.

## Homepage and service pages

- Homepage headline: **Doorstep appliance repair in Bengaluru**. Follow it with the inspection offer and three appliance tiles.
- Each appliance page should work as a standalone search ad landing page. Show the appliance, Bengaluru service context, pricing, common issues, and the contact bar. Tapping a symptom opens Request a Visit with the appliance and issue selected.
- Washing machine issues include not draining, not spinning, and leaking. Refrigerator issues include not cooling, excess ice, and leaking. AC issues include not cooling, leaking, and unusual noise. Provide an “Other issue” choice.
- Offer copy: **₹199 doorstep inspection · Visit fee credited toward repair.** Explain that ₹199 covers the visit and diagnosis. If the customer approves the repair, deduct ₹199 from the repair bill. If they decline, the inspection costs ₹199. Share the repair estimate before starting work.

## Contact and booking

On phones, dock a petrol bar to the bottom edge on every page, like an app tab bar, with a 2px terracotta top edge that ties it to the accent and keeps it distinct from the petrol footer and panels scrolling under it. Its colour runs behind the phone's bottom safe area, and content must scroll fully above it. Callback and WhatsApp sit either side as white labels under light clay (#F4A58A) icons, with generous tap areas. The centre Call action is a raised marigold circle with a petrol handset and label, a petrol ring with a thin ivory outer edge, and a soft marigold ripple, which stops when the visitor prefers reduced motion. Hide it while a form field is focused on touch screens. On desktop (860px and wider), the same three actions float as a stack in the bottom-right corner: WhatsApp and Callback as paper pills with terracotta icons above the round marigold Call. The stack fades out while the footer, which repeats them, is on screen. The header shows the phone number (a small "Call us" label over the number) beside Request a visit, and a petrol strip above the header carries WhatsApp and Request a callback.

Marigold rule: as text, marigold marks place names only (“Bengaluru”). As a shape, it is the brand stripe, the logo accent and one filled control, the floating Call button. It never appears on any other button or fill.

| Action | Behavior |
| --- | --- |
| Request a callback | Open an accessible overlay. Require a mobile number. Prefill the appliance when known and keep appliance and locality optional. Confirm only after successful submission. |
| Call | Open the phone dialler with the verified business number. |
| WhatsApp | Open a chat after the customer taps. Prefill available appliance and issue details. |

The **Request a Visit** page asks for the appliance, issue, and locality or PIN code, then opens a prefilled WhatsApp message. Confirm availability and the visit in chat. The **Service Coverage** page accepts a Bengaluru locality or PIN code and lets customers check coverage on WhatsApp.

**About & Contact** explains the independent repair service and shows verified contact details. **Privacy Policy** should reflect the actual handling of callback details, WhatsApp messages, and any analytics or advertising tools in use. Use verified service areas, hours, testimonials and affiliations wherever those are shown.

## Image assets

| Use | Asset |
| --- | --- |
| Homepage hero | [Technician portrait with space for copy](public/images/homepage-hero.png) |
| Washing machine page and tile | [Front-load washing machine](public/images/washing-machine.png) |
| Refrigerator page and tile | [Refrigerator](public/images/refrigerator.png) |
| AC page and tile | [Split AC hero](public/images/ac-hero.png) |
| About & Contact | [Technician with tool bag](public/images/about-technician.png) |
| Service Coverage | [Bengaluru-inspired streetscape](public/images/bengaluru-coverage.png) |
| Header and brand mark | [Wordmark](public/images/logo-wordmark.png) and [house-and-spanner icon](public/images/logo-icon.png) |
| Alternate photography | [Washer inspection](public/images/technician-inspection.png) and [alternate AC](public/images/ac-alternate.png) |

Treat generated technician and streetscape photos as illustrations. Use an actual team photo if the About page identifies the person as a NammaRepair employee.

