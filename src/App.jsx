import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';

// Context Providers
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { StoreDataProvider } from './context/StoreDataContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { OrderProvider } from './context/OrderContext';
import { NotificationProvider } from './context/NotificationContext';
import { ReviewProvider } from './context/ReviewContext';
import { MallOperationsProvider } from './context/MallOperationsContext';

// Common Components
import Header from './components/common/Header';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import ToastContainer from './components/common/ToastContainer';
import ProtectedRoute from './components/common/ProtectedRoute';
import LoadingSpinner from './components/common/LoadingSpinner';

// Public Pages
import Home from './pages/public/Home';
import About from './pages/public/About';
import Stores from './pages/public/Stores';
import StoreDetails from './pages/public/StoreDetails';
import Categories from './pages/public/Categories';
import Products from './pages/public/Products';
import ProductDetails from './pages/public/ProductDetails';
import Offers from './pages/public/Offers';
import Events from './pages/public/Events';
import FloorDirectory from './pages/public/FloorDirectory';
import MallDirectory from './pages/public/MallDirectory';
import Parking from './pages/public/Parking';
import FoodCourt from './pages/public/FoodCourt';
import Entertainment from './pages/public/Entertainment';
import Contact from './pages/public/Contact';
import FAQ from './pages/public/FAQ';
import HelpCenter from './pages/public/HelpCenter';
import PrivacyPolicy from './pages/public/PrivacyPolicy';
import TermsConditions from './pages/public/TermsConditions';

// Auth Pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';
import ResetPassword from './pages/auth/ResetPassword';
import EmailVerification from './pages/auth/EmailVerification';
import ChangePassword from './pages/auth/ChangePassword';

// Customer Pages (Lazy-loaded)
const CustomerLayout = lazy(() => import('./pages/customer/CustomerLayout'));
const CustomerDashboard = lazy(() => import('./pages/customer/CustomerDashboard'));
const CustomerProfile = lazy(() => import('./pages/customer/CustomerProfile'));
const CustomerAddresses = lazy(() => import('./pages/customer/CustomerAddresses'));
const CustomerWishlist = lazy(() => import('./pages/customer/CustomerWishlist'));
const CustomerCart = lazy(() => import('./pages/customer/CustomerCart'));
const CustomerCheckout = lazy(() => import('./pages/customer/CustomerCheckout'));
const OrderConfirmation = lazy(() => import('./pages/customer/OrderConfirmation'));
const CustomerOrders = lazy(() => import('./pages/customer/CustomerOrders'));
const CustomerOrderDetails = lazy(() => import('./pages/customer/CustomerOrderDetails'));
const CustomerOrderTracking = lazy(() => import('./pages/customer/CustomerOrderTracking'));
const CustomerReviews = lazy(() => import('./pages/customer/CustomerReviews'));
const CustomerNotifications = lazy(() => import('./pages/customer/CustomerNotifications'));
const CustomerCoupons = lazy(() => import('./pages/customer/CustomerCoupons'));
const CustomerPayments = lazy(() => import('./pages/customer/CustomerPayments'));
const CustomerParking = lazy(() => import('./pages/customer/CustomerParking'));
const CustomerFoodCourt = lazy(() => import('./pages/customer/CustomerFoodCourt'));
const CustomerEntertainment = lazy(() => import('./pages/customer/CustomerEntertainment'));
const CustomerEvents = lazy(() => import('./pages/customer/CustomerEvents'));
const CustomerMallServices = lazy(() => import('./pages/customer/CustomerMallServices'));

// 11 Department-Specific Staff Pages (Lazy-loaded)
const StaffLayout = lazy(() => import('./pages/staff/StaffLayout'));
const StoreSalesStaffDashboard = lazy(() => import('./pages/staff/StoreSalesStaffDashboard'));
const CashierStaffDashboard = lazy(() => import('./pages/staff/CashierStaffDashboard'));
const ParkingStaffDashboard = lazy(() => import('./pages/staff/ParkingStaffDashboard'));
const FoodCourtStaffDashboard = lazy(() => import('./pages/staff/FoodCourtStaffDashboard'));
const CinemaStaffDashboard = lazy(() => import('./pages/staff/CinemaStaffDashboard'));
const EventStaffDashboard = lazy(() => import('./pages/staff/EventStaffDashboard'));
const InventoryStaffDashboard = lazy(() => import('./pages/staff/InventoryStaffDashboard'));
const HousekeepingStaffDashboard = lazy(() => import('./pages/staff/HousekeepingStaffDashboard'));
const MaintenanceStaffDashboard = lazy(() => import('./pages/staff/MaintenanceStaffDashboard'));
const SecurityStaffDashboard = lazy(() => import('./pages/staff/SecurityStaffDashboard'));
const CustomerSupportStaffDashboard = lazy(() => import('./pages/staff/CustomerSupportStaffDashboard'));

