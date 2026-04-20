import { Bell, Zap, TrendingUp, Shield, Coins, Trophy, Twitter, Github, Linkedin, Mail } from 'lucide-react';

/**
 * Application metadata and social links.
 */
export const APP_METADATA = {
    name: 'StackPulse',
    description: 'Real-time Blockchain Alerts & Monitoring for Stacks',
    githubUrl: 'https://github.com/AdekunleBamz/StackPulse',
    twitterUrl: 'https://twitter.com/StackPulse',
    discordUrl: 'https://discord.gg/stackpulse',
    docsUrl: 'https://docs.hiro.so/stacks/chainhook',
} as const;

/**
 * Metadata for social links used in the UI.
 */
export const SOCIAL_LINKS = [
    { icon: Twitter, href: APP_METADATA.twitterUrl, label: 'Twitter' },
    { icon: Github, href: APP_METADATA.githubUrl, label: 'GitHub' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:support@stackpulse.io', label: 'Email' },
] as const;

/**
 * Subscription tier metadata for StackPulse.
 */
export const TIERS = [
    {
        name: 'Free',
        price: 0,
        tier: 0,
        features: [
            '3 Active Alerts',
            'Email Notifications',
            'Basic Dashboard',
            'Community Support',
        ],
        popular: false,
    },
    {
        name: 'Pro',
        price: 5,
        tier: 2,
        features: [
            '25 Active Alerts',
            'Discord & Telegram',
            'Advanced Filters',
            'API Access',
            'Priority Support',
        ],
        popular: true,
    },
    {
        name: 'Premium',
        price: 20,
        tier: 3,
        features: [
            'Unlimited Alerts',
            'All Integrations',
            'Custom Webhooks',
            'White-label Options',
            'Dedicated Support',
            'Early Access Features',
        ],
        popular: false,
    },
] as const;

/**
 * Human-readable names for subscription tiers.
 */
export const TIER_NAMES = ['Free', 'Basic', 'Pro', 'Premium'] as const;

/**
 * Pricing for tiers in microSTX (1,000,000 = 1 STX).
 */
export const TIER_PRICES_MICROSTX: Record<number, number> = {
    0: 0,         // Free
    1: 1000000,   // 1 STX for Basic
    2: 5000000,   // 5 STX for Pro
    3: 20000000,  // 20 STX for Premium
};

/**
 * Alert bitmask values matching the smart contract.
 */
export const ALERT_BITMASKS = {
    WHALE: 1,
    NFT: 2,
    TOKEN: 4,
    SWAP: 8,
    CONTRACT: 16,
    ALL: 31,
} as const;

/**
 * Metadata for alert types and features displayed in the UI.
 */
export const ALERT_FEATURES = [
    {
        icon: Bell,
        title: 'Whale Alerts',
        description: 'Get notified when large STX transfers happen on-chain',
        color: 'from-blue-500 to-cyan-500',
        key: 'whale',
    },
    {
        icon: Zap,
        title: 'Token Launches',
        description: 'Be the first to know about new SIP-010 token deployments',
        color: 'from-yellow-500 to-orange-500',
        key: 'token',
    },
    {
        icon: TrendingUp,
        title: 'DEX Monitoring',
        description: 'Track large swaps and market movements in real-time',
        color: 'from-green-500 to-emerald-500',
        key: 'swap',
    },
    {
        icon: Shield,
        title: 'Contract Tracking',
        description: 'Monitor new smart contract deployments instantly',
        color: 'from-purple-500 to-pink-500',
        key: 'contract',
    },
    {
        icon: Coins,
        title: 'NFT Mints',
        description: 'Never miss an NFT drop with instant mint notifications',
        color: 'from-red-500 to-rose-500',
        key: 'nft',
    },
    {
        icon: Trophy,
        title: 'Reputation Badges',
        description: 'Earn NFT badges for your on-chain achievements',
        color: 'from-indigo-500 to-violet-500',
        key: 'badge',
    },
] as const;

/**
 * Default keys for enabled alerts on registration.
 */
export const DEFAULT_ENABLED_ALERTS = ['whale', 'contract', 'nft', 'token', 'swap', 'alert', 'badge'] as const;

/**
 * UI/UX Constants.
 */
export const UI_CONSTANTS = {
    TOAST_DURATION: 5000,
    MAX_TOASTS: 5,
    ANIMATION_DELAY: 100,
} as const;
