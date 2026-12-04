# Content to supply or review

Null configuration values are intentionally hidden from public pages. Generic details supplied in the brief remain visible. The book page and contact page use the translated fallbacks required by the brief.

## Director (`config/site.ts`)

- `director.qualifications`: verified qualifications, if the owner wants them published.
- `director.designationsConfirmed`: confirmation of the displayed professional designations.
- `director.messageText`: optional director's message.
- `director.timeline`: verified milestones, if any.
- `director.bioExtended`: approved extended biography.
- Confirm `director.teluguName` and `director.hindiName` transliterations.

## Medha Counselling and Guidance (`config/site.ts`)

- `mcg.registrationInfo`: verified registration details, if applicable.
- `mcg.foundedYear`: verified year, if it should be shown.
- `mcg.affiliations`: verified affiliations, if any.
- `mcg.email`: public email address.
- `mcg.address`: public postal address.
- `mcg.hours`: public contact hours.
- `mcg.whatsappEnabled`: confirm whether the public phone number uses WhatsApp; it is `false` now.

## Counselling (`config/site.ts`)

- `counselling.sessionFormats`: confirmed formats and availability.
- `counselling.fees`: approved fee wording or details.
- `counselling.helplines`: owner-verified helplines, if they should be listed. None are displayed now.
- `counselling.languagesOffered` currently reflects the website languages; confirm that consultations are available in all three.
- `counselling.targetGroups` contains the generic audience labels from the brief; confirm or edit them.

## The Book (`config/site.ts`)

- `book.description`: approved full description. Until supplied, the public page shows “A detailed description of the book will be shared shortly.”
- `book.publisher`, `book.isbn`, `book.publicationDate`, `book.pages`, `book.language`, `book.price`.
- `book.chapters`, `book.objectives`, `book.keyConcepts`, `book.excerpts`, `book.reviews`, `book.purchaseLinks`, `book.media`.
- Confirm whether the supplied `political.jpeg` cover art is the final approved book cover. It is currently used for the required political hero/card and book features because it is the supplied matching file.

## Insights and Media

- `insights.articles`: approved articles and per-language versions. The site currently publishes no articles.
- `media.items`: verified interviews, coverage, speaking engagements or event details. The page currently shows a neutral empty state.
- `site.siteUrl` (from `NEXT_PUBLIC_SITE_URL`): final production origin, needed to emit canonical URLs, hreflang links and sitemap entries.

## Contact and form delivery

- Configure `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` to activate CAPTCHA verification.
- Configure `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL` to activate delivery. The route refuses submissions until CAPTCHA and email delivery are configured.

## Legal review

- `legal.governingLaw`: owner-approved governing-law wording, if appropriate.
- `legal.retentionPeriod`: approved retention period. Until supplied, the privacy page says information is retained as long as necessary to respond to the enquiry.
- `legal.reviewed` is `false`. The privacy, terms and disclaimer copy needs qualified legal review before publication. The public pages do not display a draft banner.

## Language and accessibility review

- Every Telugu and Hindi message, FAQ and content file is marked `REQUIRES NATIVE REVIEW`. Obtain native Telugu and Hindi review, including names, long headings, form errors, and mobile glyph rendering.
- Check keyboard operation and screen-reader announcements on the final deployment.
- Responsive visual checks at 360, 768, 1024 and 1440 px, and Lighthouse/accessibility review, remain to be completed in a browser.

## Assets and design items

- No standalone MCG logo file was supplied; the site uses the text wordmark.
- No suitable calm portrait photograph was available for the counselling landing page; it uses a typographic hero treatment.
- The asset set contains one suitable speaking photograph for the Gallery; additional event or group photographs are needed for a fuller gallery.
- Social preview metadata currently uses the portrait or section image directly. Dedicated 1200 × 630 social variants need to be prepared after the final brand image is approved.
- `political.jpeg` is a designed book cover graphic, not a standalone campaign photograph. It is still the filename-mandated political image and is used without retouching.
