/**
 * SmartMall Digital Out-of-Home (DOOH) & LED Architectural Signage Service
 * 48 LED Billboards, Ad Slot Booking, Impression Analytics & CPM Billing Engine
 */

export const AD_SCREEN_LOCATIONS = [
  { id: 'SCR-01', name: 'Grand Atrium 4K Curved LED Megawall', sizeFt: '40x25 ft', resolution: '3840x2160', cpmRate: 45.0, dailyImpressionsEst: 64000, status: 'Broadcasting Live' },
  { id: 'SCR-02', name: 'North Luxury Entrance Double-Sided Pylon', sizeFt: '15x20 ft', resolution: '1920x1080', cpmRate: 35.0, dailyImpressionsEst: 42000, status: 'Broadcasting Live' },
  { id: 'SCR-03', name: 'Food Court Panorama Ribbons (Level 3)', sizeFt: '60x6 ft', resolution: '3840x360', cpmRate: 30.0, dailyImpressionsEst: 58000, status: 'Broadcasting Live' },
  { id: 'SCR-04', name: 'Skybridge Glass Overhead Transparent OLED', sizeFt: '20x10 ft', resolution: '1920x1080', cpmRate: 40.0, dailyImpressionsEst: 28000, status: 'Broadcasting Live' },
  { id: 'SCR-05', name: 'Basement 1 Valet Portal Staging Display', sizeFt: '12x8 ft', resolution: '1920x1080', cpmRate: 25.0, dailyImpressionsEst: 18000, status: 'Broadcasting Live' }
];

export const INITIAL_AD_CAMPAIGNS = [
  {
    campaignId: 'CAM-AD-8801',
    advertiser: 'Rolex Luxury Horology',
    campaignTitle: 'Oyster Perpetual Autumn Collection Launch',
    targetScreenId: 'SCR-01',
    screenName: 'Grand Atrium 4K Curved LED Megawall',
    startDate: '2024-10-01',
    endDate: '2024-10-31',
    slotsPerHour: 12,
    slotDurationSeconds: 15,
    impressionsDelivered: 1245000,
    totalContractValue: 56025.0,
    approvalStatus: 'Approved & Active',
    mediaAssetUrl: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80'
  },
  {
    campaignId: 'CAM-AD-8802',
    advertiser: 'Tesla Motors',
    campaignTitle: 'Model S Plaid Zero-Emissions Showcase',
    targetScreenId: 'SCR-05',
    screenName: 'Basement 1 Valet Portal Staging Display',
    startDate: '2024-10-05',
    endDate: '2024-11-05',
    slotsPerHour: 8,
    slotDurationSeconds: 15,
    impressionsDelivered: 380000,
    totalContractValue: 9500.0,
    approvalStatus: 'Approved & Active',
    mediaAssetUrl: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=800&q=80'
  },
  {
    campaignId: 'CAM-AD-8803',
    advertiser: 'Chanel Parfums',
    campaignTitle: 'Holiday Fragrance Red Carpet Staging',
    targetScreenId: 'SCR-02',
    screenName: 'North Luxury Entrance Double-Sided Pylon',
    startDate: '2024-10-15',
    endDate: '2024-11-15',
    slotsPerHour: 10,
    slotDurationSeconds: 15,
    impressionsDelivered: 140000,
    totalContractValue: 14700.0,
    approvalStatus: 'Approved & Active',
    mediaAssetUrl: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80'
  }
];

class MallAdvertisingSignageService {
  constructor() {
    this.storageKeyScreens = 'smartmall_dooh_screens_db';
    this.storageKeyCampaigns = 'smartmall_dooh_campaigns_db';
    this.init();
  }

  init() {
    if (!localStorage.getItem(this.storageKeyScreens)) {
      localStorage.setItem(this.storageKeyScreens, JSON.stringify(AD_SCREEN_LOCATIONS));
    }
    if (!localStorage.getItem(this.storageKeyCampaigns)) {
      localStorage.setItem(this.storageKeyCampaigns, JSON.stringify(INITIAL_AD_CAMPAIGNS));
    }
  }

  getScreens() {
    try {
      const data = localStorage.getItem(this.storageKeyScreens);
      return data ? JSON.parse(data) : AD_SCREEN_LOCATIONS;
    } catch (e) {
      console.error('Error fetching screens', e);
      return AD_SCREEN_LOCATIONS;
    }
  }

  saveScreens(screens) {
    localStorage.setItem(this.storageKeyScreens, JSON.stringify(screens));
  }

  getCampaigns() {
    try {
      const data = localStorage.getItem(this.storageKeyCampaigns);
      return data ? JSON.parse(data) : INITIAL_AD_CAMPAIGNS;
    } catch (e) {
      console.error('Error fetching campaigns', e);
      return INITIAL_AD_CAMPAIGNS;
    }
  }

  saveCampaigns(camps) {
    localStorage.setItem(this.storageKeyCampaigns, JSON.stringify(camps));
  }

  bookAdCampaign({ advertiser, campaignTitle, targetScreenId, durationDays = 30, slotsPerHour = 10 }) {
    const campaigns = this.getCampaigns();
    const screens = this.getScreens();
    const screen = screens.find((s) => s.id === targetScreenId) || screens[0];

    const totalImpressionsEst = screen.dailyImpressionsEst * Number(durationDays) * (slotsPerHour / 30);
    const totalContractValue = Number(((totalImpressionsEst / 1000) * screen.cpmRate).toFixed(2));

    const newCampaign = {
      campaignId: `CAM-AD-${Math.floor(1000 + Math.random() * 9000)}`,
      advertiser,
      campaignTitle,
      targetScreenId: screen.id,
      screenName: screen.name,
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(Date.now() + Number(durationDays) * 86400000).toISOString().split('T')[0],
      slotsPerHour: Number(slotsPerHour),
      slotDurationSeconds: 15,
      impressionsDelivered: 0,
      totalContractValue,
      approvalStatus: 'Approved & Active',
      mediaAssetUrl: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80'
    };

    const updated = [newCampaign, ...campaigns];
    this.saveCampaigns(updated);
    return newCampaign;
  }

  getSignageTotals() {
    const campaigns = this.getCampaigns();
    const totalRevenue = campaigns.reduce((sum, c) => sum + c.totalContractValue, 0);
    const totalImpressions = campaigns.reduce((sum, c) => sum + c.impressionsDelivered, 0);

    return {
      activeScreensCount: AD_SCREEN_LOCATIONS.length,
      activeCampaignsCount: campaigns.length,
      totalContractRevenue: Number(totalRevenue.toFixed(2)),
      totalImpressionsDelivered: totalImpressions,
      averageUptimePct: 99.92
    };
  }
}

export const mallAdvertisingSignageService = new MallAdvertisingSignageService();
export default mallAdvertisingSignageService;
