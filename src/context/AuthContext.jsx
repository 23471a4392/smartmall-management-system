import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialUsers } from '../data/initialUsers';
import {
  getLockoutStatus,
  recordFailedAttempt,
  clearFailedAttempts,
  recordAuthAuditEvent
} from '../utils/authSecurity';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  // Users database persisted in localStorage
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('smartmall_users_db');
    if (!saved) return initialUsers;

    try {
      const parsed = JSON.parse(saved);
      // Ensure key new staff accounts exist in storage
      const hasCustomer = parsed.some(u => u.email === 'customer@gmail.com');
      const hasStoreStaff = parsed.some(u => u.email === 'store.staff@gmail.com');
      const hasCashier = parsed.some(u => u.email === 'cashier.staff@gmail.com');
      const hasParking = parsed.some(u => u.email === 'parking.staff@gmail.com');
      const hasFood = parsed.some(u => u.email === 'foodcourt.staff@gmail.com');
      const hasCinema = parsed.some(u => u.email === 'cinema.staff@gmail.com');
      const hasEvent = parsed.some(u => u.email === 'event.staff@gmail.com');
      const hasInventory = parsed.some(u => u.email === 'inventory.staff@gmail.com');
      const hasHouse = parsed.some(u => u.email === 'housekeeping.staff@gmail.com');
      const hasMaint = parsed.some(u => u.email === 'maintenance.staff@gmail.com');
      const hasSec = parsed.some(u => u.email === 'security.staff@gmail.com');
      const hasSupp = parsed.some(u => u.email === 'support.staff@gmail.com');
      const hasMgr = parsed.some(u => u.email === 'manager@gmail.com');
      const hasCeo = parsed.some(u => u.email === 'ceo@gmail.com');

      if (!hasCustomer || !hasStoreStaff || !hasCashier || !hasParking || !hasFood || !hasCinema || !hasEvent || !hasInventory || !hasHouse || !hasMaint || !hasSec || !hasSupp || !hasMgr || !hasCeo) {
        return initialUsers;
      }
      return parsed;
    } catch {
      return initialUsers;
    }
  });

  // Current active user session (default to Alice Customer or saved)
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('smartmall_active_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return initialUsers[0];
      }
    }
    return initialUsers[0]; // Customer
  });

  useEffect(() => {
    localStorage.setItem('smartmall_users_db', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('smartmall_active_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('smartmall_active_user');
    }
  }, [currentUser]);

  // Login handler with role auto-detection, lockout guard, and audit logging
  const login = (email, password) => {
    if (!email || !password) {
      return { success: false, message: 'Invalid email or password.' };
    }

    const cleanEmail = email.toLowerCase().trim();
    const lockState = getLockoutStatus(cleanEmail);
    if (lockState.locked) {
      recordAuthAuditEvent({ email: cleanEmail, eventType: 'LOGIN_BLOCKED_LOCKOUT', success: false });
      return { success: false, message: 'Too many failed attempts. Please wait a few minutes and try again.' };
    }

    const foundUser = users.find(
      u => u.email.toLowerCase() === cleanEmail && u.password === password
    );

    if (foundUser) {
      if (foundUser.status === 'suspended') {
        recordAuthAuditEvent({ email: cleanEmail, eventType: 'LOGIN_SUSPENDED', role: foundUser.role, success: false });
        return { success: false, message: 'Invalid email or password.' };
      }
      clearFailedAttempts(cleanEmail);
      recordAuthAuditEvent({ email: cleanEmail, eventType: 'LOGIN_SUCCESS', role: foundUser.role, success: true });
      setCurrentUser(foundUser);
      return { success: true, user: foundUser, role: foundUser.role };
    }

    recordFailedAttempt(cleanEmail);
    recordAuthAuditEvent({ email: cleanEmail, eventType: 'LOGIN_FAILED', success: false });
    return { success: false, message: 'Invalid email or password.' };
  };

  // Register handler for new customers or staff
  const register = (userData) => {
    const exists = users.some(u => u.email.toLowerCase() === userData.email.toLowerCase().trim());
    if (exists) {
      return { success: false, message: 'An account with this email address already exists.' };
    }

    const newUser = {
      id: `usr-${userData.role || 'customer'}-${Date.now()}`,
      name: userData.name,
      email: userData.email.trim(),
      password: userData.password,
      role: userData.role || 'customer',
      avatar: userData.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      phone: userData.phone || '+1 (555) 000-0000',
      status: 'active',
      joinedDate: new Date().toISOString().slice(0, 10),
      loyaltyPoints: 100,
      addresses: [
        {
          id: `addr-${Date.now()}`,
          title: 'Primary Residence',
          name: userData.name,
          phone: userData.phone || '+1 (555) 000-0000',
          street: userData.street || '100 Grand Boulevard',
          city: userData.city || 'Metro City',
          state: userData.state || 'California',
          zipCode: userData.zipCode || '90210',
          country: 'United States',
          isDefault: true
        }
      ]
    };

    const updated = [...users, newUser];
    setUsers(updated);
    setCurrentUser(newUser);
    return { success: true, user: newUser };
  };

  // Logout handler
  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('smartmall_active_user');
  };

  // Update profile handler
  const updateProfile = (updatedFields) => {
    if (!currentUser) return;
    const updatedUser = { ...currentUser, ...updatedFields };
    setCurrentUser(updatedUser);
    setUsers(prev => prev.map(u => (u.id === currentUser.id ? updatedUser : u)));
    return updatedUser;
  };

  // Address CRUD for customer
  const addAddress = (address) => {
    if (!currentUser) return;
    const newAddr = {
      id: `addr-${Date.now()}`,
      ...address,
      isDefault: (currentUser.addresses || []).length === 0 ? true : address.isDefault
    };

    let updatedAddresses = [...(currentUser.addresses || [])];
    if (newAddr.isDefault) {
      updatedAddresses = updatedAddresses.map(a => ({ ...a, isDefault: false }));
    }
    updatedAddresses.push(newAddr);

    updateProfile({ addresses: updatedAddresses });
  };

  const updateAddress = (addressId, updatedAddress) => {
    if (!currentUser) return;
    let updatedAddresses = (currentUser.addresses || []).map(a => {
      if (a.id === addressId) {
        return { ...a, ...updatedAddress };
      }
      return updatedAddress.isDefault ? { ...a, isDefault: false } : a;
    });
    updateProfile({ addresses: updatedAddresses });
  };

  const deleteAddress = (addressId) => {
    if (!currentUser) return;
    let filtered = (currentUser.addresses || []).filter(a => a.id !== addressId);
    if (filtered.length > 0 && !filtered.some(a => a.isDefault)) {
      filtered[0].isDefault = true;
    }
    updateProfile({ addresses: filtered });
  };

  const setDefaultAddress = (addressId) => {
    if (!currentUser) return;
    const updatedAddresses = (currentUser.addresses || []).map(a => ({
      ...a,
      isDefault: a.id === addressId
    }));
    updateProfile({ addresses: updatedAddresses });
  };

  const changePassword = (currentPass, newPass) => {
    if (!currentUser) return { success: false, message: 'Not logged in' };
    if (currentUser.password !== currentPass) {
      return { success: false, message: 'Current password does not match.' };
    }
    updateProfile({ password: newPass });
    return { success: true, message: 'Password updated successfully!' };
  };

  return (
    <AuthContext.Provider
      value={{
        users,
        setUsers,
        currentUser,
        role: currentUser?.role || 'guest',
        isAuthenticated: !!currentUser,
        login,
        register,
        logout,
        updateProfile,
        addAddress,
        updateAddress,
        deleteAddress,
        setDefaultAddress,
        changePassword
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