// Manager Pages (Lazy-loaded)
const ManagerLayout = lazy(() => import('./pages/manager/ManagerLayout'));
const ManagerDashboard = lazy(() => import('./pages/manager/ManagerDashboard'));
const ManagerFinancial = lazy(() => import('./pages/manager/ManagerFinancial'));
const ManagerRevenue = lazy(() => import('./pages/manager/ManagerRevenue'));
const ManagerSales = lazy(() => import('./pages/manager/ManagerSales'));
const ManagerEmployees = lazy(() => import('./pages/manager/ManagerEmployees'));
const ManagerAttendance = lazy(() => import('./pages/manager/ManagerAttendance'));
const ManagerShifts = lazy(() => import('./pages/manager/ManagerShifts'));
const ManagerStores = lazy(() => import('./pages/manager/ManagerStores'));
const ManagerInventory = lazy(() => import('./pages/manager/ManagerInventory'));
const ManagerCustomers = lazy(() => import('./pages/manager/ManagerCustomers'));
const ManagerTransactions = lazy(() => import('./pages/manager/ManagerTransactions'));
const ManagerOffers = lazy(() => import('./pages/manager/ManagerOffers'));
const ManagerReports = lazy(() => import('./pages/manager/ManagerReports'));
const ManagerAnalytics = lazy(() => import('./pages/manager/ManagerAnalytics'));
const ManagerSettings = lazy(() => import('./pages/manager/ManagerSettings'));

// CEO Pages (Lazy-loaded)
const CEOLayout = lazy(() => import('./pages/ceo/CEOLayout'));
const CEODashboard = lazy(() => import('./pages/ceo/CEODashboard'));
const CEOBusinessOverview = lazy(() => import('./pages/ceo/CEOBusinessOverview'));
const CEOFinancialPerformance = lazy(() => import('./pages/ceo/CEOFinancialPerformance'));
const CEORevenueAnalytics = lazy(() => import('./pages/ceo/CEORevenueAnalytics'));
const CEOProfitLoss = lazy(() => import('./pages/ceo/CEOProfitLoss'));
const CEOStorePerformance = lazy(() => import('./pages/ceo/CEOStorePerformance'));
const CEOEmployeePerformance = lazy(() => import('./pages/ceo/CEOEmployeePerformance'));
const CEOCustomerAnalytics = lazy(() => import('./pages/ceo/CEOCustomerAnalytics'));
const CEOSalesAnalytics = lazy(() => import('./pages/ceo/CEOSalesAnalytics'));
const CEOGrowthAnalytics = lazy(() => import('./pages/ceo/CEOGrowthAnalytics'));
const CEOReports = lazy(() => import('./pages/ceo/CEOReports'));
const CEOStrategicInsights = lazy(() => import('./pages/ceo/CEOStrategicInsights'));
const CEOSettings = lazy(() => import('./pages/ceo/CEOSettings'));

// Enterprise Operational & BMS Pages (Lazy-loaded for optimal bundle splitting)
const SmartEnergyGrid = lazy(() => import('./pages/operations/SmartEnergyGrid'));
const BuildingManagementHub = lazy(() => import('./pages/operations/BuildingManagementHub'));
const EmergencyCommandCenter = lazy(() => import('./pages/operations/EmergencyCommandCenter'));

// Commercial Leasing & Retail Standards
const TenantLeasingHub = lazy(() => import('./pages/manager/TenantLeasingHub'));
const StoreAuditCompliance = lazy(() => import('./pages/manager/StoreAuditCompliance'));

// VIP Customer Experience, Omnichannel & Gamification
const VIPPersonalShopper = lazy(() => import('./pages/customer/VIPPersonalShopper'));
const ClickAndCollectHub = lazy(() => import('./pages/customer/ClickAndCollectHub'));
const MallRewardsPlayground = lazy(() => import('./pages/customer/MallRewardsPlayground'));

