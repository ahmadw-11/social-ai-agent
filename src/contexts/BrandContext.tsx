
import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { Brand } from '@/types/auth';
import { useAuth } from './AuthContext';
import { brandService } from '@/services/api';

interface BrandContextType {
  selectedBrand: Brand | null;
  setSelectedBrand: (brand: Brand | null) => void;
  availableBrands: Brand[];
}

const BrandContext = createContext<BrandContextType | undefined>(undefined);

export const useBrand = () => {
  const context = useContext(BrandContext);
  if (context === undefined) {
    throw new Error('useBrand must be used within a BrandProvider');
  }
  return context;
};

interface BrandProviderProps {
  children: ReactNode;
}

export const BrandProvider: React.FC<BrandProviderProps> = ({ children }) => {
  const { user } = useAuth();
  const [selectedBrand, setSelectedBrand] = useState<Brand | null>(null);
  const [availableBrands, setAvailableBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(false);

  // Fetch brands from API when user is agency
  useEffect(() => {
    const fetchBrands = async () => {
      if (user?.userType === 'agency') {
        try {
          setLoading(true);
          const brands = await brandService.getAllBrands();
          setAvailableBrands(brands);
        } catch (error) {
          console.error('Failed to fetch brands:', error);
          setAvailableBrands([]);
        } finally {
          setLoading(false);
        }
      } else {
        setAvailableBrands([]);
      }
    };

    fetchBrands();
  }, [user]);

  // Auto-select first brand if none selected and user is agency
  useEffect(() => {
    if (user?.userType === 'agency' && !selectedBrand && availableBrands.length > 0) {
      setSelectedBrand(availableBrands[0]);
    }
  }, [user, selectedBrand, availableBrands]);

  return (
    <BrandContext.Provider value={{
      selectedBrand,
      setSelectedBrand,
      availableBrands
    }}>
      {children}
    </BrandContext.Provider>
  );
};
