# Aspire Fitness website

Static, ten-page marketing site for Aspire Fitness (Michelle Dalluge, M.S., Saint Paul MN), built from the
Website Intake Form and the photos, flyers, logo and videos Michelle supplied.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home: mission, services overview, who it's for, workshop series teaser, testimonials, book, Michelle, gallery |
| `about.html` | About Michelle: bio, credentials, why she started Aspire Fitness |
| `womens-health.html` | Women's Health & Wellness: education, menopause & pelvic floor coaching, wellness workshops, topics |
| `training.html` | Personal & Group Training: pricing, cohort schedule, how to start, gallery |
| `workshops.html` | Workshops & Events: Rooted in Strength 2027 series, registration, past events, attendee videos |
| `corporate.html` | Corporate & Community Wellness: formats, topics, audiences, service area |
| `books.html` | Books & Journal: Rooted in Strength and the Companion Journal, Amazon links |
| `testimonials.html` | Testimonials: written stories, three videos, progress photos |
| `resources.html` | Educational Resources: nine plain-language topic summaries |
| `contact.html` | Contact & Registration: interest form, contact details, hours, registration steps, map |
| `privacy.html` | Privacy notice for the contact form |

## How it is built

Plain HTML, CSS and JavaScript. No build step, no frameworks, no dependencies.

- Ten `.html` files in this folder, one per page. Each page contains its own header, nav and footer,
  so a change to the nav or footer has to be made in all ten files (find-and-replace works well).
- `assets/css/style.css` is the single stylesheet. Brand colors and fonts are set as variables at the top.
- `assets/js/main.js` handles the mobile menu, the testimonial carousel, the contact form, the footer year
  and the scroll parallax for the two photo bands on the home page.
- `assets/img/`, `assets/flyers/` and `assets/video/` hold the photos, flyers, logo and videos.
- Colors live in the `:root` block at the top of the stylesheet. `--midnight` is the header, footer and
  dark-band color; `--grad` is the softened pink-purple-blue brand gradient used for buttons and accents.
- The nav shows six links (About, Women's Health, Strength Training, Workshops & Events, Resources,
  Contact) plus the "Book a consult" button. Corporate, Books and Testimonials are reached from the
  footer and from the home page. The nav block is identical on every page except the `active` class.
- Some home-page sections carry a `bg` class with soft layers behind their `.container`: blurred color
  washes, a glow, or a darkened gym photo. Photo layers marked `data-parallax="0.3"` drift at that fraction
  of the scroll speed (off under "reduce motion").
- Fonts (Fraunces + Figtree) load from Google Fonts.

To preview locally, double-click `index.html`, or run `python3 -m http.server 8080` here and open
http://localhost:8080.

## Photos and responsive images

Every photo in `assets/img/` ships with smaller copies named `name-480.jpg`, `name-800.jpg` and `name-1200.jpg`, and each `<img>` lists them in a `srcset` so phones download a 100 to 200 KB file instead of the 1 MB original. When you add a new photo, make the copies with the macOS `sips` tool and then copy an existing `<img>` tag's `srcset` and `sizes` pattern:

```
cd assets/img
sips --resampleWidth 480 -s formatOptions 70 new-photo.jpg --out new-photo-480.jpg
sips --resampleWidth 800 -s formatOptions 70 new-photo.jpg --out new-photo-800.jpg
sips --resampleWidth 1200 -s formatOptions 70 new-photo.jpg --out new-photo-1200.jpg
```

If a phone photo is stored sideways (it looks rotated in Finder's Get Info but right in Preview), use `--resampleHeight` instead so the displayed width is what gets resized.

On phones, the tall photos next to text blocks are cropped to 4:3 with a per-image focal point: the `crop-m` class plus an inline `--mpos` value on the `<img>`. Gallery tiles use an inline `object-position` the same way. Desktop shows the full photo.

## Deploying

The site is hosted on GitHub Pages from the `main` branch of
https://github.com/xtraordinaryDev/AspireFitness and is live at
**https://aspirefitnessmn.com/** (the old
https://xtraordinarydev.github.io/AspireFitness/ address redirects there).

Every push to `main` runs `.github/workflows/static.yml`, which uploads the repository as-is and
deploys it. Nothing to build. To publish a change: edit, commit, `git push`, and wait a minute or two
for the "Deploy static content to Pages" run to finish under the repo's Actions tab.

The custom domain is set under the repo's Settings → Pages (not a `CNAME` file, since the site deploys
through the Actions workflow). DNS lives at GoDaddy: four `A` records on `@` pointing to GitHub Pages
(185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153) and a `www` CNAME to
`xtraordinarydev.github.io`. The domain has no MX records, so it cannot receive email until a mail
provider is connected.

