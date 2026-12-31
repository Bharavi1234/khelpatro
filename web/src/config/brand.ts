/**
 * Central Brand Configuration — Khel Ko Kura
 * Update creator portrait path, social links, or business email here.
 * Empty social URLs are intentionally hidden so no fake links appear.
 */
export interface SocialLink {
  id: 'youtube' | 'instagram' | 'facebook' | 'tiktok' | 'x';
  label: string;
  url: string;
}

export interface Milestone {
  dateLabel: string;
  value: string;
  title: string;
  description: string;
  status: 'achieved' | 'upcoming';
}

export const BRAND_CONFIG = {
  name: 'KHEL KO KURA',
  displayName: 'Khel Ko Kura',
  founder: 'Sagar Basnet',
  category: 'Nepali Sports Media & YouTube Content Creation',
  tagline: 'Representing Every True Sports Fan.',
  heroHeadline: 'OUR GAME. OUR PRIDE. OUR NEPAL.',
  designPhilosophy: 'Created by a Nepali sports fan, for every true Nepali sports fan.',
  shortDescription: 'KHEL KO KURA IS A YOUTUBE CHANNEL BASED ON NEPALI SPORTS.',
  philosophy: 'Just like I am representing every true sports fan.',
  expressions: ['Jay Khel', 'Jay Nepal', 'Cricket News From Cricket Fan'],
  email: 'contactkhelkokura@gmail.com',

  /**
   * Drop an official high-resolution photograph of Sagar Basnet into
   * `public/brand/sagar-basnet.jpg` and set this path to '/brand/sagar-basnet.jpg'.
   * Leave empty ('') to display the clean editorial portrait placeholder.
   */
  creatorPortraitUrl: '',

  /**
   * Optional brand/studio photo for the About section.
   * Leave empty to use the subtle stadium editorial image.
   */
  aboutImageUrl: '/images/cricket-hero.jpg',

  /**
   * Add verified official URLs only. Empty entries are automatically omitted.
   */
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
   * Verified channel milestones only. Do not invent a date for 100,000.
   */
  milestones: [
    {
      dateLabel: 'May 24, 2024',
      value: '25,000',
      title: 'Subscribers',
      description: 'First major milestone built through honest Nepali sports conversations.',
      status: 'achieved',
    },
    {
      dateLabel: 'September 28, 2025',
      value: '50,000',
      title: 'Subscribers',
      description: 'A growing community of passionate fans across cricket and Nepali sports.',
      status: 'achieved',
    },
    {
      dateLabel: 'The Next Chapter',
      value: '100,000',
      title: 'Subscribers — Coming Soon',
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
} as const;
