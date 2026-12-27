/**
 * Verified Company Information extracted from SUBBIAH FURNITURE MAIN WEBSITE.zip
 * Never fabricate awards, history, or testimonials.
 */
export const COMPANY_INFO = {
  brandName: 'Subbiah Interiors',
  legacyName: 'Subbiah Furniture',
  founderName: 'A.S. Murugan',
  founderBio:
    'He is the founder of Subbiah Furniture, with over 38 years of experience in the wooden furniture industry. He is passionate about creating high-quality, handcrafted furniture that brings beauty and comfort to homes and offices. His expertise lies in working with a variety of woods, creating custom designs, and delivering furniture that blends tradition and innovation.',
  address: 'Nazareth Road, Jay Mahal Opposite, Meignanapuram, Thoothukudi - 628210',
  phone: '+91 9442323108',
  phoneHref: 'tel:+919442323108',
  email: 'subbiahfurniture2005@gmail.com',
  emailHref: 'mailto:subbiahfurniture2005@gmail.com',
  instagramHandle: '@subbiah_furniture',
  instagramUrl: 'https://www.instagram.com/subbiah_furniture?igsh=NHR6eWZ1NGcwNGth',
  hours: 'Monday – Saturday: 09:00 AM – 10:00 PM',
  stats: [
    { value: '38+', label: 'Years Experience' },
    { value: '10,000+', label: 'Satisfied Clients' },
    { value: '10,000+', label: 'Completed Projects' },
  ],
  logoUrl: '/assets/company/logo-removebg-preview.png',
  founderImageUrl: '/assets/company/founder.jpg',
  craftsmanshipHighlights: [
    {
      title: 'Premium Venga Wood Beds',
      description: 'Bed manufactured using premium Venga wood.',
      imageUrl: '/assets/interiors/luxury-bedroom.jpg',
    },
    {
      title: 'Modern Plywood & Mica Cupboards',
      description: 'Modern cupboard crafted with plywood and mica.',
      imageUrl: '/assets/interiors/custom-wardrobe.jpg',
    },
    {
      title: 'Intricate Teak Wood Temple Saparam',
      description: 'Temple saparam intricately designed with teak wood.',
      imageUrl: '/assets/interiors/pooja-sanctuary.jpg',
    },
  ],
} as const;
