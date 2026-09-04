/**
 * SmartMall Omnichannel Digital & Physical Gift Card Engine
 * Instant Digital Issuance, Balance Inquiries, Corporate Bulk Allocations & Checkout Redemption
 */

export const CARD_THEMES = [
  { id: 'gold-noir', name: 'SmartMall Diamond Noir', color: 'from-[#171717] via-[#2B2B2B] to-[#D4AF37]' },
  { id: 'champagne-gala', name: 'Champagne Gala Luxury', color: 'from-[#C9A227] to-[#F5F5F5]' },
  { id: 'emerald-vip', name: 'Emerald Privilege Club', color: 'from-[#064E3B] to-[#047857]' },
  { id: 'holiday-ruby', name: 'Winter Holiday Ruby', color: 'from-[#881337] to-[#BE123C]' }
];

export const INITIAL_GIFT_CARDS = [
  {
    cardNumber: '6048-8192-3341-9012',
    pin: '4821',
    recipientName: 'Samantha Reed',
    recipientEmail: 'samantha.reed@example.com',
    senderName: 'Michael Sterling',
    initialBalance: 500.0,
    currentBalance: 385.5,
    currency: 'USD',
    theme: 'gold-noir',
    issuedDate: '2024-10-01',
    expirationDate: '2026-10-01',
    status: 'Active',
    transactions: [
      { id: 'TX-GC-01', date: '2024-10-05', store: 'Urban Fashion Co.', amount: -84.5, remaining: 415.5 },
      { id: 'TX-GC-02', date: '2024-10-12', store: 'Artisanal Cafe Level 1', amount: -30.0, remaining: 385.5 }
    ]
  },
  {
    cardNumber: '6048-8192-7721-4418',
    pin: '1092',
    recipientName: 'David Kim',
    recipientEmail: 'david.kim@example.com',
    senderName: 'Corporate Executive Rewards Program',
    initialBalance: 1000.0,
    currentBalance: 1000.0,
    currency: 'USD',
    theme: 'emerald-vip',
    issuedDate: '2024-10-10',
    expirationDate: '2026-10-10',
    status: 'Active',
    transactions: []
  }
];

class GiftCardLoyaltyService {
  constructor() {
    this.storageKey = 'smartmall_gift_cards_db';
    this.init();
  }

  init() {
    if (!localStorage.getItem(this.storageKey)) {
      localStorage.setItem(this.storageKey, JSON.stringify(INITIAL_GIFT_CARDS));
    }
  }

  getGiftCards() {
    try {
      const data = localStorage.getItem(this.storageKey);
      return data ? JSON.parse(data) : INITIAL_GIFT_CARDS;
    } catch (e) {
      console.error('Error fetching gift cards', e);
      return INITIAL_GIFT_CARDS;
    }
  }

  saveGiftCards(cards) {
    localStorage.setItem(this.storageKey, JSON.stringify(cards));
  }

  issueDigitalGiftCard({ recipientName, recipientEmail, senderName, amount, theme = 'gold-noir', message = '' }) {
    const cards = this.getGiftCards();
    const generateSegment = () => Math.floor(1000 + Math.random() * 9000);
    const newCardNumber = `6048-${generateSegment()}-${generateSegment()}-${generateSegment()}`;
    const newPin = String(Math.floor(1000 + Math.random() * 9000));

    const newCard = {
      cardNumber: newCardNumber,
      pin: newPin,
      recipientName,
      recipientEmail,
      senderName: senderName || 'A Generous Benefactor',
      initialBalance: Number(amount),
      currentBalance: Number(amount),
      currency: 'USD',
      theme,
      message,
      issuedDate: new Date().toISOString().split('T')[0],
      expirationDate: new Date(Date.now() + 2 * 365 * 86400000).toISOString().split('T')[0],
      status: 'Active',
      transactions: []
    };

    const updated = [newCard, ...cards];
    this.saveGiftCards(updated);
    return newCard;
  }

  checkBalance(cardNumber, pin) {
    const cards = this.getGiftCards();
    const cleanNumber = cardNumber.replace(/\s|-/g, '');
    const found = cards.find(
      (c) => c.cardNumber.replace(/\s|-/g, '') === cleanNumber && (!pin || c.pin === pin)
    );

    return found || null;
  }

  topUpCard(cardNumber, topUpAmount) {
    const cards = this.getGiftCards();
    const cleanNumber = cardNumber.replace(/\s|-/g, '');
    let updatedCard = null;

    const updated = cards.map((c) => {
      if (c.cardNumber.replace(/\s|-/g, '') === cleanNumber) {
        const newBal = Number((c.currentBalance + Number(topUpAmount)).toFixed(2));
        updatedCard = {
          ...c,
          currentBalance: newBal,
          transactions: [
            {
              id: `TX-GC-${Math.floor(100 + Math.random() * 900)}`,
              date: new Date().toISOString().split('T')[0],
              store: 'Direct Online Top-Up',
              amount: Number(topUpAmount),
              remaining: newBal
            },
            ...c.transactions
          ]
        };
        return updatedCard;
      }
      return c;
    });

    if (updatedCard) {
      this.saveGiftCards(updated);
    }
    return updatedCard;
  }
}

export const giftCardLoyaltyService = new GiftCardLoyaltyService();
export default giftCardLoyaltyService;
