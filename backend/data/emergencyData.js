// Static emergency information. No AI is used here on purpose.
// IMPORTANT: verify every number on https://railmadad.indianrailways.gov.in before launch.

export const contacts = [
  { number: '112', label: 'National Emergency', desc: 'Police, fire and ambulance through one number', primary: true },
  { number: '139', label: 'Railway Helpline', desc: 'Railway enquiry, complaints and help', primary: true },
  { number: '100', label: 'Police', desc: 'For theft, robbery and any crime' },
  { number: '108', label: 'Ambulance', desc: 'Emergency medical help' },
  { number: '102', label: 'Ambulance (Health)', desc: 'Patient transport and medical help' },
  { number: '1091', label: 'Women Helpline', desc: 'Help for women in danger or distress' },
  { number: '1098', label: 'Childline', desc: 'Help for a child in danger' },
]

export const situations = [
  {
    id: 'theft',
    icon: '🎒',
    title: 'Theft or robbery',
    steps: [
      'Stay safe first. Do not chase or fight the thief.',
      'Tell the TTE, guard or any railway staff on the train right away.',
      'Call 139 or 112 and give your coach, seat and the next station.',
      'File a complaint at the nearest railway police (GRP/RPF) post or any police station.',
      'Keep your ticket, it helps in the complaint.',
    ],
  },
  {
    id: 'medical',
    icon: '🩺',
    title: 'Medical emergency',
    steps: [
      'Call 108 (ambulance) or 112 at once.',
      'Tell the TTE or guard, they can inform the next station.',
      'Call 139 and share the coach, seat and train number.',
      'Ask other passengers for help, a doctor may be on board.',
      'Do not move a badly injured person unless it is unsafe to stay.',
    ],
  },
  {
    id: 'women-safety',
    icon: '🛡️',
    title: 'Women safety',
    steps: [
      'Call 112 or the Women Helpline 1091.',
      'Move near other passengers, the TTE or the guard.',
      'Call 139 and share your coach and seat number.',
      'Tell a trusted person your location by phone or message.',
      'Report at the nearest railway police (GRP/RPF) post.',
    ],
  },
  {
    id: 'harassment',
    icon: '🚫',
    title: 'Harassment',
    steps: [
      'Move away and sit near other passengers or railway staff.',
      'Tell the TTE or guard what happened.',
      'Call 139 or 112. For women, 1091 can also help.',
      'Note down the time, coach, seat and what you remember.',
      'File a written complaint through Rail Madad or with the railway police.',
    ],
  },
]

export const channels = [
  {
    label: 'Rail Madad (complaints and help)',
    url: 'https://railmadad.indianrailways.gov.in',
    desc: 'Official portal of Indian Railways for complaints and suggestions',
  },
]

export const note =
  'Numbers can change. Always confirm on the official Indian Railways website. In danger, call 112 first.'