import React, { useState } from 'react';
import {
  CreditCard,
  Gift,
  Sparkles,
  Search,
  CheckCircle2,
  DollarSign,
  Send,
  Plus,
  ArrowRight,
  ShieldCheck,
  QrCode,
  RotateCcw,
  Tag,
  Star,
  Download
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import Modal from '../../components/common/Modal';
import { useNotification } from '../../context/NotificationContext';
import { useTheme } from '../../context/ThemeContext';
import giftCardLoyaltyService, { CARD_THEMES } from '../../services/giftCardLoyaltyService';

export default function DigitalGiftCardsHub() {
  const { showToast } = useNotification();
  const { formatPrice } = useTheme();

  const [activeTab, setActiveTab] = useState('buy'); // 'buy' | 'balance' | 'mycards'

  // Buy Gift Card Form State
  const [recipientName, setRecipientName] = useState('');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [senderName, setSenderName] = useState('');
  const [cardAmount, setCardAmount] = useState(250);
  const [selectedTheme, setSelectedTheme] = useState('gold-noir');
  const [giftMessage, setGiftMessage] = useState('Wishing you an extraordinary luxury shopping experience at SmartMall!');
  const [issuedCard, setIssuedCard] = useState(null);

  // Balance Check State
  const [inquiryCardNumber, setInquiryCardNumber] = useState('');
  const [inquiryPin, setInquiryPin] = useState('');
  const [inquiryResult, setInquiryResult] = useState(null);

  // Top Up State
  const [topUpModalOpen, setTopUpModalOpen] = useState(false);
  const [topUpAmount, setTopUpAmount] = useState(100);

  const handleIssueGiftCardSubmit = (e) => {
    e.preventDefault();
    if (!recipientName.trim() || !recipientEmail.trim() || cardAmount <= 0) return;

    const newCard = giftCardLoyaltyService.issueDigitalGiftCard({
      recipientName: recipientName.trim(),
      recipientEmail: recipientEmail.trim(),
      senderName: senderName.trim(),
      amount: Number(cardAmount),
      theme: selectedTheme,
      message: giftMessage
    });

    setIssuedCard(newCard);
    showToast(
      `Digital Gift Card issued for ${formatPrice(cardAmount)} to ${recipientName}! Email voucher dispatched.`,
      'success',
      'Gift Card Created'
    );
  };

  const handleCheckBalanceSubmit = (e) => {
    e.preventDefault();
    const result = giftCardLoyaltyService.checkBalance(inquiryCardNumber, inquiryPin);

    if (result) {
      setInquiryResult(result);
      showToast(`Verified card balance: ${formatPrice(result.currentBalance)}!`, 'success', 'Balance Verified');
    } else {
      showToast('Gift card number or PIN not recognized. Please check digits and retry.', 'error', 'Invalid Card');
    }
  };

  const handleTopUpSubmit = (e) => {
    e.preventDefault();
    if (!inquiryResult) return;

    const updated = giftCardLoyaltyService.topUpCard(inquiryResult.cardNumber, topUpAmount);
    setInquiryResult(updated);
    setTopUpModalOpen(false);
    showToast(`Added ${formatPrice(topUpAmount)} to gift card! New balance: ${formatPrice(updated.currentBalance)}.`, 'success', 'Card Reloaded');
  };

  const currentThemeObj = CARD_THEMES.find((t) => t.id === selectedTheme) || CARD_THEMES[0];

  return (
    <div className="space-y-7 bg-[#171717] text-[#F5F5F5]">
      {/* Top Banner */}
      <div className="rounded-2xl bg-[#242424] border border-[#383838] p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-[#1C1C1C] border border-[#C9A227]/40 text-[#D4AF37]">
              <Gift size={20} />
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider text-[#D4AF37] bg-[#1C1C1C] px-2.5 py-0.5 rounded-full border border-[#C9A227]/30">
              Omnichannel Store Currency
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
            SmartMall Digital & Luxury Gift Cards
          </h1>
          <p className="text-xs text-[#888888] max-w-xl">
            Instant digital gift card issuance with bespoke luxury finishes, 16-digit cryptographic security PINs, and universal redemption across all 15 mall boutiques and dining salons.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-[#1C1C1C] p-1 rounded-2xl border border-[#383838]">
          {[
            { id: 'buy', label: 'Issue Gift Card' },
            { id: 'balance', label: 'Check Balance & Reload' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black shadow-gold'
                  : 'text-[#888888] hover:text-[#F5F5F5]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Newly Issued Card Banner */}
      {issuedCard && (
        <div className="bg-gradient-to-r from-emerald-950/80 via-[#242424] to-emerald-950/80 border border-emerald-700/60 rounded-2xl p-5 text-[#F5F5F5] shadow-xl flex flex-col sm:flex-row items-center justify-between gap-5 animate-slide-up">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-emerald-400" />
              <h3 className="font-extrabold text-sm">Gift Card Successfully Created & Dispatched</h3>
            </div>
            <p className="text-xs text-[#B8B8B8]">
              Card Number: <b className="text-emerald-300 font-mono text-sm">{issuedCard.cardNumber}</b> • PIN: <b className="text-[#F5F5F5] font-mono">{issuedCard.pin}</b>
            </p>
            <p className="text-[11px] text-emerald-300">
              Dispatched to {issuedCard.recipientEmail} with a starting balance of {formatPrice(issuedCard.currentBalance)}.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-[#1C1C1C] border border-[#383838] p-3 rounded-xl shrink-0">
            <QrCode size={36} className="text-emerald-400" />
            <div className="text-xs">
              <span className="text-[10px] text-[#888888] uppercase block">Card Balance</span>
              <span className="font-black text-emerald-300 text-sm">{formatPrice(issuedCard.currentBalance)}</span>
            </div>
          </div>
        </div>
      )}

      {/* Tab 1: Issue Gift Card */}
      {activeTab === 'buy' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Card Visual Preview */}
          <div className="space-y-4">
            <div
              className={`w-full h-56 sm:h-64 rounded-3xl p-6 bg-gradient-to-tr ${currentThemeObj.color} text-white shadow-2xl border border-white/20 flex flex-col justify-between relative overflow-hidden`}
            >
              <div className="absolute top-0 right-0 -mr-12 -mt-12 w-48 h-48 rounded-full bg-white/10 blur-2xl pointer-events-none" />

              <div className="flex items-center justify-between z-10">
                <div className="flex items-center gap-2">
                  <Sparkles size={18} className="text-[#D4AF37]" />
                  <span className="font-black text-sm tracking-widest uppercase">SmartMall Privilege</span>
                </div>
                <span className="text-xs font-mono uppercase bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10">
                  Digital Card
                </span>
              </div>

              <div className="z-10 space-y-1">
                <span className="text-[11px] text-white/70 uppercase tracking-wider block">Gift Card Balance</span>
                <span className="text-3xl sm:text-4xl font-black">{formatPrice(cardAmount)}</span>
              </div>

              <div className="flex items-end justify-between z-10 text-xs font-mono">
                <div>
                  <span className="text-[10px] text-white/60 block uppercase">Recipient</span>
                  <span className="font-bold text-sm">{recipientName || 'Valued Patron'}</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-white/60 block uppercase">Card Number</span>
                  <span>•••• •••• •••• 9012</span>
                </div>
              </div>
            </div>

            {/* Theme Selector */}
            <div className="p-4 rounded-2xl bg-[#242424] border border-[#383838] space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#D4AF37] block">Select Card Design Theme</span>
              <div className="grid grid-cols-2 gap-2">
                {CARD_THEMES.map((theme) => (
                  <button
                    key={theme.id}
                    onClick={() => setSelectedTheme(theme.id)}
                    className={`p-2.5 rounded-xl text-left text-xs font-bold transition flex items-center gap-2 ${
                      selectedTheme === theme.id
                        ? 'bg-[#1C1C1C] text-[#D4AF37] border border-[#C9A227]'
                        : 'bg-[#1C1C1C] text-[#888888] border border-[#333333]'
                    }`}
                  >
                    <div className={`w-4 h-4 rounded-full bg-gradient-to-tr ${theme.color} shrink-0`} />
                    <span className="truncate">{theme.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Issue Form */}
          <div className="bg-[#242424] rounded-2xl border border-[#383838] p-6 space-y-4 shadow-sm">
            <h3 className="font-extrabold text-base text-[#F5F5F5] flex items-center gap-2">
              <Gift size={18} className="text-[#D4AF37]" />
              <span>Personalize Your Digital Gift Card</span>
            </h3>

            <form onSubmit={handleIssueGiftCardSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                    Recipient Full Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Victoria Harrison"
                    value={recipientName}
                    onChange={(e) => setRecipientName(e.target.value)}
                    className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none focus:border-[#C9A227]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                    Recipient Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="recipient@example.com"
                    value={recipientEmail}
                    onChange={(e) => setRecipientEmail(e.target.value)}
                    className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none focus:border-[#C9A227]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                    Your Name (Sender)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Marcus Vance"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                    Card Value ($)
                  </label>
                  <div className="flex gap-1.5">
                    {[100, 250, 500, 1000].map((amt) => (
                      <button
                        type="button"
                        key={amt}
                        onClick={() => setCardAmount(amt)}
                        className={`flex-1 py-2 rounded-xl font-bold transition text-xs ${
                          cardAmount === amt
                            ? 'bg-[#D4AF37] text-[#121212] font-black'
                            : 'bg-[#1C1C1C] text-[#888888] border border-[#333333]'
                        }`}
                      >
                        ${amt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                  Personalized Greeting Message
                </label>
                <textarea
                  rows={2}
                  value={giftMessage}
                  onChange={(e) => setGiftMessage(e.target.value)}
                  className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs outline-none focus:border-[#C9A227]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black text-xs transition shadow-gold flex items-center justify-center gap-1.5"
              >
                <Send size={14} />
                <span>Issue & Deliver Gift Card ({formatPrice(cardAmount)})</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Tab 2: Check Balance & Reload */}
      {activeTab === 'balance' && (
        <div className="bg-[#242424] rounded-2xl border border-[#383838] p-6 max-w-xl mx-auto space-y-5 shadow-sm">
          <div className="text-center space-y-1">
            <div className="w-12 h-12 rounded-2xl bg-[#1C1C1C] border border-[#C9A227]/40 text-[#D4AF37] mx-auto flex items-center justify-center">
              <CreditCard size={22} />
            </div>
            <h3 className="font-extrabold text-base text-[#F5F5F5]">Check Gift Card Balance</h3>
            <p className="text-xs text-[#888888]">Enter your 16-digit card number and 4-digit security PIN</p>
          </div>

          <form onSubmit={handleCheckBalanceSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Gift Card Number
              </label>
              <input
                type="text"
                required
                placeholder="6048-8192-3341-9012"
                value={inquiryCardNumber}
                onChange={(e) => setInquiryCardNumber(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs font-mono outline-none focus:border-[#C9A227]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                4-Digit Security PIN
              </label>
              <input
                type="password"
                maxLength={4}
                required
                placeholder="••••"
                value={inquiryPin}
                onChange={(e) => setInquiryPin(e.target.value)}
                className="w-full bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] p-2.5 rounded-xl text-xs font-mono outline-none focus:border-[#C9A227]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black text-xs transition shadow-gold"
            >
              Verify Card & Query Balance
            </button>
          </form>

          {/* Inquiry Result Display */}
          {inquiryResult && (
            <div className="p-4 rounded-xl bg-[#1C1C1C] border border-[#C9A227]/40 space-y-3 animate-slide-up text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-[#333333]">
                <div>
                  <span className="text-[10px] text-[#888888] uppercase block">Cardholder</span>
                  <span className="font-bold text-[#F5F5F5]">{inquiryResult.recipientName}</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-[#888888] uppercase block">Current Available Balance</span>
                  <span className="text-xl font-black text-[#D4AF37]">{formatPrice(inquiryResult.currentBalance)}</span>
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] text-[#888888]">
                <span>Status: <b className="text-emerald-400">{inquiryResult.status}</b></span>
                <span>Expires: {inquiryResult.expirationDate}</span>
              </div>

              <button
                onClick={() => setTopUpModalOpen(true)}
                className="w-full py-2 rounded-xl bg-[#242424] hover:bg-[#2B2B2B] text-[#D4AF37] border border-[#C9A227]/30 font-bold transition flex items-center justify-center gap-1.5"
              >
                <Plus size={13} />
                <span>Reload / Add Funds to this Card</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* Top Up Modal */}
      {topUpModalOpen && inquiryResult && (
        <Modal
          isOpen={topUpModalOpen}
          onClose={() => setTopUpModalOpen(false)}
          title={`Reload Funds — ${inquiryResult.cardNumber}`}
          size="sm"
        >
          <form onSubmit={handleTopUpSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider mb-1">
                Top-Up Reload Amount ($)
              </label>
              <div className="flex gap-2">
                {[50, 100, 200, 500].map((amt) => (
                  <button
                    type="button"
                    key={amt}
                    onClick={() => setTopUpAmount(amt)}
                    className={`flex-1 py-2 rounded-xl font-bold transition text-xs ${
                      topUpAmount === amt
                        ? 'bg-[#D4AF37] text-[#121212] font-black'
                        : 'bg-[#1C1C1C] text-[#888888] border border-[#333333]'
                    }`}
                  >
                    ${amt}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#1C1C1C] border border-[#383838] flex items-center justify-between text-xs">
              <span className="text-[#888888]">New Balance After Reload:</span>
              <span className="text-base font-black text-emerald-400">
                {formatPrice(inquiryResult.currentBalance + topUpAmount)}
              </span>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setTopUpModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-[#1C1C1C] border border-[#383838] text-[#B8B8B8] font-bold text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-[#121212] font-black text-xs transition shadow-gold"
              >
                Confirm Payment & Reload
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
