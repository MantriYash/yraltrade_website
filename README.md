# YRAL Trade website

Static HTML/CSS/JS website for GitHub Pages. No backend, login, database, bill upload or server-side form storage.

## Add your company logo
The official logo supplied by YRAL Trade is installed as `assets/yral-trade-logo.webp` and used in the header and footer. The solar PV module image is stored locally as `assets/solar-pv-module.png`, so it does not depend on an external image host.

## Project media already added
The `media/projects/Ajmer/750kW-Ground-Mounted-Solar-Project/` folder contains two project-site photographs and one progress video supplied by YRAL Trade. Confirmed details supplied by the company: Ajmer district, Rajasthan; 750 kW; status: about to complete.

The three gallery entries in `projects.json` now identify the 750 kW project in Ajmer district as “About to complete”. Update the status and duration when commissioning is complete and the final timeline is known.

## Add project gallery photos and videos
Create one folder per project under `media/projects/<Location>/<Project-Name>/` and put photos/videos there. Then edit `projects.json` and add one object per project:

```json
{
  "title": "Commercial rooftop solar project",
  "location": "Ajmer, Rajasthan",
  "capacityKw": 125,
  "duration": "45 days",
  "description": "Short factual description of the project.",
  "media": "media/projects/Ajmer/Hotel-Project/site-photo.jpg",
  "type": "image"
}
```

For a video, set `type` to `video` and use an `.mp4` path. To show several images/videos for one project, add multiple project entries with the same title/location/capacity and different media paths. The gallery filters by location and capacity. Do not leave `placeholder: true` on real projects.

**Important:** Static GitHub Pages cannot automatically scan folders. The `projects.json` manifest is the small index that tells the website which media to display. You do not need a backend.

## Founder
Add an approved founder portrait to `media/founder/` and update the Founder section in `index.html` when the final introduction text is ready.

## Enquiry form
The form creates a WhatsApp message to the number currently listed in the site. It does not store or send information to a website server. Confirm the contact number and email before publishing.

## Search engines
- `robots.txt` points crawlers to `sitemap.xml`.
- `sitemap.xml` includes the homepage.
- `llms.txt` provides a short factual site description for AI crawlers.
- Open Graph and Twitter card metadata are in `index.html`.
- Google Search Console and Bing Webmaster setup steps are in their respective README files. Actual ownership verification requires your DNS account or verification token.

## Deploy with GitHub Pages
1. Create a GitHub repository and upload the contents of this folder (not the parent folder).
2. Open Settings → Pages.
3. Select Deploy from a branch, choose `main` and `/ (root)`, then Save.
4. Add `yraltrade.com` as the custom domain in Pages and configure the DNS records at your domain registrar.
5. Enable HTTPS after DNS is verified.

## Important before launch
- Add founder-approved portrait and biography.
- Confirm phone/email spelling and contact details.
- Confirm current RERC/DISCOM rules and obtain professional review of all VNM/GNM claims. No guaranteed savings or eligibility is promised.
- The PV module learning section uses a locally stored product image. The hero image uses the supplied Ajmer project photograph, so these images remain visible even when third-party image hosts are unavailable.
