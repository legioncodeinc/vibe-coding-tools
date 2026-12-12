# 04 Privacy and tracking (pixels, visitor identification, cookies)

Wiretap lawsuits over third-party pixels and session replay are active. Florida's Security of Communications Act is now used alongside California's CIPA, and a Middle District of Florida court let one such claim proceed (source 14, source 15). Small businesses are outside the Florida Digital Bill of Rights, whose controller test starts at over $1 billion revenue (source 07). This guide reduces risk; it does not give legal conclusions.

## Steps

1. **Inventory:** run the scan and take its third-party script host list. Add tags injected later, by tag managers or by the vendor script itself: open the page with devtools Network and note every third-party host after load.
2. **Classify each host:**
   - **Strictly necessary:** hosting, the booking/form embed.
   - **Analytics:** traffic measurement.
   - **Advertising / retargeting:** Meta, TikTok, Google Ads.
   - **Visitor identification:** tools that name or enrich visitors.
   - **Session replay.**
3. **Flag for the owner** (and their lawyer) any visitor identification, session replay or advertising pixel. These are the categories litigation targets. Record the vendor, what it collects, and whether it fires before any consent.
4. **Prefer consent before firing** for non-essential tags: sources name tags that fire before the banner renders as a risk factor (source 15). If the owner chooses a consent banner:
   - Load non-essential tags only after an explicit yes.
   - Keep a footer "Cookie settings" link.
   - Make sure the banner never hides focused elements (WCAG 2.4.11) or the sticky call bar.
5. **Disclose:** every host from the inventory appears in the Privacy Policy's tools table (`../references/templates/privacy-policy-small-business.md`). The list must match the full inventory from step 1 exactly: the scan's hosts plus everything found after load in devtools.
6. **Content Security Policy:** if the site sets one, add each approved vendor's documented domains and nothing broader.
7. **Re-scan after any tag change.** The privacy policy is out of date the moment a new tag ships.
