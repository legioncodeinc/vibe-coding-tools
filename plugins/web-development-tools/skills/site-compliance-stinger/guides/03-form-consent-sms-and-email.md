# 03 Form consent: SMS and email

Grounded in the HighLevel and Twilio A2P 10DLC requirements, CTIA summaries, Florida FTSA 501.059, the FCC's 2026 revocation order and CAN-SPAM (raw/05, raw/06, raw/08, raw/09, raw/10, raw/11, raw/12, raw/13).

## Steps

1. **Find every place a phone number or email is collected**: native forms, third-party embeds, chat widgets, popups. Include pages the static scan can't see.
2. **Phone numbers:** a phone number alone is not texting consent (raw/11). For each form that leads to texts:
   - Add the boxes from `../references/templates/form-consent-snippets.md`: a transactional box and, if marketing texts are sent, a separate marketing box.
   - Both start unchecked, are optional, and sit next to links to the Privacy Policy and SMS Terms.
3. **Florida clients sending marketing texts by automated system:** the consent must authorize texts, name the number ("the phone number I provided"), and say consent is not a condition of purchase. A checkbox counts as the signature under the 2023 amendment (raw/06).
4. **Third-party embeds:** you can't edit their markup. Copy their consent wording into the report and check it against the snippet elements. If something is missing, ask the owner to change it in the vendor settings.
5. **Consent kept in two systems** (for example, a booking system and a CRM through a tracking snippet): confirm both receive the consent values, and that the CRM stores them with the contact.
6. **Revocation, in the CRM:**
   - STOP, QUIT, END, REVOKE, OPT OUT, CANCEL and UNSUBSCRIBE must all opt the contact out.
   - A marketing opt-out stops all marketing texts.
   - The 2026 rules take effect 30 days after Federal Register publication. Check that date before quoting one (raw/08, raw/09).
7. **Email signups:** say what they'll receive. Every marketing email needs the postal address and an unsubscribe honored within 10 business days, including when a vendor sends for you (raw/05).
8. **A2P registration consistency:** the opt-in wording and URLs on the site must match what the CRM's A2P campaign registration describes, and the Privacy Policy must be publicly reachable (raw/11).

## Do not

- Pre-check any consent box, or make consent a condition of submitting.
- Bundle SMS consent into "I agree to the Terms".
- Text purchased or shared lists; consent belongs to this sender and campaign only (raw/13).
