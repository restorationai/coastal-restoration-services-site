// Brand config — hydrated at scaffold time by build_site.py from
// plan-input.json and the client record. All {{TOKENS}} are replaced
// by the scaffold step; this file should not be hand-edited after that.

export const brand = {
  slug: "coastal-restoration-services",
  displayName: "Coastal Restoration",
  shortName: "Coastal Restoration",
  legalName: "Coastal Restoration Services Inc",
  // Registered DBA / trade name — filled by rename_site_sync.py the moment
  // the state approves the client's DBA filing (empty until then). When set,
  // the footer carries the "[legal] doing business as [DBA]" line and schema
  // declares it as the business name, so Google/BrightLocal find the new
  // name corroborated on the site before and during the GBP rename.
  dbaName: "Coastal Restoration - 24/7 Emergency Plumbing, Water Damage Restoration & Mold Remediation",
  // THE BUSINESS NAME every name block prints (Santino 2026-12-06,
  // scripts/site_name_match.py): Google's public name for the main profile,
  // or the full new name once the rename switched the site. Read through
  // src/lib/siteName.ts googleNameOr(). Empty = each block's older field.
  googleName: "Coastal Restoration - 24/7 Emergency Plumbing, Water Damage Restoration & Mold Remediation",
  // Brand name as text beside the header logo (Santino 2026-11-21): set
  // ONLY by the rename flow (header_name_rollout.py) from the Citations
  // Building stage on. false = logo only.
  headerName: true,
  domain: "callcrs.com",
  canonicalUrl: "https://callcrs.com",
  phone: "(805) 345-7440",
  phoneRaw: "+18053457440",
  hideMobileHeaderCall: false,
  // Sitewide call-tracking number (2026-08-24). When BOTH fields are set,
  // a tiny inline script in BaseLayout swaps every visible phone mention
  // and tel: link to this number AFTER the page renders. The HTML source,
  // the JSON-LD in schema.ts, and anything crawlers/citation-checkers read
  // keep the canonical NAP number above — humans dial the tracked line,
  // Google sees consistent NAP. Empty = feature off (default at scaffold;
  // filled by the call-tracking provisioning step).
  trackingPhone: "(805) 590-9385",
  trackingPhoneRaw: "+18055909385",
  email: "tony@callcrs.com",
  hours: "24/7",
  // AVAILABILITY 24/7 (Santino 2026-11-21, scripts/availability.py): calls are
  // answered 24/7 (the AI receptionist), every trade, default true; false only
  // when the client said not to. Separate from the emergency-SERVICE rule
  // (emergency_policy.py, the `hours` gate above). openingHoursSpec = the
  // schema hours (scripts/schema_hours.py): 24/7 when available, else the
  // real Google hours, else none.
  available247: true,
  openingHoursSpec: [{"days": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], "opens": "00:00", "closes": "23:59"}] as { days: string[]; opens: string; closes: string }[],
  foundedYear: "",
  primaryCity: "Santa Maria",
  primaryState: "CA",
  // SERVICE REGION (Santino 2026-11-19): multi-metro clients name the region
  // on every region-wide surface (see src/lib/region.ts); city pages and the
  // address/NAP keep the city. Empty = one-metro client, city wording.
  serviceRegion: "Santa Maria, CA & the Central Coast",
  serviceRegionDetail: "Orcutt, Nipomo, Lompoc, Arroyo Grande, Pismo Beach, San Luis Obispo, Solvang",
  // primaryCity/primaryState = the #1 MARKETING city (headlines, coverage
  // copy). addressCity/addressState = where the business PHYSICALLY is.
  // They are usually the same and often diverge (DISS: Farrell PA office,
  // Youngstown OH target) — only the address pair may go in a PostalAddress.
  addressCity: "Santa Maria",
  addressState: "CA",
  streetAddress: "217 E Fesler St",
  postalCode: "93454",
  lat: "34.9531295",
  lng: "-120.435857",
  placeId: "ChIJgb6Gdhxh4wYRjbzm6ELYT38",
  googleCid: "",
  imagesBase: "https://images.callcrs.com",
  googleMapsApiKey: "",
  // Analytics — set post-scaffold (scripts/analytics_set.py / create_ga4.py); no-op if empty
  ga4MeasurementId: "G-VHZE6NYBPE",
  clarityProjectId: "zlbhknc2sk",
  logoUrl: "/images/logo.webp",
  licenseNumbers: ["11245226"] as string[],
  licenseAuthority: "",
  // State license-verification page — the footer links the license number here.
  licenseLookupUrl: "https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/CheckLicense.aspx",
  licenseType: "",
  // Operator-confirmed "licensed & insured" attestation from plan-input.json —
  // lets the TrustStrip show the badge before a license number is on file.
  licensedInsuredAttested: false as boolean,
  certifications: ["IICRC Certified Firm", "WRT (Water Damage Restoration Technician)", "ASD (Applied Structural Drying)"] as string[],
  trustBadges: [] as string[],
  jobPhotos: ["https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785186518304/job-photos/posted/gbp-AF1QipO-eK5msczUSrTG9RmecLmyP36T7o41NBpPZrE5.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785186518304/job-photos/posted/gbp-AF1QipP7RLEOYjSY2OBpuq8K6Bieigd16VqibG7sRMhd.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785186518304/job-photos/posted/gbp-AF1QipP_FW-3ZoGUmn7Snk1viIljUoseZcdhUb71si2o.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785186518304/job-photos/posted/gbp-AF1QipPsp-JANTUcRHKBDT6sOnqAH854m5_uWL3VUv2j.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785186518304/job-photos/posted/gbp-AF1QipN-fodws207yL38BXY2poxpDRCrpcCnEhCm4vWU.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785186518304/job-photos/posted/gbp-AF1QipNunqsj9_nv6riFhpIWhq4zt03ReWziOg3OQy9M.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785186518304/job-photos/posted/gbp-AF1QipMsOy_WVSCFi18RiFeFz0xZQbjzE7woptFp55VS.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785186518304/job-photos/posted/gbp-AF1QipONjwS_avF8LRmSj4KHvslOaWxQPyrtWZ8DMkLC.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785186518304/job-photos/posted/gbp-AF1QipNB8POY3qxKsUbSuvuxSNngmqi3d9J554M2WdS4.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785186518304/job-photos/posted/r1795130870_sms-1786730070515-c120e78b.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785186518304/job-photos/posted/r1795042250_sms-1786730070515-6da86e87.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785186518304/job-photos/posted/r1792401627_sms-1786730070515-5b846818.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785186518304/job-photos/posted/r1794876617_sms-1786730070515-5a919436.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785186518304/job-photos/posted/r1794282852_sms-1786730070515-ad788fc3.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785186518304/job-photos/posted/r1794282826_sms-1786730070515-dc15cce7.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785186518304/job-photos/posted/r1793220283_sms-1786730070515-a6c7c13d.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785186518304/job-photos/posted/r1793038859_gbp-AF1QipPmfpWRhdISuOG5BDXXMLlvjnqZYw6XhFtnlKG3.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785186518304/job-photos/posted/r1792007772_gbp-AF1QipMb_EdOYXekeii4MXaIhcOkuJgQ1jy86BISqXR_.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785186518304/job-photos/posted/r1794522538_gbp-AF1QipPKGrufkhlhQjCpwlX98UCNTvbHGvUW2t_-Ly-5.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785186518304/job-photos/posted/r1793828536_gbp-AF1QipOnXSszQv-yfwaw2B8SC80odxHW-pDYXl2uFPtq.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785186518304/job-photos/posted/r1793648139_gbp-AF1QipP7gvY7xmK4gfjbD2mj-hyP7lQaziuIEUFXmQdw.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785186518304/job-photos/posted/r1792612013_gbp-AF1QipPmW3ZJ7SGLdxBjUQT0yOnWQf1Dg9D_3ZMNOuYi.jpg"] as string[],
  sameAsUrls: ["https://facebook.com/JustCallCRS", "https://www.instagram.com/coastalrestorationca/", "https://www.facebook.com/p/Coastal-Restoration-Group-100067035034261/", "https://maps.google.com/maps?cid=9173788747863866509", "https://www.bing.com/maps?ss=ypid.YN63B35A1F1F185968", "https://homeguide.com/ca/santa-maria/water-damage-restoration/coastal-restoration---24-7-emergency-plumbing--water-damage-restoration---mold-remediation-SiydRs-uS"] as string[],
  credentials: [{"name": "Contractor License", "kind": "license", "number": "11245226", "state": "CA", "url": "https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/CheckLicense.aspx", "holder": "company"}, {"name": "IICRC Certified Firm", "kind": "certification", "authority": "IICRC", "holder": "company"}, {"name": "WRT (Water Damage Restoration Technician)", "kind": "certification", "holder": "company"}, {"name": "ASD (Applied Structural Drying)", "kind": "certification", "holder": "company"}] as { name: string; kind: string; number?: string; authority?: string; url?: string; since?: string; state?: string; holder?: string; course?: string }[],
  credentialsLine: [{"text": "Licensed in CA (#11245226)"}, {"text": "IICRC Certified Firm"}, {"text": "WRT (Water Damage Restoration Technician)"}, {"text": "ASD (Applied Structural Drying)"}] as { text: string; url?: string }[],
  // GBP rating fields — synced from the live Google Business Profile by
  // scripts/sync_brand_reviews.py; never hand-edited (real ratings only).
  gbpRatingValue: "5.0",
  gbpReviewCount: "32",
  gbpReviews: [
    { author: "Ahmed", rating: 5, text: "Super patient and super clear about what to do while waiting for help with water damage, highly recommend this crew", when: "November 2026" },
    { author: "Robert", rating: 5, text: "Learned from Coastal Restoration Services that regular cleaning doesn't get rid of all the fine dust after construction. Excellent advice, quality team.", when: "November 2026" },
    { author: "Michael", rating: 5, text: "Helped me understand easy to work with", when: "October 2026" },
    { author: "George", rating: 5, text: "Yes i highly recommend. Coastal rushed to the scene on the weekend and promptly provided valued feedback. We were able to move forward with our situation forthwith. Very satisfied with outcome.", when: "July 2026" },
    { author: "Al", rating: 5, text: "We were very satisfied with the work they did. You would never know that we had a mold problem or that the lower 2 feet of our walls surrounding the refrigerator were replaced.", when: "July 2026" },
    { author: "Alejandra", rating: 5, text: "Speedy work and very well done. Flexible with scheduling days and left very happy with the service. Recommend.", when: "July 2026" },
  ] as { author: string; rating: number; text: string; when: string }[],
  tagline: "24/7 restoration services in Santa Maria, CA.",
  ctaLabel: "24/7 Emergency Line",
  // Vertical trade-identity copy — resolved at scaffold time from
  // templates/{vertical}/vertical-tokens.json (see scripts/verticals.py).
  // Components must use these instead of hardcoding a trade phrase.
  // vertical gates layout too: restoration is call-first, so the homepage
  // hero renders NO estimate form there (Santino 2026-09-11).
  vertical: "restoration",
  tradeNoun: "restoration",
  specialistPhrase: "Damage Restoration Specialists",
  announcementSuffix: "24/7 Emergency Response",
  homeAboutBlurb: "Coastal Restoration serves Santa Maria and the surrounding CA area with full-service damage restoration. From emergency water extraction, structural drying, and mold remediation to fire and smoke cleanup, sewage removal, and crawl space encapsulation, our technicians handle it all, and we answer the phone 24/7, so help is on the way the moment something goes wrong.",
} as const;

export const entityId = `${brand.canonicalUrl}/#identity`;
