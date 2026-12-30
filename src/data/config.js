// ---------------------------------------------------------------------------
// One codebase, two websites.
//   npm run dev:wedding      / npm run build:wedding       -> Wedding site
//   npm run dev:homecoming   / npm run build:homecoming    -> Homecoming site
// The mode picks VITE_EVENT from .env.wedding / .env.homecoming.
// Everything you might want to edit is in this file.
// ---------------------------------------------------------------------------

// Paste the Web App URL from your Google Apps Script deployment (same URL for
// both sites: the script tells the two RSVP sheets apart using the event id).
export const APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbwD5dN7JhMGjLoWT3A5KgpZgA79HnijaKYEt0qliQfz9GR4n--4J1jB19XpJvTlC11r7w/exec'

// Optional: must match SHARED_SECRET in apps-script/Code.gs. Leave blank to skip.
export const RSVP_SECRET = ''

// Background music (put the MP3 in /public).
export const MUSIC_SRC = '/music.mp3'

// Names, in the order each printed card shows them.
const PARENTS = {
  groom: { who: 'Dananjaya', line: 'Loving son of', parents: 'Mr & Mrs. Wijegunawardhana' },
  bride: { who: 'Bhagya', line: 'Loving daughter of', parents: 'Mr & Mrs. Kithsiri' },
}

const QUOTE =
  'With joy in our hearts, we invite you to share in the celebration of our new journey together.'

const EVENTS = {
  // -------------------------------------------------------------------------
  // WEDDING: Friday 29 January 2027 (gold mandala + Kandyan dancers theme)
  // -------------------------------------------------------------------------
  wedding: {
    id: 'wedding', // also the name used in the Google Sheet
    label: 'Wedding',
    art: 'mandala', // mandala | calla
    dateStyle: 'inline', // inline | stacked
    colors: {
      paper: '255 253 248',
      ink: '28 22 18',
      primary: '154 106 20', // dark gold: buttons, small coloured text
      accent: '188 139 40', // gold: script names, numbers
      gold: '201 150 47', // ornaments and borders
    },

    couple: { name1: 'Bhagya', name2: 'Dananjaya' },
    inviteLines: ['Request the honour of your presence', 'to celebrate our wedding'],
    families: [PARENTS.bride, PARENTS.groom],
    quote: QUOTE,

    // Countdown target: when the Poruwa ceremony begins (Sri Lanka time)
    countdownISO: '2027-01-29T10:18:00+05:30',

    venue: {
      name: 'Hotel Suneragira',
      area: 'Nikaweratiya',
      address: 'Hotel Suneragira, Nikaweratiya, Sri Lanka', // used for the map
    },
    timeLine: 'From 9.00 A.M. to 4.00 P.M.',
    timeNote: 'Poruwa ceremony 10.18 A.M.',
    agenda: [
      {
        title: 'Wedding',
        date: 'Friday, January 29, 2027',
        timeRange: 'From 9.00 A.M. to 4.00 P.M.',
        note: 'Poruwa ceremony at 10.18 A.M.',
        location: 'Hotel Suneragira, Nikaweratiya',
      },
    ],
    rsvpPhones: ['076 6455977', '071 565 2659'],

    // Calendar reminder for guests who RSVP "yes"
    calendar: {
      title: "Bhagya & Dananjaya's Wedding",
      start: '2027-01-29T09:00:00+05:30',
      end: '2027-01-29T16:00:00+05:30',
      note: 'Poruwa ceremony at 10.18 A.M.',
    },

    // Three photos in /public/photos. Swap which one is used where.
    photos: {
      hero: '/photos/photo-1.jpg', // landing image (left on desktop, top on mobile)
      family: '/photos/photo-2.jpg', // framed portrait in the families section
      banner: '/photos/photo-3.jpg', // wide banner above the RSVP form
    },
    introVideo: '/intro-wedding.mp4', // optional; a themed screen shows if missing
    closing: 'With love, Bhagya & Dananjaya',
  },

  // -------------------------------------------------------------------------
  // HOMECOMING: Wednesday 3 February 2027 (burgundy calla lily theme)
  // -------------------------------------------------------------------------
  homecoming: {
    id: 'homecoming',
    label: 'Homecoming',
    art: 'calla',
    dateStyle: 'stacked',
    colors: {
      paper: '255 254 252',
      ink: '28 20 20',
      primary: '122 18 48', // burgundy: buttons, small coloured text
      accent: '192 134 43', // gold: script names, numbers
      gold: '200 146 58',
    },

    couple: { name1: 'Dananjaya', name2: 'Bhagya' },
    inviteLines: ['Request the honour of your presence', 'to celebrate our homecoming'],
    families: [PARENTS.groom, PARENTS.bride],
    quote: QUOTE,

    countdownISO: '2027-02-03T09:30:00+05:30',

    venue: {
      name: 'Sleek Camellia',
      area: 'Kegalle',
      address: 'Sleek Camellia, Kegalle, Sri Lanka',
    },
    timeLine: 'From 9.30 A.M. to 4.30 P.M.',
    timeNote: '',
    agenda: [
      {
        title: 'Homecoming',
        date: 'Wednesday, February 3, 2027',
        timeRange: 'From 9.30 A.M. to 4.30 P.M.',
        note: '',
        location: 'Sleek Camellia, Kegalle',
      },
    ],
    rsvpPhones: ['076 999 5475'],

    calendar: {
      title: "Dananjaya & Bhagya's Homecoming",
      start: '2027-02-03T09:30:00+05:30',
      end: '2027-02-03T16:30:00+05:30',
      note: '',
    },

    // Same three photos, used in a different order so the two sites feel distinct.
    photos: {
      hero: '/photos/photo-2.jpg',
      family: '/photos/photo-3.jpg',
      banner: '/photos/photo-1.jpg',
    },
    introVideo: '/intro-homecoming.mp4',
    closing: 'With love, Dananjaya & Bhagya',
  },
}

export const EVENT = EVENTS[import.meta.env.VITE_EVENT] || EVENTS.wedding

// Convenience exports used by the components
export const COUPLE = {
  ...EVENT.couple,
  weddingDateISO: EVENT.countdownISO,
  photo: EVENT.photos.hero,
}
export const VENUE = EVENT.venue
