/**
 * Central Brand Configuration — Khel Ko Kura
 * -------------------------------------------
 * Update creator portrait, support link, sponsorship email, or milestones here.
 * Empty social URLs are hidden automatically so no fake links appear.
 */
export interface SocialLink {
  id: 'youtube' | 'instagram' | 'facebook' | 'tiktok' | 'x';
  label: string;
  url: string;
}

export interface Milestone {
  dateLabel: string;
  shortValue: string;
  value: string;
  title: string;
  description: string;
  status: 'achieved' | 'upcoming';
}

export interface SponsorPlacement {
  id: 'opening' | 'mid';
  badge: string;
  title: string;
  timingLabel: string;
  description: string;
  highlights: string[];
  timelineStartPct: number;
  timelineWidthPct: number;
  subject: string;
}

export const BRAND_CONFIG = {
  name: 'KHEL KO KURA',
  displayName: 'Khel Ko Kura',
  founder: 'Sagar Basnet',
  category: 'Nepali Sports Media & YouTube Content Creation',
  tagline: 'Representing Every True Sports Fan.',
  heroQuote:
    'From every boundary to every big moment, we stand together for the sports we love. Our passion, our community, our Nepal.',
  designPhilosophy: 'Created by a Nepali sports fan, for every true Nepali sports fan.',
  shortDescription: 'KHEL KO KURA IS A YOUTUBE CHANNEL BASED ON NEPALI SPORTS.',
  philosophy: 'Just like I am representing every true sports fan.',
  email: 'contactkhelkokura@gmail.com',
  whatsappNumber: '+9779818341175',
  whatsappNumberDisplay: '+977 9818341175',
  whatsappUrl: 'https://wa.me/9779818341175',
  gmailComposeUrl: 'https://mail.google.com/mail/?view=cm&fs=1&to=contactkhelkokura@gmail.com',

  /**
   * Verified Kamaucha Nepali creator support page for Khel Ko Kura (@kaji_ji).
   * Please confirm with the owner before launch; update this single line if needed.
   */
  kamauchaSupportUrl: 'https://www.kamauchanepali.com/tip/kaji_ji/',

  /**
   * Official photograph of Sagar Basnet (creator & founder).
   */
  creatorPortraitUrl: '/brand/profilepic.jpg',
  aboutImageUrl: '/images/cricket-hero.jpg',

  socialLinks: [
    {
      id: 'youtube',
      label: 'YouTube',
      url: 'https://www.youtube.com/@Khelkokura',
    },
    { id: 'facebook', label: 'Facebook', url: '' },
    { id: 'instagram', label: 'Instagram', url: '' },
    { id: 'tiktok', label: 'TikTok', url: '' },
    { id: 'x', label: 'X', url: '' },
  ] as SocialLink[],

  /**
   * Verified milestones only. Do not invent a date for 100,000.
   */
  milestones: [
    {
      dateLabel: 'May 24, 2024',
      shortValue: '25K',
      value: '25,000',
      title: '25,000 Subscribers',
      description: 'First major milestone built through honest Nepali sports conversations.',
      status: 'achieved',
    },
    {
      dateLabel: 'September 28, 2025',
      shortValue: '50K',
      value: '50,000',
      title: '50,000 Subscribers',
      description: 'A growing community of passionate fans across cricket and Nepali sports.',
      status: 'achieved',
    },
    {
      dateLabel: 'The Next Chapter',
      shortValue: '100K',
      value: '100,000',
      title: 'Coming Soon',
      description: 'On the road ahead together — Jay Khel, Jay Nepal.',
      status: 'upcoming',
    },
  ] as Milestone[],

  aboutPillars: [
    {
      title: 'Brand Story',
      body: 'Built from a genuine love for sports and a commitment to give every true Nepali sports fan an honest, relatable voice.',
    },
    {
      title: 'Main Focus',
      body: 'Nepali sports coverage led by cricket — timely news, match discussions, opinions, analysis, and live watchalongs.',
    },
    {
      title: 'Vision',
      body: 'To grow into a trusted, professional sports media brand while staying true to the passion of the everyday fan.',
    },
    {
      title: 'Community First',
      body: 'More than a YouTube channel, Khel Ko Kura is a shared space where fans celebrate victories, debate moments, and belong.',
    },
  ],

  /**
   * Two video sponsorship placements — intentionally no invented prices or reach guarantees.
   */
  sponsorPlacements: [
    {
      id: 'opening',
      badge: 'Option 1',
      title: 'Opening Video Sponsorship',
      timingLabel: 'Near the start of the video',
      description:
        'Brand placement near the beginning of a Khel Ko Kura video. Sponsors receive opening-segment visibility and brand recognition as viewers tune in.',
      highlights: [
        'Opening-segment brand mention and recognition',
        'Visual logo or brand slate near the start of the video',
        'Placed inside the video content itself (not automated web ads)',
      ],
      timelineStartPct: 4,
      timelineWidthPct: 16,
      subject: 'Opening Video Sponsorship Inquiry — Khel Ko Kura',
    },
    {
      id: 'mid',
      badge: 'Option 2',
      title: 'Mid-Video Sponsorship',
      timingLabel: 'During the main content',
      description:
        'Brand integration during the main discussion or analysis segment. Sponsors connect naturally with engaged viewers watching the full story.',
      highlights: [
        'Integrated brand mention during the core video segment',
        'Connects your brand with engaged Nepali sports fans',
        'Placed inside the video content itself (not automated web ads)',
      ],
      timelineStartPct: 40,
      timelineWidthPct: 22,
      subject: 'Mid-Video Sponsorship Inquiry — Khel Ko Kura',
    },
  ] as SponsorPlacement[],
} as const;
