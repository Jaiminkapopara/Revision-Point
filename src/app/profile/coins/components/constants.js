export const QUERY_KEYS = {
    COIN_TRANSACTIONS: ['coinTransactions'],
}

export const TRANSACTIONS_OPTIONS = [
    {
        value: 'spend',
        label: 'Spend',
        color: 'orange',
        icon: 'ArrowDownRight'
    },
    {
        value: 'earn',
        label: 'Earn',
        color: 'green',
        icon: 'ArrowUpRight'
    }
]

export const COIN_SOURCE_OPTION = [
    {
        value: "game",
        label: "Game",
        icon: "Gamepad2",
        color: "purple"
    },
    {
        value: "purchase",
        label: "Purchase",
        icon: "ShoppingCart",
        color: "orange"
    },
    {
        value: "redeem",
        label: "Redeem",
        icon: "Wallet",
        color: "blue"
    },
    {
        value: "bonus",
        label: "Bonus",
        icon: "Gift",
        color: "pink"
    },
]