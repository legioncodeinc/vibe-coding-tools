# Form consent snippets (SMS and email)

Drop-in wording for website forms that collect a phone number or email. Built from the required elements in HighLevel [11], Twilio [12], CTIA summaries [13], Florida FTSA 501.059 [06] and CAN-SPAM [05] (see `../research/distilled-site-compliance.md`). Not legal advice; the owner or a lawyer approves final wording.

Rules that apply to every snippet:

- Each checkbox starts unchecked and is optional: the form submits without it [11][12].
- Transactional and marketing consent are separate boxes [11].
- Links to the Privacy Policy and SMS Terms sit right next to the boxes [11][12].
- Keep the exact wording on the page that the A2P campaign registration describes [11].

## 1. Transactional / service texts (appointments, quotes, reminders)

```html
<label>
  <input type="checkbox" name="sms_consent_transactional" value="yes">
  I agree to receive text messages from {Business Legal Name} about my quote, appointments and service
  at the phone number I provided. Message frequency varies. Message and data rates may apply.
  Reply STOP to opt out, HELP for help. Consent is not required to buy anything.
  <a href="/privacy-policy">Privacy Policy</a> · <a href="/sms-terms">SMS Terms</a>
</label>
```

## 2. Marketing texts (offers, promotions)

Marketing texts sent by an automated system need prior express written consent. In Florida the consent must authorize texts, name the number, and say consent is not a condition of purchase [06]. A checkbox counts as the signature under the 2023 FTSA amendment [06].

```html
<label>
  <input type="checkbox" name="sms_consent_marketing" value="yes">
  I agree to receive marketing text messages (offers and news) from {Business Legal Name} at the phone number
  I provided, which may be sent using automated technology. Up to {N} messages per month.
  Message and data rates may apply. Reply STOP to opt out, HELP for help.
  Consent is not a condition of any purchase.
  <a href="/privacy-policy">Privacy Policy</a> · <a href="/sms-terms">SMS Terms</a>
</label>
```

## 3. Email signup

```html
<label>
  <input type="checkbox" name="email_marketing" value="yes">
  Email me tips and offers from {Business Name}. Unsubscribe any time with the link in every email.
</label>
```

Every marketing email then needs the postal address and a working unsubscribe honored within 10 business days [05].

## 4. Third-party embedded forms (ZenMaid, Jotform, HighLevel forms)

- The consent text inside the embed is the vendor's. Confirm it has the elements above. If it doesn't, ask the owner to change it in the vendor's settings; don't patch it with CSS.
- If the page is not in English but the embed is, mark the embed container `lang="en"` (WCAG 3.1.2 [01]) and say on the page that the form is in English.
- Copy both checkboxes' wording into the sign-off report as evidence.

## 5. CRM side (not on the website, but required for the consent to mean anything)

- Store the consent value, timestamp, page URL and wording version with the contact.
- Honor STOP, QUIT, END, REVOKE, OPT OUT, CANCEL, UNSUBSCRIBE; a marketing opt-out stops all marketing texts [08][09].
- Never text numbers from purchased lists; consent belongs to this sender only [13].
