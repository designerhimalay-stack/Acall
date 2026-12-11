// Content for the product dashboard shown under the hero.
export const dashboard = {
  workspace: "Health Care Clinic",
  switchRole: "Switch Role",
  newAppointment: "New Appointment",
  title: "Overview",
  subtitle: "Health Care Clinic: activity in selected period",
  range: "Nov 09, 2026 - Dec 09, 2026",
  download: "Download Report",
  nav: [
    "Overview",
    "Conversations",
    "Outbound",
    "Calendar",
    "Appointments",
    "Patients",
    "Providers",
    "Services",
    "Service Categories",
    "Locations",
    "Specialties",
    "Staff",
    "AI Agents",
    "Agent Knowledge",
    "Integrations",
    "Settings",
    "Setup",
  ],
  stats: [
    {
      label: "Conversations",
      value: "5",
      note: "In selected period",
      detail: "Chat 3 · Voice 2 · Email 0",
    },
    { label: "Appointments", value: "10", note: "In selected period" },
    { label: "New Patients", value: "1", note: "In selected period" },
    { label: "Providers", value: "2", note: "Active providers" },
  ],
  channelsTitle: "Channels",
  channelsSub:
    "What's live for patients right now - open any channel to change settings.",
  plans: "Plan & limits",
  channels: [
    {
      key: "chat",
      title: "AI Chat",
      body: "Visitors can type to your bot in the embeddable widget",
      state: "Enabled",
    },
    {
      key: "phone",
      title: "AI Phone",
      body: "Inbound calls are answered by your AI voice agent",
      state: "Enabled",
    },
    {
      key: "outbound",
      title: "AI Outbound",
      body: "Outbound calls with your AI agent and phone number",
      state: "Enabled",
    },
    {
      key: "whatsapp",
      title: "AI WhatsApp",
      body: "Connect your WhatsApp Business account for text and voice",
      state: "Set up",
    },
    {
      key: "email",
      title: "AI Email",
      body: "Connect Microsoft, Google, or SMTP for replies by email",
      state: "Set up",
    },
  ],
  phoneLabel: "Published AI phone number",
  phoneNumber: "202-555-0142",
  copy: "Copy",
  manage: "Manage",
  whatsappLabel: "Connected AI WhatsApp number",
  whatsappBody:
    "No WhatsApp number connected yet. Connect in AI WhatsApp - then share it for patients to message or call your assistant.",
  bookingLabel: "Public booking page link",
  bookingBody:
    "Set up your booking page to get a shareable link. Configure in Providers",
  trendsTitle: "Trends",
  trendsSub:
    "Conversations, appointments and new patients per day - click legend to toggle lines",
  upcomingTitle: "Upcoming Appointments",
  upcomingSub: "Next scheduled appointments",
  upcoming: [
    {
      name: "Olivia Bennett",
      with: "Emily Carter",
      when: "Dec 10, 2026, 9:00 AM at Health Care Clinic - Main",
    },
    {
      name: "Marcus Hill",
      with: "Michael Reyes",
      when: "Dec 10, 2026, 10:30 AM at Health Care Clinic - Main",
    },
  ],
};

// Copy for the dashboard stage around the screen (photo card, call-me form, caption).
export const hero = {
  incoming: { label: "Incoming call", number: "(202) 555-0142" },
  callMe: {
    prompt: "Or call our live AI agent now. Enter your number:",
    placeholder: "Your number",
    button: "Call Me",
  },
  dashboardCaption:
    "What you see each morning: every call and chat already handled, and the people booked for today.",
};

// Copy at the centre of the glass sphere ring: two lines, four words, like the hero headline.
export const ring = {
  title: { lead: "Any business,", accent: "always answered." },
};

// Copy for the overnight timeline between the sphere ring and the dashboard. The events
// are the same people and numbers the dashboard shows, so the night "lands" in it.
export const handoff = {
  title: { lead: "Handled overnight.", accent: "Ready by morning." },
  lead: "Wake up to every call, chat and booking from the night, sorted in one dashboard.",
  // at: share of the timeline height where the event sits; minutes: clock time (from midnight).
  events: [
    {
      at: 0.16,
      minutes: 21 * 60 + 42,
      time: "9:42 PM",
      icon: "phone-call",
      title: "Call answered",
      body: "Olivia Bennett, new patient",
    },
    {
      at: 0.38,
      minutes: 21 * 60 + 46,
      time: "9:46 PM",
      icon: "calendar-check",
      title: "Booked with Emily Carter",
      body: "Dec 10, 9:00 AM",
    },
    {
      at: 0.6,
      minutes: 23 * 60 + 8,
      time: "11:08 PM",
      icon: "whatsapp",
      title: "Marcus Hill rescheduled",
      body: "Now 10:30 AM with Michael Reyes",
    },
    {
      at: 0.82,
      minutes: 30 * 60 + 55,
      time: "6:55 AM",
      icon: "sparkle",
      title: "Your morning is ready",
      body: "5 conversations · 10 appointments",
    },
  ],
  clock: { start: 21 * 60 + 30, end: 31 * 60 },
} as const;
