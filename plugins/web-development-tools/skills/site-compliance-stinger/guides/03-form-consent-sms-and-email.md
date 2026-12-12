# 03 Form consent: SMS and email

Grounded in the HighLevel and Twilio A2P 10DLC requirements, CTIA summaries, Florida FTSA 501.059, the FCC's 2026 revocation order and CAN-SPAM (source 05, source 06, source 08, source 09, source 10, source 11, source 12, source 13).

## Steps

1. **Find every place a phone number or email is collected**: native forms, third-party embeds, chat widgets, popups. Include pages the static scan can't see.
2. **Phone numbers:** a phone number alone is not texting consent (source 11). For each form that leads to texts:
   - Add the boxes from `../references/templates/form-consent-snippets.md`: a transactional box and, if marketing texts are sent, a separate marketing box.
   - Both start unchecked, are optional, and sit next to links to the Privacy Policy and SMS Terms.
3. **Florida clients sending marketing texts by automated system:** the consent must authorize texts, name the number ("the phone number I provided"), and say consent is not a condition of purchase. A checkbox counts as the signature under the 2023 amendment (source 06).
4. **Third-party embeds:** you can't edit their markup. Copy their consent wording into the report and check it against the snippet elements. If something is missing, ask the owner to change it in the vendor settings.
5. **Consent kept in two systems** (for example, a booking system and a CRM through a tracking snippet): confirm both receive the consent values, that the CRM stores them with the contact, and that each texting automation sends only to contacts whose matching consent value is set and whose opt-out is not recorded.
6. **Revocation, in the CRM:**
   - STOP, QUIT, END, REVOKE, OPT OUT, CANCEL and UNSUBSCRIBE must all opt the contact out.
   - A marketing opt-out stops all marketing texts.
   - The 2026 rules take effect 30 days after Federal Register publication. Check that date before quoting one (source 08, source 09).
7. **Email signups:** say what they'll receive. Every marketing email needs the postal address and an unsubscribe honored within 10 business days, including when a vendor sends for you (source 05).
8. **A2P registration consistency:** the opt-in wording and URLs on the site must match what the CRM's A2P campaign registration describes, and the Privacy Policy must be publicly reachable (source 11).

## Do not

- Pre-check any consent box, or make consent a condition of submitting.
- Bundle SMS consent into "I agree to the Terms".
- Text purchased or shared lists; consent belongs to this sender and campaign only (source 13).
