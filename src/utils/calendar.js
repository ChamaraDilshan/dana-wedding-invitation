import { EVENT, VENUE } from '../data/config.js'

// Calendar reminder for guests who RSVP "yes". Times come from EVENT.calendar
// in src/data/config.js, so editing the date there updates the reminder too.
const START = new Date(EVENT.calendar.start)
const END = new Date(EVENT.calendar.end)
const TITLE = EVENT.calendar.title

function description() {
  return [
    EVENT.calendar.note,
    `Venue: ${VENUE.name}, ${VENUE.area}`,
    `Invitation: ${window.location.origin}`,
  ]
    .filter(Boolean)
    .join('\n')
}

// 2027-01-29T03:30:00.000Z -> 20270129T033000Z
function toCalendarUtc(date) {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
}

function escapeIcs(text) {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\n/g, '\\n')
}

// ICS lines should be at most 75 characters; longer ones are folded.
function fold(line) {
  const parts = []
  let rest = line
  while (rest.length > 74) {
    parts.push(rest.slice(0, 74))
    rest = ' ' + rest.slice(74)
  }
  parts.push(rest)
  return parts.join('\r\n')
}

export function googleCalendarUrl() {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: TITLE,
    dates: `${toCalendarUtc(START)}/${toCalendarUtc(END)}`,
    details: description(),
    location: VENUE.address,
  })
  return `https://calendar.google.com/calendar/render?${params.toString()}`
}

// Downloads an .ics file for Apple Calendar, Outlook and most Android
// calendars, with reminders 1 day and 3 hours before.
export function downloadIcs() {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${EVENT.id}-${toCalendarUtc(START)}@wedding-invitation`,
    `DTSTAMP:${toCalendarUtc(new Date())}`,
    `DTSTART:${toCalendarUtc(START)}`,
    `DTEND:${toCalendarUtc(END)}`,
    `SUMMARY:${escapeIcs(TITLE)}`,
    `LOCATION:${escapeIcs(VENUE.address)}`,
    `DESCRIPTION:${escapeIcs(description())}`,
    'BEGIN:VALARM',
    'TRIGGER:-P1D',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeIcs(`${TITLE} is tomorrow`)}`,
    'END:VALARM',
    'BEGIN:VALARM',
    'TRIGGER:-PT3H',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeIcs(`${TITLE} starts in 3 hours`)}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ]

  const ics = lines.map(fold).join('\r\n') + '\r\n'
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `${EVENT.id}-invitation.ics`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
