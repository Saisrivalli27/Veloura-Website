import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';

export interface Address {
  id: string;
  name: string; // The backend uses recipientName, but frontend expects name. Let's map it.
  phone: string;
  email: string;
  house: string; // Map to addressLine1
  street: string; // Map to addressLine2
  city: string;
  state: string;
  pin: string; // Map to postalCode
  type: 'Home' | 'Work' | 'Other'; // Not natively supported, maybe append to street or ignore
  isDefault: boolean;
}

interface AddressContextType {
  addresses: Address[];
  addAddress: (address: Omit<Address, 'id'>) => Promise<Address | null>;
  editAddress: (id: string, updatedAddress: Omit<Address, 'id'>) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  loading: boolean;
}

const AddressContext = createContext<AddressContextType | undefined>(undefined);

export const AddressProvider = ({ children }: { children: ReactNode }) => {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      fetchAddresses();
    } else {
      setAddresses([]);
      setLoading(false);
    }
  }, [isAuthenticated]);

  const mapToFrontend = (backendAddress: any): Address => ({
    id: backendAddress.id,
    name: backendAddress.recipientName,
    phone: backendAddress.phone,
    email: '', // Backend doesn't store email
    house: backendAddress.addressLine1,
    street: backendAddress.addressLine2 || '',
    city: backendAddress.city,
    state: backendAddress.state,
    pin: backendAddress.postalCode,
    type: (backendAddress.type as 'Home' | 'Work' | 'Other') || 'Home',
    isDefault: backendAddress.isDefault || false
  });

  const mapToBackend = (frontendAddress: any) => ({
    recipientName: frontendAddress.name,
    phone: frontendAddress.phone,
    addressLine1: frontendAddress.house,
    addressLine2: frontendAddress.street,
    city: frontendAddress.city,
    state: frontendAddress.state,
    postalCode: frontendAddress.pin,
    country: "India", // Default country
    type: frontendAddress.type || "Home",
    isDefault: frontendAddress.isDefault
  });

  const fetchAddresses = async () => {
    setLoading(true);
    try {
      const response = await axios.get('/api/addresses');
      setAddresses(response.data.map(mapToFrontend));
    } catch (e) {
      console.error('Failed to load addresses from backend', e);
    } finally {
      setLoading(false);
    }
  };

  const addAddress = async (addressData: Omit<Address, 'id'>): Promise<Address | null> => {
    if (!isAuthenticated) return null;
    try {
      const response = await axios.post('/api/addresses', mapToBackend(addressData));
      const newAddress = mapToFrontend(response.data);
      await fetchAddresses();
      return newAddress;
    } catch (e: any) {
      console.error('Failed to add address', e);
      throw new Error(e.response?.data?.message || 'Failed to add address. Please check your inputs.');
    }
  };

  const editAddress = async (id: string, addressData: Omit<Address, 'id'>) => {
    if (!isAuthenticated) return;
    try {
      await axios.put(`/api/addresses/${id}`, mapToBackend(addressData));
      fetchAddresses();
    } catch (e) {
      console.error('Failed to edit address', e);
    }
  };

  const deleteAddress = async (id: string) => {
    if (!isAuthenticated) return;
    try {
      await axios.delete(`/api/addresses/${id}`);
      fetchAddresses();
    } catch (e) {
      console.error('Failed to delete address', e);
    }
  };

  const setDefaultAddress = async (id: string) => {
    if (!isAuthenticated) return;
    const addrToUpdate = addresses.find(a => a.id === id);
    if (addrToUpdate) {
      await editAddress(id, { ...addrToUpdate, isDefault: true });
    }
  };

  return (
    <AddressContext.Provider value={{ addresses, addAddress, editAddress, deleteAddress, setDefaultAddress, loading }}>
      {children}
    </AddressContext.Provider>
  );
};

export const useAddress = () => {
  const context = useContext(AddressContext);
  if (context === undefined) {
    throw new Error('useAddress must be used within an AddressProvider');
  }
  return context;
};
