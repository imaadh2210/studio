import { PlaceHolderImages } from './placeholder-images';

export type Severity = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';

export interface Alert {
  id: string;
  user: string;
  networks: string[];
  description: string;
  severity: Severity;
  timestamp: string;
  status: 'PENDING' | 'RESOLVED' | 'DISMISSED';
}

export interface UserProfile {
  id: string;
  name: string;
  avatar: string;
  imageHint: string;
  anomalyScore: number;
  typicalBehavior: string;
  anomalousBehavior: string;
  engagement: number;
  lastActive: string;
  monitoredNetworks: string[];
  history: { date: string; score: number }[];
}

export interface MonitoringRule {
  id: string;
  name: string;
  type: 'KEYWORD' | 'ACTIVITY' | 'NETWORK';
  value: string;
  threshold?: number;
  enabled: boolean;
}

const getPlaceholder = (id: string) => PlaceHolderImages.find(img => img.id === id);

export const MOCK_ALERTS: Alert[] = [
  {
    id: 'ALT-001',
    user: 'Alex Rivers',
    networks: ['Twitter', 'LinkedIn'],
    description: 'Login from unusual geolocation (St. Petersburg, RU) followed by password change request and sensitive DM exports.',
    severity: 'CRITICAL',
    timestamp: '2024-05-20T10:00:00Z',
    status: 'PENDING'
  },
  {
    id: 'ALT-002',
    user: 'Sarah Chen',
    networks: ['Facebook'],
    description: 'Mass deletion of posts older than 2 years and sudden shift in political rhetoric with high-frequency outbound links.',
    severity: 'HIGH',
    timestamp: '2024-05-20T09:45:00Z',
    status: 'PENDING'
  },
  {
    id: 'ALT-003',
    user: 'Marcus Thorne',
    networks: ['Instagram'],
    description: 'Bot-like behavior detected: 500 likes in 10 minutes from diverse global IPs and automated comment spam.',
    severity: 'MEDIUM',
    timestamp: '2024-05-20T09:15:00Z',
    status: 'PENDING'
  },
  {
    id: 'ALT-004',
    user: 'Elena Vance',
    networks: ['Twitter'],
    description: 'Account recovery attempt from a blacklisted ISP in a restricted jurisdiction.',
    severity: 'HIGH',
    timestamp: '2024-05-20T08:50:00Z',
    status: 'PENDING'
  }
];

export const MOCK_USERS: UserProfile[] = [
  {
    id: 'USR-101',
    name: 'Alex Rivers',
    avatar: getPlaceholder('user-alex')?.imageUrl || '',
    imageHint: getPlaceholder('user-alex')?.imageHint || 'man profile',
    anomalyScore: 89,
    typicalBehavior: 'Occasional posting during US business hours (9 AM - 5 PM EST), primarily technical content and software engineering updates.',
    anomalousBehavior: 'Midnight activity (3 AM EST), multiple failed login attempts from Russia, accessing sensitive DM history and attempting to export account data.',
    engagement: 45,
    lastActive: '5 mins ago',
    monitoredNetworks: ['Twitter', 'LinkedIn', 'Github'],
    history: [
      { date: '2024-01-01', score: 12 },
      { date: '2024-01-02', score: 15 },
      { date: '2024-01-03', score: 10 },
      { date: '2024-01-04', score: 85 },
      { date: '2024-01-05', score: 89 }
    ]
  },
  {
    id: 'USR-102',
    name: 'Sarah Chen',
    avatar: getPlaceholder('user-sarah')?.imageUrl || '',
    imageHint: getPlaceholder('user-sarah')?.imageHint || 'woman profile',
    anomalyScore: 72,
    typicalBehavior: 'Daily updates on photography, travel, and lifestyle content. Consistent engagement with a core group of 50 followers.',
    anomalousBehavior: 'Deleted 400 photos in one hour, posting repetitive cryptocurrency scam links across multiple threads, and tagging unknown accounts.',
    engagement: 92,
    lastActive: '2 hours ago',
    monitoredNetworks: ['Facebook', 'Instagram'],
    history: [
      { date: '2024-01-01', score: 5 },
      { date: '2024-01-02', score: 8 },
      { date: '2024-01-03', score: 62 },
      { date: '2024-01-04', score: 72 },
      { date: '2024-01-05', score: 70 }
    ]
  },
  {
    id: 'USR-103',
    name: 'David Miller',
    avatar: getPlaceholder('user-david')?.imageUrl || '',
    imageHint: getPlaceholder('user-david')?.imageHint || 'man professional',
    anomalyScore: 12,
    typicalBehavior: 'Lurker, rarely posts, mostly consumes tech news and follows academic accounts.',
    anomalousBehavior: 'None detected. Behavior remains consistent with established baseline established over 2 years.',
    engagement: 10,
    lastActive: '1 day ago',
    monitoredNetworks: ['Reddit', 'Twitter'],
    history: [
      { date: '2024-01-01', score: 10 },
      { date: '2024-01-02', score: 11 },
      { date: '2024-01-03', score: 12 },
      { date: '2024-01-04', score: 10 },
      { date: '2024-01-05', score: 12 }
    ]
  }
];

export const MOCK_RULES: MonitoringRule[] = [
  { id: 'RL-1', name: 'Crypto Scams', type: 'KEYWORD', value: 'airdrop, moon, wallet seed, private key', enabled: true },
  { id: 'RL-2', name: 'Rapid Deletion', type: 'ACTIVITY', value: '50 items/hour', threshold: 50, enabled: true },
  { id: 'RL-3', name: 'Cross-Network Sync', type: 'NETWORK', value: 'identical posts > 3 networks', enabled: false },
  { id: 'RL-4', name: 'Geo-Impossible Travel', type: 'ACTIVITY', value: 'distance/time > 500km/h', enabled: true },
  { id: 'RL-5', name: 'Suspicious Auth', type: 'ACTIVITY', value: '3 failed attempts', threshold: 3, enabled: true }
];

export const RESOLUTION_LOG = [
  { id: 'LOG-501', alertId: 'ALT-992', analyst: 'J. Smith', action: 'Account Suspended', timestamp: '2024-02-19T18:00:00Z', result: 'Identity theft confirmed' },
  { id: 'LOG-502', alertId: 'ALT-985', analyst: 'M. Garcia', action: 'False Positive', timestamp: '2024-02-19T14:20:00Z', result: 'User traveling via VPN' },
  { id: 'LOG-503', alertId: 'ALT-981', analyst: 'J. Smith', action: 'Password Reset', timestamp: '2024-02-18T09:12:00Z', result: 'Compromised session killed' },
  { id: 'LOG-504', alertId: 'ALT-977', analyst: 'A. Patel', action: 'Rule Updated', timestamp: '2024-02-17T11:45:00Z', result: 'Keyword sensitivity adjusted' }
];