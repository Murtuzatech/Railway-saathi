// Static help guides for special assistance. No AI is used here on purpose.
// IMPORTANT: concession rules and facilities change. Confirm everything on the
// official Indian Railways / IRCTC websites before showing this to real users.

export const helpline = {
  number: '139',
  label: 'Railway Helpline',
  desc: 'Ask for help, facilities and enquiry',
}

export const categories = [
  {
    id: 'senior-citizen',
    icon: '🧓',
    title: 'Senior citizen help',
    summary: 'Easier travel for elderly passengers',
    steps: [
      'Plan to reach the station early, so you are not in a hurry.',
      'Ask at the station enquiry counter about help for elderly passengers.',
      'Keep your ticket and a valid ID card with you.',
      'Concessions, if any, depend on current rules. Confirm them on the official IRCTC website before booking.',
      'Tell the TTE or railway staff on the train if you need help during the journey.',
    ],
  },
  {
    id: 'divyangjan',
    icon: '♿',
    title: 'Divyangjan (disabled passenger) help',
    summary: 'Facilities and help for passengers with disabilities',
    steps: [
      'Ask at the station enquiry counter or station master office about help available at your station.',
      'Call 139 before your journey to ask about facilities for your needs.',
      'Carry your disability certificate or ID if you plan to claim any facility.',
      'Facilities and concessions depend on current rules. Confirm them on the official IRCTC website.',
      'Tell the TTE or guard on the train if you need help getting on or off.',
    ],
  },
  {
    id: 'wheelchair',
    icon: '🦽',
    title: 'Wheelchair help',
    summary: 'Asking for wheelchair support at a station',
    steps: [
      'Contact the station enquiry counter or station master office in advance, if possible.',
      'Call 139 to ask how to request a wheelchair at your station.',
      'Reach the station early, because arranging help can take time.',
      'Availability differs from station to station, so confirm before you travel.',
    ],
  },
  {
    id: 'porter',
    icon: '🧳',
    title: 'Porter (coolie) help',
    summary: 'Getting luggage help at the station',
    steps: [
      'Look for porters in uniform with a badge at the station.',
      'Ask the enquiry counter or railway staff for the official porter rates.',
      'Agree on the rate before you hand over your luggage.',
      'Keep an eye on your luggage and take the porter\'s badge number if you can.',
      'If a porter overcharges, complain through Rail Madad or call 139.',
    ],
  },
  {
    id: 'first-time',
    icon: '🧭',
    title: 'First-time traveller guide',
    summary: 'Simple steps for a first train journey',
    steps: [
      'Keep your ticket and a valid photo ID ready.',
      'Reach the station at least an hour early.',
      'Look at the station display boards or ask the enquiry counter for your platform.',
      'Check your coach number, then your seat or berth.',
      'Do not share your luggage or tickets with strangers.',
      'In trouble, tell the TTE, a railway staff member or call 139.',
    ],
  },
]

export const note =
  'Rules and facilities can change. Always confirm on the official Indian Railways or IRCTC website, or call 139.'