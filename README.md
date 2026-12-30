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

## How it is built

Plain HTML, CSS and JavaScript. No build step, no frameworks, no dependencies.

- Ten `.html` files in this folder, one per page. Each page contains its own header, nav and footer,
  so a change to the nav or footer has to be made in all ten files (find-and-replace works well).
- `assets/css/style.css` is the single stylesheet. Brand colors and fonts are set as variables at the top.
- `assets/js/main.js` handles the mobile menu, the testimonial carousel, the contact form and the footer year.
- `assets/img/`, `assets/flyers/` and `assets/video/` hold the photos, flyers, logo and videos.
- Fonts (Fraunces + Figtree) load from Google Fonts.

To preview locally, double-click `index.html`, or run `python3 -m http.server 8080` here and open
http://localhost:8080.

## Deploying

The site is hosted on GitHub Pages from the `main` branch of
https://github.com/xtraordinaryDev/AspireFitness and is live at
**https://xtraordinarydev.github.io/AspireFitness/**.

Every push to `main` runs `.github/workflows/static.yml`, which uploads the repository as-is and
deploys it. Nothing to build. To publish a change: edit, commit, `git push`, and wait a minute or two
for the "Deploy static content to Pages" run to finish under the repo's Actions tab.

A custom domain can be added later under Settings → Pages once one is purchased (the intake form says
none is owned yet).

## The contact form

`contact.html` posts to FormSubmit (`https://formsubmit.co/ajax/Michelle@aspirefitnessmn.com`), a free
service that forwards submissions to that inbox. The first time the live site submits a form, FormSubmit
emails Michelle@aspirefitnessmn.com a one-time activation link that must be clicked. If you prefer another
service (Netlify Forms, Formspree, a Google Form), change the form `action` in `contact.html`
and the fetch call in `assets/js/main.js`.

## Open items to confirm with Michelle before launch

1. **Series price.** The intake form says $156 for the four-workshop series; every flyer says $150
   ("save $30"). The site uses $150.
2. **Workshop 1 flyer** is labeled "Workshop 2 BUILD" on the flyer artwork itself. The site calls it
   Workshop 1, matching the series overview.
3. **Amazon links.** The intake gave two links in the order book, then journal:
   book https://a.co/d/0hr7mnFO, journal https://a.co/d/05hwmxIZ. Confirm each opens the right product.
4. **Client permission.** Testimonial names and quotes, the two before/after photos, the three attendee
   videos, and the group/event photos all show identifiable people. Confirm each person has agreed to
   appear on a public website.
5. **Event photo grouping.** The photo index notes that "EmpowHer workshop" vs "EmpowHer 2.0" photos
   were sorted by the order Michelle sent them, not by labels. Confirm the captions.
6. **Hours.** Intake says "M-F 4-6 (Sept–June)"; the site shows 4:00–6:00 pm. Saturday hours
   (11:30–2:00) don't overlap the 10:15 am Saturday cohort; confirm both are right.
7. **Spelling of EmpowHer.** The intake uses "EmpowHer"; the photo folders say "Empower". Site uses EmpowHer.
8. **Video captions.** The three testimonial videos have no transcript. Adding captions (and a one-line
   quote from each) would help accessibility and SEO.
9. **Map embed** on the Contact page uses a Google Maps iframe and needs a live internet connection to display.
10. **Domain and email.** Choose a domain (e.g. aspirefitnessmn.com) and consider a branded email address.

## Asset notes

- `assets/img/` photos were resized to 900–2000 px and re-compressed for the web. Originals remain in
  the shared Downloads folder.
- `assets/video/` MP4s were re-encoded from the original .mov files at 540x960, roughly 3–6 MB each.
- `assets/img/logo-mark.png` is a square crop of the supplied logo for the nav and favicon.
  The logo has a black background, which is why the header and footer are black.