// Financial Accounting & Vendor Procurement
const MallAccountingHub = lazy(() => import('./pages/finance/MallAccountingHub'));
const VendorProcurementHub = lazy(() => import('./pages/finance/VendorProcurementHub'));

// Spatial Analytics & Predictive Forecasting
const MallFootfallHeatmap = lazy(() => import('./pages/analytics/MallFootfallHeatmap'));
const PredictiveTenantForecasting = lazy(() => import('./pages/analytics/PredictiveTenantForecasting'));

// Staff Specialized Terminals
const ParkingALPRTerminal = lazy(() => import('./pages/staff/ParkingALPRTerminal'));
const CashierVaultReconciliation = lazy(() => import('./pages/staff/CashierVaultReconciliation'));
const FoodCourtKitchenTelemetry = lazy(() => import('./pages/staff/FoodCourtKitchenTelemetry'));
const ValetKeyTerminal = lazy(() => import('./pages/staff/ValetKeyTerminal'));

// CCTV Security Matrix & Guard Tour Operations
const CCTVCommandMatrix = lazy(() => import('./pages/operations/CCTVCommandMatrix'));
const GuardPatrolDispatch = lazy(() => import('./pages/operations/GuardPatrolDispatch'));
const HousekeepingAuditTerminal = lazy(() => import('./pages/operations/HousekeepingAuditTerminal'));

// Customer Digital Gift Cards & Cross-Shopping AI
const DigitalGiftCardsHub = lazy(() => import('./pages/customer/DigitalGiftCardsHub'));
const TenantFootfallConversionDeepDive = lazy(() => import('./pages/analytics/TenantFootfallConversionDeepDive'));

// Subterranean Dock Logistics, Vertical Transport & 3D Wayfinding
const DockLoadingManagement = lazy(() => import('./pages/operations/DockLoadingManagement'));
const EscalatorElevatorVerticalTransport = lazy(() => import('./pages/operations/EscalatorElevatorVerticalTransport'));
const Interactive3DWayfinding = lazy(() => import('./pages/public/Interactive3DWayfinding'));
const VirtualMallConciergeAI = lazy(() => import('./pages/customer/VirtualMallConciergeAI'));
const SecurityIncidentCommandWorkbench = lazy(() => import('./pages/staff/SecurityIncidentCommandWorkbench'));

// DOOH Signage, Fit-Out Permits, Lost & Found, and Executive ESG
const DigitalSignageAdManager = lazy(() => import('./pages/operations/DigitalSignageAdManager'));
const TenantFitOutPermitsHub = lazy(() => import('./pages/operations/TenantFitOutPermitsHub'));
const ShopperLostAndFoundHub = lazy(() => import('./pages/customer/ShopperLostAndFoundHub'));
const ExecutiveESGReporting = lazy(() => import('./pages/manager/ExecutiveESGReporting'));

// Facilities Asset Lifecycle, Ultrasonic Parking Guidance & VIP Salons
const FacilitiesAssetLifecycleHub = lazy(() => import('./pages/operations/FacilitiesAssetLifecycleHub'));
const ParkingUltrasonicSensorsHub = lazy(() => import('./pages/operations/ParkingUltrasonicSensorsHub'));
const PrivateVIPSalonSuites = lazy(() => import('./pages/customer/PrivateVIPSalonSuites'));

// Hydrological Utilities SCADA & Thermal Pickup Lockers
const WaterUtilityInfrastructureHub = lazy(() => import('./pages/operations/WaterUtilityInfrastructureHub'));
const ShopperSmartValetLockerPickup = lazy(() => import('./pages/customer/ShopperSmartValetLockerPickup'));

// CineMax IMAX Multiplex & Projection Telemetry
const CinemaBoxOfficeMultiplex = lazy(() => import('./pages/customer/CinemaBoxOfficeMultiplex'));
const CinemaProjectionBoothTelemetry = lazy(() => import('./pages/operations/CinemaProjectionBoothTelemetry'));

// Telecom 5G DAS & Enterprise WAN Telemetry
const TelecomNetworkInfrastructureHub = lazy(() => import('./pages/operations/TelecomNetworkInfrastructureHub'));

// Spatial Architectural Audio Tour & Acoustic Soundscapes
const MallCuratedAudioWalk = lazy(() => import('./pages/customer/MallCuratedAudioWalk'));

