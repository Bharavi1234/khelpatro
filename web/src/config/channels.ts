/**
 * Sagar Basnet's YouTube Channel Directory
 * ----------------------------------------
 * Edit this file to add, remove, or update channels easily.
 * Only channels with `enabled: true` appear publicly on the website.
 * Keep unverified candidate handles disabled until the owner confirms them.
 */
export interface CreatorChannel {
  id: string;
  name: string;
  handle: string;
  url: string;
  subscribeUrl: string;
  description: string;
  logoUrl?: string;
  isPrimary?: boolean;
  verified: boolean;
  enabled: boolean;
}

export const CREATOR_CHANNELS: CreatorChannel[] = [
  {
    id: 'khelkokura',
    name: 'Khel Ko Kura',
    handle: '@Khelkokura',
    url: 'https://www.youtube.com/@Khelkokura',
    subscribeUrl: 'https://www.youtube.com/@Khelkokura?sub_confirmation=1',
    description:
      'The official flagship channel covering Nepali sports, cricket news, match analysis, podcasts, and live watchalongs.',
    logoUrl: '/brand/kkk-mark-teal.png',
    isPrimary: true,
    verified: true,
    enabled: true,
  },
  {
    id: 'kajiandkura',
    name: 'Kaji & Kura',
    handle: '@KajiandKura',
    url: 'https://www.youtube.com/@KajiandKura',
    subscribeUrl: 'https://www.youtube.com/@KajiandKura?sub_confirmation=1',
    description:
      'Discussions, tournament reactions, and conversations with Nepali sports fans.',
    logoUrl: '/brand/sagar-basnet.jpg',
    isPrimary: false,
    verified: true,
    enabled: true,
  },
  {
    id: 'kaji_ji',
    name: 'Kaji Ji',
    handle: '@Kaji_Ji',
    url: 'https://www.youtube.com/@Kaji_Ji',
    subscribeUrl: 'https://www.youtube.com/@Kaji_Ji?sub_confirmation=1',
    description:
      'Personal vlogs, behind-the-scenes moments, and stadium experiences from Sagar Basnet.',
    logoUrl: '/brand/kaji-ji.jpg',
    isPrimary: false,
    verified: true,
    enabled: true,
  },
  // Additional handles noted from channel descriptions.
  // Confirm with the owner and set `verified: true, enabled: true` to display them.
  {
    id: 'khelkokuratv',
    name: 'Khel Ko Kura TV',
    handle: '@khelkokuratv',
    url: 'https://www.youtube.com/@khelkokuratv',
    subscribeUrl: 'https://www.youtube.com/@khelkokuratv?sub_confirmation=1',
    description: 'Additional handle listed in channel notes — awaiting owner confirmation.',
    verified: false,
    enabled: false,
  },
  {
    id: 'khelkokuralive',
    name: 'Khel Ko Kura Live',
    handle: '@khelkokuralive',
    url: 'https://www.youtube.com/@khelkokuralive',
    subscribeUrl: 'https://www.youtube.com/@khelkokuralive?sub_confirmation=1',
    description: 'Additional handle listed in channel notes — awaiting owner confirmation.',
    verified: false,
    enabled: false,
  },
  {
    id: 'hamronepalicricket1',
    name: 'Hamro Nepali Cricket',
    handle: '@hamronepalicricket1',
    url: 'https://www.youtube.com/@hamronepalicricket1',
    subscribeUrl: 'https://www.youtube.com/@hamronepalicricket1?sub_confirmation=1',
    description: 'Additional handle listed in channel notes — awaiting owner confirmation.',
    verified: false,
    enabled: false,
  },
];

export const ACTIVE_CHANNELS = CREATOR_CHANNELS.filter((c) => c.enabled);