## The contact form

`contact.html` posts to FormSubmit (`https://formsubmit.co/ajax/Michelle@aspirefitnessmn.com`), a free
service that forwards submissions to that inbox. The first time the live site submits a form, FormSubmit
emails Michelle@aspirefitnessmn.com a one-time activation link that must be clicked. If you prefer another
service (Netlify Forms, Formspree, a Google Form), change the form `action` in `contact.html`
and the fetch call in `assets/js/main.js`.

## Decisions already made (Dec 30, 2026)

- **Series price** is shown as $150, matching all four flyers and the "save $30" math. The intake said $156.
- **Workshop 1 flyer** artwork is labeled "Workshop 2 BUILD". The site calls it Workshop 1 to match the series overview.
- **Amazon links.** The intake listed them in the order book, then journal, but they were the other way round.
  Verified against the live product pages: https://a.co/d/05hwmxIZ is the book (ASIN B0HJ3YGQMM) and
  https://a.co/d/0hr7mnFO is the Companion Journal (ASIN B0HJGJ556Z). The site uses the corrected mapping.
- **LinkedIn.** The intake URL (linkedin.com/in/michelle-dalluge) does not exist. The site links
  https://www.linkedin.com/in/michelle-dalluge-71108a12b/ ("Owner of Aspire Fitness / Personal Trainer at TheFitLab").
- **Hours** are exactly as the intake gives them, with the 4-6 read as pm.
- **Client photos, names and videos** stay on the site. Michelle is responsible for having each person's consent.
- **Privacy notice** lives at `privacy.html`, linked from every footer and from under the contact form.
- **Email** is Michelle@aspirefitnessmn.com. The first form submission triggers a one-time FormSubmit
  activation email to that address; the link in it must be clicked before messages are delivered.

## Client revision round (Dec 31, 2026)

Changes made from Michelle's first review of the site:

- Header, footer and dark bands changed from black to deep midnight purple; logo made transparent and enlarged.
- Brand palette softened: more purple and blue, pink reduced to an accent, gentler gradients.
- Decorative dot field, fitness-icon patterns, plate/kettlebell outlines, rings and ruled lines removed.
  Soft color washes and the two photo bands stay.
- Nav simplified from ten links to six; "Training" renamed "Strength Training".
- Home page reorganized: hero (group photo), quick-actions strip (consultation, cohort, workshop
  registration), three pillars (education & coaching / strength & physical wellness / workshops &
  community outreach), Michelle, mission, who this is for, workshops, testimonials, book, gallery, CTA.
- Copy repositioned as a women's health and wellness practice for every stage of life, with inclusivity
  and underserved communities named in the mission and third pillar.

## Still open

1. **Email for the domain.** aspirefitnessmn.com has no MX records, so Michelle@aspirefitnessmn.com
   cannot receive mail yet, including the FormSubmit activation email and contact-form messages.
2. **Event photo grouping.** "EmpowHer workshop" vs "EmpowHer 2.0" photos were sorted by the order Michelle
   sent them, not by labels. Confirm the captions.
3. **Spelling of EmpowHer.** The intake uses "EmpowHer"; the photo folders say "Empower". Site uses EmpowHer.
4. **Reader review** quote on the Books page is attributed only as "Reader review" because the intake gave no name.
5. **Map embed** on the Contact page uses a Google Maps iframe and needs a live internet connection to display.
6. **Business address.** Yelp and MapQuest list an older Aspire Fitness address at 1583 Hamline Ave N.
   The site uses the intake address, 576 Front Ave. Michelle may want to update those listings.

## Asset notes

- `assets/img/` photos were resized to 900–2000 px and re-compressed for the web. Originals remain in
  the shared Downloads folder.
- `assets/video/` MP4s were re-encoded from the original .mov files at 540x960, roughly 3–6 MB each.
- `assets/img/logo-mark.png` and `logo-full.png` are the supplied logo files, which have a solid black
  background. `logo-mark-112.png` and `logo-full-360.png` are copies with the black removed (transparent),
  used in the header and footer so the logo sits on the midnight purple.