// Interactive Celebratory Gift Registry & Wishlist
const MallInteractiveGiftRegistry = lazy(() => import('./pages/customer/MallInteractiveGiftRegistry'));

// Autonomous Robotics Fleet SCADA & AR Virtual Fitting Room
const AutonomousRoboticsFleetCommand = lazy(() => import('./pages/operations/AutonomousRoboticsFleetCommand'));
const ShopperAugmentedRealityFittingRoom = lazy(() => import('./pages/customer/ShopperAugmentedRealityFittingRoom'));

// Main Public Layout wrapper
function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#171717] dark:bg-[#171717] text-[#F5F5F5] selection:bg-[#C9A227] selection:text-black transition-colors duration-200">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-[#D4AF37] focus:text-[#121212] focus:font-black focus:text-xs focus:shadow-xl"
      >
        Skip to main content
      </a>
      <Header />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <Outlet />
      </main>
      <Footer />
      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <StoreDataProvider>
          <MallOperationsProvider>
            <CartProvider>
              <WishlistProvider>
                <OrderProvider>
                  <NotificationProvider>
                    <ReviewProvider>
                      <BrowserRouter>
                        <Suspense fallback={<LoadingSpinner fullScreen label="Loading SmartMall module..." />}>
                          <Routes>
                          {/* All routes inside MainLayout */}
                          <Route element={<MainLayout />}>
                            {/* Public Store Pages */}
                            <Route path="/" element={<Home />} />
                            <Route path="/about" element={<About />} />
                            <Route path="/stores" element={<Stores />} />
                            <Route path="/stores/:storeId" element={<StoreDetails />} />
                            <Route path="/categories" element={<Categories />} />
                            <Route path="/products" element={<Products />} />
                            <Route path="/products/:productId" element={<ProductDetails />} />
                            <Route path="/offers" element={<Offers />} />
                            <Route path="/events" element={<Events />} />
                            <Route path="/floor-directory" element={<FloorDirectory />} />
                            <Route path="/mall-directory" element={<MallDirectory />} />
                            <Route path="/parking" element={<Parking />} />
                            <Route path="/food-court" element={<FoodCourt />} />
                            <Route path="/entertainment" element={<Entertainment />} />
                            <Route path="/contact" element={<Contact />} />
                            <Route path="/faq" element={<FAQ />} />
                            <Route path="/help-center" element={<HelpCenter />} />
                            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                            <Route path="/terms-conditions" element={<TermsConditions />} />

                            {/* Common Authentication Pages */}
                            <Route path="/login" element={<Login />} />
                            <Route path="/register" element={<Register />} />
                            <Route path="/forgot-password" element={<ForgotPassword />} />
                            <Route path="/reset-password" element={<ResetPassword />} />
                            <Route path="/email-verification" element={<EmailVerification />} />
                            <Route path="/change-password" element={<ChangePassword />} />

                            {/* Standalone Customer Checkout Funnel */}
                            <Route path="/customer/cart" element={<CustomerCart />} />
                            <Route path="/customer/checkout" element={<CustomerCheckout />} />
                            <Route path="/customer/orders/confirmation/:orderId" element={<OrderConfirmation />} />

                            {/* 1. CUSTOMER PORTAL (Role-Protected) */}
                            <Route element={<ProtectedRoute allowedRoles={['customer', 'manager', 'ceo', 'admin']} />}>
                              <Route path="/customer" element={<CustomerLayout />}>
                                <Route index element={<CustomerDashboard />} />
                                <Route path="profile" element={<CustomerProfile />} />
                                <Route path="addresses" element={<CustomerAddresses />} />
                                <Route path="wishlist" element={<CustomerWishlist />} />
                                <Route path="orders" element={<CustomerOrders />} />
                                <Route path="orders/:orderId" element={<CustomerOrderDetails />} />
                                <Route path="orders/:orderId/track" element={<CustomerOrderTracking />} />
                                <Route path="reviews" element={<CustomerReviews />} />
                                <Route path="notifications" element={<CustomerNotifications />} />
                                <Route path="coupons" element={<CustomerCoupons />} />
                                <Route path="payments" element={<CustomerPayments />} />
                                <Route path="parking" element={<CustomerParking />} />
                                <Route path="food-court" element={<CustomerFoodCourt />} />
                                <Route path="entertainment" element={<CustomerEntertainment />} />
                                <Route path="events" element={<CustomerEvents />} />
                                <Route path="services" element={<CustomerMallServices />} />
                                <Route path="vip-shopper" element={<VIPPersonalShopper />} />
                                <Route path="click-and-collect" element={<ClickAndCollectHub />} />
                                <Route path="rewards-playground" element={<MallRewardsPlayground />} />
                              </Route>
                            </Route>

                            {/* 2. DEPARTMENT-SPECIFIC STAFF PORTALS (Role-Protected) */}
                            <Route element={<StaffLayout />}>
                              {/* Store Sales Staff */}
                              <Route element={<ProtectedRoute allowedRoles={['store_sales', 'employee', 'manager', 'ceo', 'admin']} />}>
                                <Route path="/staff/store" element={<StoreSalesStaffDashboard />} />
                              </Route>

                              {/* Cashier / Counter Staff */}
                              <Route element={<ProtectedRoute allowedRoles={['cashier', 'manager', 'ceo', 'admin']} />}>
                                <Route path="/staff/cashier" element={<CashierStaffDashboard />} />
                              </Route>

                              {/* Parking Staff */}
                              <Route element={<ProtectedRoute allowedRoles={['parking_staff', 'manager', 'ceo', 'admin']} />}>
                                <Route path="/staff/parking" element={<ParkingStaffDashboard />} />
                              </Route>

                              {/* Food Court Staff */}
                              <Route element={<ProtectedRoute allowedRoles={['foodcourt_staff', 'manager', 'ceo', 'admin']} />}>
                                <Route path="/staff/foodcourt" element={<FoodCourtStaffDashboard />} />
                              </Route>

                              {/* Cinema Staff */}
                              <Route element={<ProtectedRoute allowedRoles={['cinema_staff', 'manager', 'ceo', 'admin']} />}>
                                <Route path="/staff/cinema" element={<CinemaStaffDashboard />} />
                              </Route>

                              {/* Event Staff */}
                              <Route element={<ProtectedRoute allowedRoles={['event_staff', 'manager', 'ceo', 'admin']} />}>
                                <Route path="/staff/event" element={<EventStaffDashboard />} />
                              </Route>

                              {/* Inventory Staff */}
                              <Route element={<ProtectedRoute allowedRoles={['inventory_staff', 'manager', 'ceo', 'admin']} />}>
                                <Route path="/staff/inventory" element={<InventoryStaffDashboard />} />
                              </Route>

                              {/* Housekeeping Staff */}
                              <Route element={<ProtectedRoute allowedRoles={['housekeeping_staff', 'manager', 'ceo', 'admin']} />}>
                                <Route path="/staff/housekeeping" element={<HousekeepingStaffDashboard />} />
                              </Route>

                              {/* Maintenance Staff */}
                              <Route element={<ProtectedRoute allowedRoles={['maintenance_staff', 'manager', 'ceo', 'admin']} />}>
                                <Route path="/staff/maintenance" element={<MaintenanceStaffDashboard />} />
                              </Route>

                              {/* Security Staff */}
                              <Route element={<ProtectedRoute allowedRoles={['security_staff', 'manager', 'ceo', 'admin']} />}>
                                <Route path="/staff/security" element={<SecurityStaffDashboard />} />
                              </Route>

                              {/* Customer Support Staff */}
                              <Route element={<ProtectedRoute allowedRoles={['support_staff', 'manager', 'ceo', 'admin']} />}>
                                <Route path="/staff/support" element={<CustomerSupportStaffDashboard />} />
                              </Route>

                              {/* Specialized Staff Terminals */}
                              <Route element={<ProtectedRoute allowedRoles={['parking_staff', 'manager', 'ceo', 'admin']} />}>
                                <Route path="/staff/parking-alpr" element={<ParkingALPRTerminal />} />
                              </Route>
                              <Route element={<ProtectedRoute allowedRoles={['cashier', 'manager', 'ceo', 'admin']} />}>
                                <Route path="/staff/cashier-vault" element={<CashierVaultReconciliation />} />
                              </Route>
                              <Route element={<ProtectedRoute allowedRoles={['foodcourt_staff', 'manager', 'ceo', 'admin']} />}>
                                <Route path="/staff/kitchen-telemetry" element={<FoodCourtKitchenTelemetry />} />
                              </Route>
                              <Route element={<ProtectedRoute allowedRoles={['parking_staff', 'manager', 'ceo', 'admin']} />}>
                                <Route path="/staff/valet-keys" element={<ValetKeyTerminal />} />
                              </Route>
                            </Route>

                            {/* Backward-compatibility for /employee */}
                            <Route path="/employee/*" element={<Navigate to="/staff/store" replace />} />

                            {/* 3. MANAGER PORTAL (Role-Protected) */}
                            <Route element={<ProtectedRoute allowedRoles={['manager', 'ceo', 'admin']} />}>
                              <Route path="/manager" element={<ManagerLayout />}>
                                <Route index element={<ManagerDashboard />} />
                                <Route path="financial" element={<ManagerFinancial />} />
                                <Route path="revenue" element={<ManagerRevenue />} />
                                <Route path="sales" element={<ManagerSales />} />
                                <Route path="employees" element={<ManagerEmployees />} />
                                <Route path="attendance" element={<ManagerAttendance />} />
                                <Route path="shifts" element={<ManagerShifts />} />
                                <Route path="stores" element={<ManagerStores />} />
                                <Route path="inventory" element={<ManagerInventory />} />
                                <Route path="customers" element={<ManagerCustomers />} />
                                <Route path="transactions" element={<ManagerTransactions />} />
                                <Route path="offers" element={<ManagerOffers />} />
                                <Route path="reports" element={<ManagerReports />} />
                                <Route path="analytics" element={<ManagerAnalytics />} />
                                <Route path="settings" element={<ManagerSettings />} />
                                <Route path="leasing" element={<TenantLeasingHub />} />
                                <Route path="compliance-audits" element={<StoreAuditCompliance />} />
                              </Route>
                            </Route>

                            {/* 4. CEO PORTAL (Role-Protected) */}
                            <Route element={<ProtectedRoute allowedRoles={['ceo']} />}>
                              <Route path="/ceo" element={<CEOLayout />}>
                                <Route index element={<CEODashboard />} />
                                <Route path="business" element={<CEOBusinessOverview />} />
                                <Route path="financial" element={<CEOFinancialPerformance />} />
                                <Route path="revenue" element={<CEORevenueAnalytics />} />
                                <Route path="profit-loss" element={<CEOProfitLoss />} />
                                <Route path="store-performance" element={<CEOStorePerformance />} />
                                <Route path="employee-performance" element={<CEOEmployeePerformance />} />
                                <Route path="customer-analytics" element={<CEOCustomerAnalytics />} />
                                <Route path="sales-analytics" element={<CEOSalesAnalytics />} />
                                <Route path="growth" element={<CEOGrowthAnalytics />} />
                                <Route path="reports" element={<CEOReports />} />
                                <Route path="strategic" element={<CEOStrategicInsights />} />
                                <Route path="settings" element={<CEOSettings />} />
                              </Route>
                            </Route>

                            {/* 5. ENTERPRISE OPERATIONS, BMS & EMERGENCY (Staff/Manager/CEO Access) */}
                            <Route element={<ProtectedRoute allowedRoles={['maintenance_staff', 'security_staff', 'housekeeping_staff', 'inventory_staff', 'manager', 'ceo', 'admin']} />}>
                              <Route path="/operations/energy-grid" element={<SmartEnergyGrid />} />
                              <Route path="/operations/bms-sensors" element={<BuildingManagementHub />} />
                              <Route path="/operations/emergency-command" element={<EmergencyCommandCenter />} />
                              <Route path="/operations/cctv-matrix" element={<CCTVCommandMatrix />} />
                              <Route path="/operations/guard-patrol" element={<GuardPatrolDispatch />} />
                              <Route path="/operations/housekeeping-audit" element={<HousekeepingAuditTerminal />} />
                              <Route path="/operations/dock-loading" element={<DockLoadingManagement />} />
                              <Route path="/operations/vertical-transport" element={<EscalatorElevatorVerticalTransport />} />
                              <Route path="/operations/signage-ads" element={<DigitalSignageAdManager />} />
                              <Route path="/operations/fitout-permits" element={<TenantFitOutPermitsHub />} />
                              <Route path="/operations/facilities-assets" element={<FacilitiesAssetLifecycleHub />} />
                              <Route path="/operations/parking-guidance" element={<ParkingUltrasonicSensorsHub />} />
                              <Route path="/operations/water-utility" element={<WaterUtilityInfrastructureHub />} />
                              <Route path="/operations/cinema-projection" element={<CinemaProjectionBoothTelemetry />} />
                              <Route path="/operations/telecom-network" element={<TelecomNetworkInfrastructureHub />} />
                              <Route path="/operations/robotics-fleet" element={<AutonomousRoboticsFleetCommand />} />
                            </Route>

                            {/* 6. FINANCIAL ACCOUNTING & PROCUREMENT (Finance/Manager/CEO Access) */}
                            <Route element={<ProtectedRoute allowedRoles={['manager', 'ceo', 'admin', 'cashier']} />}>
                              <Route path="/finance/accounting-ledger" element={<MallAccountingHub />} />
                              <Route path="/finance/procurement" element={<VendorProcurementHub />} />
                            </Route>

                            {/* 7. SPATIAL DENSITY HEATMAP & PREDICTIVE FORECASTING */}
                            <Route element={<ProtectedRoute allowedRoles={['manager', 'ceo', 'admin']} />}>
                              <Route path="/analytics/footfall-heatmap" element={<MallFootfallHeatmap />} />
                              <Route path="/analytics/predictive-forecasting" element={<PredictiveTenantForecasting />} />
                              <Route path="/analytics/tenant-affinity" element={<TenantFootfallConversionDeepDive />} />
                              <Route path="/analytics/esg" element={<ExecutiveESGReporting />} />
                            </Route>

                            {/* Specialized Security Staff Workbench */}
                            <Route element={<ProtectedRoute allowedRoles={['security_staff', 'manager', 'ceo', 'admin']} />}>
                              <Route path="/staff/security-workbench" element={<SecurityIncidentCommandWorkbench />} />
                            </Route>

                            {/* Public shortcuts for VIP Experience, Gift Cards, 3D Wayfinding, Lost & Found, Lockers, Cinema & Concierge */}
                            <Route path="/vip-shopper" element={<VIPPersonalShopper />} />
                            <Route path="/click-and-collect" element={<ClickAndCollectHub />} />
                            <Route path="/rewards-playground" element={<MallRewardsPlayground />} />
                            <Route path="/gift-cards" element={<DigitalGiftCardsHub />} />
                            <Route path="/customer/gift-cards" element={<DigitalGiftCardsHub />} />
                            <Route path="/wayfinding" element={<Interactive3DWayfinding />} />
                            <Route path="/concierge-ai" element={<VirtualMallConciergeAI />} />
                            <Route path="/customer/concierge-ai" element={<VirtualMallConciergeAI />} />
                            <Route path="/lost-and-found" element={<ShopperLostAndFoundHub />} />
                            <Route path="/customer/lost-and-found" element={<ShopperLostAndFoundHub />} />
                            <Route path="/vip-salons" element={<PrivateVIPSalonSuites />} />
                            <Route path="/customer/vip-salons" element={<PrivateVIPSalonSuites />} />
                            <Route path="/smart-lockers" element={<ShopperSmartValetLockerPickup />} />
                            <Route path="/customer/smart-lockers" element={<ShopperSmartValetLockerPickup />} />
                            <Route path="/cinema" element={<CinemaBoxOfficeMultiplex />} />
                            <Route path="/customer/cinema" element={<CinemaBoxOfficeMultiplex />} />
                            <Route path="/audio-tour" element={<MallCuratedAudioWalk />} />
                            <Route path="/customer/audio-tour" element={<MallCuratedAudioWalk />} />
                            <Route path="/registry" element={<MallInteractiveGiftRegistry />} />
                            <Route path="/customer/registry" element={<MallInteractiveGiftRegistry />} />
                            <Route path="/ar-fitting-room" element={<ShopperAugmentedRealityFittingRoom />} />
                            <Route path="/customer/ar-fitting-room" element={<ShopperAugmentedRealityFittingRoom />} />
                          </Route>

                          {/* Fallback */}
                          <Route path="*" element={<Navigate to="/" replace />} />
                          </Routes>
                        </Suspense>
                      </BrowserRouter>
                    </ReviewProvider>
                  </NotificationProvider>
                </OrderProvider>
              </WishlistProvider>
            </CartProvider>
          </MallOperationsProvider>
        </StoreDataProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
