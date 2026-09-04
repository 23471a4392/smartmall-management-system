import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialCategories } from '../data/initialCategories';
import { initialStores } from '../data/initialStores';
import { getAllProducts } from '../data/initialProducts';
import { getAllOffers } from '../data/initialOffers';
import { initialCoupons } from '../data/initialCoupons';
import {
  initialFloorsData,
  initialParkingZones,
  initialFoodCourtEateries,
  initialMoviesList,
  initialEventsList
} from '../data/initialMallData';
import { initialAuditLogs, initialWebsiteSettings } from '../data/initialLogs';

const StoreDataContext = createContext();

export function StoreDataProvider({ children }) {
  // Products state
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('smartmall_products_db');
    return saved ? JSON.parse(saved) : getAllProducts();
  });

  // Stores state
  const [stores, setStores] = useState(() => {
    const saved = localStorage.getItem('smartmall_stores_db');
    return saved ? JSON.parse(saved) : initialStores;
  });

  // Categories state
  const [categories, setCategories] = useState(() => {
    const saved = localStorage.getItem('smartmall_categories_db');
    return saved ? JSON.parse(saved) : initialCategories;
  });

  // Offers state
  const [offers, setOffers] = useState(() => {
    const saved = localStorage.getItem('smartmall_offers_db');
    return saved ? JSON.parse(saved) : getAllOffers();
  });

  // Coupons state
  const [coupons, setCoupons] = useState(() => {
    const saved = localStorage.getItem('smartmall_coupons_db');
    return saved ? JSON.parse(saved) : initialCoupons;
  });

  // Mall Floors state
  const [floors, setFloors] = useState(() => {
    const saved = localStorage.getItem('smartmall_floors_db');
    return saved ? JSON.parse(saved) : initialFloorsData;
  });

  // Parking Zones state
  const [parkingZones, setParkingZones] = useState(() => {
    const saved = localStorage.getItem('smartmall_parking_db');
    return saved ? JSON.parse(saved) : initialParkingZones;
  });

  // Food Court Eateries state
  const [foodCourt, setFoodCourt] = useState(() => {
    const saved = localStorage.getItem('smartmall_foodcourt_db');
    return saved ? JSON.parse(saved) : initialFoodCourtEateries;
  });

  // Movies state
  const [movies, setMovies] = useState(() => {
    const saved = localStorage.getItem('smartmall_movies_db');
    return saved ? JSON.parse(saved) : initialMoviesList;
  });

  // Events state
  const [events, setEvents] = useState(() => {
    const saved = localStorage.getItem('smartmall_events_db');
    return saved ? JSON.parse(saved) : initialEventsList;
  });

  // Audit Logs state
  const [auditLogs, setAuditLogs] = useState(() => {
    const saved = localStorage.getItem('smartmall_audit_logs');
    return saved ? JSON.parse(saved) : initialAuditLogs;
  });

  // Website Settings state
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('smartmall_settings');
    return saved ? JSON.parse(saved) : initialWebsiteSettings;
  });

  // LocalStorage synchronizers
  useEffect(() => {
    localStorage.setItem('smartmall_products_db', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('smartmall_stores_db', JSON.stringify(stores));
  }, [stores]);

  useEffect(() => {
    localStorage.setItem('smartmall_categories_db', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem('smartmall_offers_db', JSON.stringify(offers));
  }, [offers]);

  useEffect(() => {
    localStorage.setItem('smartmall_coupons_db', JSON.stringify(coupons));
  }, [coupons]);

  useEffect(() => {
    localStorage.setItem('smartmall_floors_db', JSON.stringify(floors));
  }, [floors]);

  useEffect(() => {
    localStorage.setItem('smartmall_parking_db', JSON.stringify(parkingZones));
  }, [parkingZones]);

  useEffect(() => {
    localStorage.setItem('smartmall_foodcourt_db', JSON.stringify(foodCourt));
  }, [foodCourt]);

  useEffect(() => {
    localStorage.setItem('smartmall_movies_db', JSON.stringify(movies));
  }, [movies]);

  useEffect(() => {
    localStorage.setItem('smartmall_events_db', JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem('smartmall_audit_logs', JSON.stringify(auditLogs));
  }, [auditLogs]);

  useEffect(() => {
    localStorage.setItem('smartmall_settings', JSON.stringify(settings));
  }, [settings]);

  // Log action helper
  const addAuditLog = (action, details, user = 'Current User', role = 'user') => {
    const newLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString(),
      user,
      role,
      action,
      details,
      ipAddress: '192.168.1.1',
      status: 'success'
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  // Product CRUD
  const addProduct = (productData) => {
    const newId = `prod-${Date.now()}`;
    const slug = productData.name.toLowerCase().replace(/[^a-z0-9]/g, '-');
    const discount = Number(productData.discountPercentage || 0);
    const price = Number(productData.price);
    const finalPrice = discount > 0 ? parseFloat((price * (1 - discount / 100)).toFixed(2)) : price;

    const newProd = {
      id: newId,
      slug,
      rating: 5.0,
      reviewCount: 0,
      isAvailable: true,
      images: productData.images && productData.images.length > 0 ? productData.images : ["https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80"],
      tags: productData.tags || ["New Arrival"],
      specifications: productData.specifications || {},
      ...productData,
      price,
      discountPercentage: discount,
      finalPrice,
      stock: Number(productData.stock || 10)
    };

    setProducts(prev => [newProd, ...prev]);
    addAuditLog('ADD_PRODUCT', `Added product "${newProd.name}" (${newProd.id})`);
    return newProd;
  };

  const updateProduct = (productId, updatedData) => {
    const discount = Number(updatedData.discountPercentage || 0);
    const price = Number(updatedData.price);
    const finalPrice = discount > 0 ? parseFloat((price * (1 - discount / 100)).toFixed(2)) : price;

    setProducts(prev =>
      prev.map(p => {
        if (p.id === productId) {
          return {
            ...p,
            ...updatedData,
            price,
            discountPercentage: discount,
            finalPrice,
            stock: Number(updatedData.stock !== undefined ? updatedData.stock : p.stock)
          };
        }
        return p;
      })
    );
    addAuditLog('UPDATE_PRODUCT', `Updated product details for ID: ${productId}`);
  };

  const updateProductStock = (productId, newStock) => {
    setProducts(prev =>
      prev.map(p => (p.id === productId ? { ...p, stock: Number(newStock), isAvailable: Number(newStock) > 0 } : p))
    );
    addAuditLog('UPDATE_STOCK', `Updated stock for ${productId} to ${newStock}`);
  };

  const deleteProduct = (productId) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
    addAuditLog('DELETE_PRODUCT', `Deleted product with ID: ${productId}`);
  };

  // Store CRUD
  const addStore = (storeData) => {
    const newId = `store-${storeData.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}-${Date.now().toString().slice(-4)}`;
    const newStore = {
      id: newId,
      slug: storeData.name.toLowerCase().replace(/[^a-z0-9]/g, '-'),
      rating: 5.0,
      reviewCount: 0,
      activeOffersCount: 0,
      featured: false,
      logo: storeData.logo || "https://images.unsplash.com/photo-1529720317453-c8da503f2051?auto=format&fit=crop&w=200&q=80",
      banner: storeData.banner || "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
      ...storeData
    };
    setStores(prev => [...prev, newStore]);
    addAuditLog('ADD_STORE', `Created new store: ${newStore.name}`);
    return newStore;
  };

  const updateStore = (storeId, updatedFields) => {
    setStores(prev => prev.map(s => (s.id === storeId ? { ...s, ...updatedFields } : s)));
    addAuditLog('UPDATE_STORE', `Updated store info: ${storeId}`);
  };

  const deleteStore = (storeId) => {
    setStores(prev => prev.filter(s => s.id !== storeId));
    addAuditLog('DELETE_STORE', `Removed store: ${storeId}`);
  };

  // Category CRUD
  const addCategory = (categoryData) => {
    const newId = `cat-${categoryData.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`;
    const newCat = {
      id: newId,
      slug: categoryData.name.toLowerCase().replace(/[^a-z0-9]/g, '-'),
      itemCount: 0,
      featured: false,
      icon: categoryData.icon || "ShoppingBag",
      image: categoryData.image || "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=600&q=80",
      subcategories: categoryData.subcategories || [],
      ...categoryData
    };
    setCategories(prev => [...prev, newCat]);
    addAuditLog('ADD_CATEGORY', `Created category: ${newCat.name}`);
    return newCat;
  };

  const updateCategory = (categoryId, updatedData) => {
    setCategories(prev => prev.map(c => (c.id === categoryId ? { ...c, ...updatedData } : c)));
    addAuditLog('UPDATE_CATEGORY', `Updated category: ${categoryId}`);
  };

  const deleteCategory = (categoryId) => {
    setCategories(prev => prev.filter(c => c.id !== categoryId));
    addAuditLog('DELETE_CATEGORY', `Deleted category: ${categoryId}`);
  };

  // Coupon CRUD
  const addCoupon = (couponData) => {
    const newCoupon = {
      id: `coup-${Date.now()}`,
      isActive: true,
      usedCount: 0,
      ...couponData,
      code: couponData.code.toUpperCase().trim()
    };
    setCoupons(prev => [newCoupon, ...prev]);
    addAuditLog('ADD_COUPON', `Created coupon code: ${newCoupon.code}`);
    return newCoupon;
  };

  const updateCoupon = (couponId, updatedFields) => {
    setCoupons(prev => prev.map(c => (c.id === couponId ? { ...c, ...updatedFields } : c)));
    addAuditLog('UPDATE_COUPON', `Updated coupon: ${couponId}`);
  };

  const deleteCoupon = (couponId) => {
    setCoupons(prev => prev.filter(c => c.id !== couponId));
    addAuditLog('DELETE_COUPON', `Deleted coupon: ${couponId}`);
  };

  // Offer CRUD
  const addOffer = (offerData) => {
    const newOffer = {
      id: `off-${Date.now()}`,
      slug: offerData.title.toLowerCase().replace(/[^a-z0-9]/g, '-'),
      ...offerData
    };
    setOffers(prev => [newOffer, ...prev]);
    addAuditLog('ADD_OFFER', `Created promotional offer: ${newOffer.title}`);
    return newOffer;
  };

  const updateOffer = (offerId, updatedFields) => {
    setOffers(prev => prev.map(o => (o.id === offerId ? { ...o, ...updatedFields } : o)));
    addAuditLog('UPDATE_OFFER', `Updated offer: ${offerId}`);
  };

  const deleteOffer = (offerId) => {
    setOffers(prev => prev.filter(o => o.id !== offerId));
    addAuditLog('DELETE_OFFER', `Deleted offer: ${offerId}`);
  };

  // Event RSVP & Registration
  const registerForEvent = (eventId, attendeeInfo) => {
    setEvents(prev =>
      prev.map(e => {
        if (e.id === eventId) {
          return {
            ...e,
            registeredAttendees: (e.registeredAttendees || 0) + 1,
            seatsAvailable: Math.max(0, (e.seatsAvailable || 0) - 1)
          };
        }
        return e;
      })
    );
    addAuditLog('EVENT_RSVP', `User registered for event: ${eventId}`);
    return { success: true, message: 'Successfully RSVP’d for event!' };
  };

  // Parking Slot Booking Simulation
  const bookParkingSlot = (zoneId, slotId, vehiclePlate, hours) => {
    let bookedZoneName = '';
    setParkingZones(prev =>
      prev.map(zone => {
        if (zone.zoneId === zoneId) {
          bookedZoneName = zone.name;
          const updatedSlots = zone.slots.map(s => {
            if (s.slotId === slotId) {
              return { ...s, status: 'reserved', bookedPlate: vehiclePlate };
            }
            return s;
          });
          return {
            ...zone,
            availableSpots: Math.max(0, zone.availableSpots - 1),
            reservedSpots: zone.reservedSpots + 1,
            slots: updatedSlots
          };
        }
        return zone;
      })
    );
    addAuditLog('PARKING_RESERVATION', `Reserved bay ${slotId} in ${bookedZoneName} for vehicle ${vehiclePlate}`);
    return { success: true, slotId, zoneId, vehiclePlate, hours };
  };

  // Reset all databases to default seed state
  const resetToFactoryDefaults = () => {
    localStorage.removeItem('smartmall_products_db');
    localStorage.removeItem('smartmall_stores_db');
    localStorage.removeItem('smartmall_categories_db');
    localStorage.removeItem('smartmall_offers_db');
    localStorage.removeItem('smartmall_coupons_db');
    localStorage.removeItem('smartmall_floors_db');
    localStorage.removeItem('smartmall_parking_db');
    localStorage.removeItem('smartmall_foodcourt_db');
    localStorage.removeItem('smartmall_movies_db');
    localStorage.removeItem('smartmall_events_db');
    localStorage.removeItem('smartmall_audit_logs');
    localStorage.removeItem('smartmall_settings');
    localStorage.removeItem('smartmall_orders_db');

    setProducts(getAllProducts());
    setStores(initialStores);
    setCategories(initialCategories);
    setOffers(getAllOffers());
    setCoupons(initialCoupons);
    setFloors(initialFloorsData);
    setParkingZones(initialParkingZones);
    setFoodCourt(initialFoodCourtEateries);
    setMovies(initialMoviesList);
    setEvents(initialEventsList);
    setAuditLogs(initialAuditLogs);
    setSettings(initialWebsiteSettings);

    window.location.reload();
  };

  return (
    <StoreDataContext.Provider
      value={{
        products,
        stores,
        categories,
        offers,
        coupons,
        floors,
        parkingZones,
        foodCourt,
        movies,
        events,
        auditLogs,
        settings,
        setSettings,
        addProduct,
        updateProduct,
        updateProductStock,
        deleteProduct,
        addStore,
        updateStore,
        deleteStore,
        addCategory,
        updateCategory,
        deleteCategory,
        addCoupon,
        updateCoupon,
        deleteCoupon,
        addOffer,
        updateOffer,
        deleteOffer,
        registerForEvent,
        bookParkingSlot,
        addAuditLog,
        resetToFactoryDefaults
      }}
    >
      {children}
    </StoreDataContext.Provider>
  );
}

export const useStoreData = () => useContext(StoreDataContext);
