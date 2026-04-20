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
