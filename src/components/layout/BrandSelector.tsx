
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Building2 } from 'lucide-react';
import { useBrand } from '@/contexts/BrandContext';
import { useAuth } from '@/contexts/AuthContext';

export const BrandSelector = () => {
  const { user } = useAuth();
  const { selectedBrand, setSelectedBrand, availableBrands } = useBrand();

  if (user?.userType !== 'agency') {
    return null;
  }

  return (
    <div className="flex items-center space-x-3">
      <div className="flex items-center space-x-2">
        <Building2 className="h-4 w-4 text-gray-500" />
        <span className="text-sm font-medium text-gray-700">Brand:</span>
      </div>
      <Select 
        value={selectedBrand?.id || ''} 
        onValueChange={(brandId) => {
          const brand = availableBrands.find(b => b.id === brandId);
          setSelectedBrand(brand || null);
        }}
      >
        <SelectTrigger className="w-48">
          <SelectValue placeholder="Select a brand" />
        </SelectTrigger>
        <SelectContent className="bg-white">
          {availableBrands.map((brand) => (
            <SelectItem key={brand.id} value={brand.id}>
              <div className="flex items-center justify-between w-full">
                <span>{brand.name}</span>
                <Badge variant="secondary" className="ml-2 text-xs">
                  {brand.industry}
                </Badge>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};
