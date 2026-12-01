/**
 * wedding-data.js — Customer-facing editable data layer for Sravani & Guna Shekar
 * Edit this file to update couple names, dates, events, itinerary, venue, blessing, and contacts.
 */

window.WEDDING_DATA = {
  couple: {
    bride: "Chi. La. Sow. Sravani, M.Sc. (UK)",
    brideShort: "Sravani",
    groom: "Chi. Guna Shekar, M.Sc. Mechatronics (UK)",
    groomShort: "Guna Shekar",
    hashtag: "#SravaniWedsGuna",
  },

  invite: {
    kicker: "Srirasthu · Shubhamasthu · Avighnamasthu",
    line: "We solicit your gracious presence with family and friends on the auspicious occasion of the marriage of our only daughter",
  },

  event: {
    title: "Sumuhurtham",
    startsAt: "2026-12-03T10:51:00+05:30",
    endsAt: "2026-12-03T13:00:00+05:30",
    dateLabel: "03 . 12 . 2026",
    dayLabel: "Thursday",
    timeLabel: "10:51 AM",
    note: '"Uttara Nakshatram, Makara Lagnam"',
  },

  venue: {
    name: "RUDRA Convention",
    address: "Korremula Road, Narapally, Hyderabad",
    mapsQuery: "RUDRA CONVENTION, near kousalya enclave, opposite HP petrol pump, Korremula, Hyderabad, Majarguda, Telangana 500088",
    mapsUrl: "https://maps.app.goo.gl/XtYvDXSbVJekkPwC8?g_st=aw",
    lat: 17.4106,
    lng: 78.6413,
  },

  story: [
    {
      year: "Bride & Groom",
      title: "SRAVANI & GUNA SHEKAR",
      text: "Chi. La. Sow. Sravani, M.Sc. (UK) with Chi. Guna Shekar, M.Sc. Mechatronics (UK) (Eldest S/o. Late Sri Govindu Srinivasulu & Smt. Sarala, R/o. Wanaparthy Town).",
      image: "story-1",
    },
    {
      year: "03 December · 10:51 AM",
      title: "SUMUHURTHAM",
      text: 'Thursday, 3rd December 2026 at 10:51 AM ("Uttara Nakshatram, Makara Lagnam") at RUDRA Convention, Korremula Road, Narapally, Hyderabad.',
      image: "story-2",
    },
    {
      year: "06 December · 11:30 AM",
      title: "SRI SATYANARAYANA SWAMY VRATHAM",
      text: "Sunday, 6th December 2026 at 11:30 AM at Our Residence, Shanthi Nagar, Uppal, Hyderabad.",
      image: "story-3",
    },
  ],

  blessing: {
    line: "Srirasthu · Shubhamasthu · Avighnamasthu",
    translation: "We solicit your gracious presence and blessings with family and friends on this auspicious occasion.",
    source: "Smt. & Sri Konda Lakshmi - Prakash",
  },

  footer: {
    families: `Invited by:\nSmt. & Sri Konda Lakshmi - Prakash\n\nWith best compliments from:\nSmt. & Sri Konda Kalavathi - Veeresham, Konda Umarani - Sudhakar, Konda Ravalika - Sravan Kumar, Late Alampally Sriramulu, Sirinomula Papaiah, Ramini Anjaiah, Emmadi Anjaneyulu, Emmadi Dasharath, Arram Ramulu, Uppagalla Narsingam, Gande Niranjan, Gorinta Ramulu, Near & Dear`,
    contacts: [],
  },

  images: {
    heroArch: "./editable/assets/hero-arch.webp",
    gatePanel: "./editable/assets/gate-panel.webp",
    mapPreview: "./editable/assets/map-preview.webp",
    footerFloral: "./editable/assets/footer-floral.webp",
    story1: "./editable/assets/story-1.webp",
    story2: "./editable/assets/story-2.webp",
    story3: "./editable/assets/story-3.webp",
  },
};
