export interface SocialLink {
  id: 'facebook' | 'instagram' | 'whatsapp';
  label: string;
  href: string;
  editableNote: string;
}

export const RESTAURANT_INFO = {
  name: 'AAHOT',
  category: 'Hamburger Restaurant / Fast Food',
  cityLabel: 'Colombo, Sri Lanka',
  addressLine1: '7 Mohideen Masjid Road,',
  addressLine2: 'Colombo 01000, Sri Lanka.',
  fullAddress: '7 Mohideen Masjid Road, Colombo 01000, Sri Lanka',
  phoneDisplay: '077 533 3163',
  phoneHref: 'tel:0775333163',
  plusCode: 'WVJ7+35 Colombo',
  priceRange: 'LKR 1–2,000 per person',
  services: ['Dine-in', 'Takeaway'] as const,
  googleRating: {
    score: '3.9',
    outOf: '5',
    reviewCount: 58,
    sourceLabel: 'Supplied business information',
    // Replace with the verified Google Business Profile URL when available
    profileUrl:
      'https://www.google.com/maps/search/?api=1&query=AAHOT+7+Mohideen+Masjid+Road+Colombo+01000+Sri+Lanka',
  },
  maps: {
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=WVJ7%2B35+Colombo,+Sri+Lanka',
    searchUrl:
      'https://www.google.com/maps/search/?api=1&query=WVJ7%2B35+Colombo',
    embedUrl:
      'https://maps.google.com/maps?q=7%20Mohideen%20Masjid%20Road,%20Colombo%2001000,%20Sri%20Lanka&t=&z=16&ie=UTF8&iwloc=&output=embed',
  },
  socialLinks: [
    {
      id: 'facebook',
      label: 'Facebook (Update link)',
      href: '#location',
      editableNote: 'Replace with official Facebook page URL',
    },
    {
      id: 'instagram',
      label: 'Instagram (Update link)',
      href: '#location',
      editableNote: 'Replace with official Instagram profile URL',
    },
    {
      id: 'whatsapp',
      label: 'Call or WhatsApp Enquiry',
      href: 'tel:0775333163',
      editableNote: 'Links directly to 077 533 3163',
    },
  ] satisfies SocialLink[],
};
