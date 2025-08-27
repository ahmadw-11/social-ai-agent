import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Eye, Edit, Trash2, Building2, MapPin, Clock, Hash, Plus, Upload, X } from 'lucide-react';
import { brandService } from '@/services/api';
import { Brand } from '@/types/auth';
import { useToast } from '@/hooks/use-toast';
import { useBrand } from '@/contexts/BrandContext';

const Brands = () => {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedBrand, setSelectedBrand] = useState<Brand | null>(null);
  const [editingBrand, setEditingBrand] = useState<Brand | null>(null);
  const [deletingBrand, setDeletingBrand] = useState<Brand | null>(null);
  const [creatingBrand, setCreatingBrand] = useState(false);
  const [viewMode, setViewMode] = useState<'list' | 'detail'>('list');
  const { toast } = useToast();
  const { setSelectedBrand: setGlobalSelectedBrand } = useBrand();

  // Form state for editing
  const [editForm, setEditForm] = useState({
    name: '',
    industry: '',
    timezone: '',
    country: '',
    about: '',
    hashtags: '',
    logo: null as File | null
  });

  // Form state for creating
  const [createForm, setCreateForm] = useState({
    name: '',
    industry: '',
    timezone: '',
    country: '',
    about: '',
    logoFile: null as File | null,
    logoPreview: null as string | null
  });

  useEffect(() => {
    fetchBrands();
  }, []);

  const fetchBrands = async () => {
    try {
      setLoading(true);
      const data = await brandService.getAllBrands();
      setBrands(data);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch brands",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleView = (brand: Brand) => {
    setSelectedBrand(brand);
    setViewMode('detail');
  };

  const handleEdit = (brand: Brand) => {
    setEditingBrand(brand);
    setEditForm({
      name: brand.name,
      industry: brand.industry,
      timezone: brand.timezone,
      country: brand.country || '',
      about: brand.about || '',
      hashtags: brand.hashtags?.join(', ') || '',
      logo: null
    });
  };

  const handleDelete = async () => {
    if (!deletingBrand) return;
    
    try {
      await brandService.deleteBrand(deletingBrand.id);
      setBrands(prev => prev.filter(b => b.id !== deletingBrand.id));
      setDeletingBrand(null);
      toast({
        title: "Success",
        description: "Brand deleted successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete brand",
        variant: "destructive",
      });
    }
  };

  const handleUpdate = async () => {
    if (!editingBrand) return;

    try {
      const updateData = {
        name: editForm.name,
        industry: editForm.industry,
        timezone: editForm.timezone,
        country: editForm.country,
        about: editForm.about,
        hashtags: editForm.hashtags.split(',').map(h => h.trim()).filter(h => h),
      };

      await brandService.updateBrand(editingBrand.id, updateData);
      await fetchBrands();
      setEditingBrand(null);
      toast({
        title: "Success",
        description: "Brand updated successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update brand",
        variant: "destructive",
      });
    }
  };

  const industries = [
    'Technology', 'Healthcare', 'Finance', 'Education', 'Retail', 'Food & Beverage',
    'Travel & Tourism', 'Fashion', 'Fitness & Wellness', 'Real Estate', 'Other'
  ];

  const timezones = [
    'America/New_York', 'America/Chicago', 'America/Denver', 'America/Los_Angeles',
    'Europe/London', 'Europe/Berlin', 'Asia/Tokyo', 'Asia/Shanghai', 'Australia/Sydney'
  ];

  const countries = [
    'United States', 'Canada', 'United Kingdom', 'Germany', 'France', 'Spain', 'Italy',
    'Australia', 'Japan', 'China', 'India', 'Brazil', 'Mexico', 'Netherlands', 'Sweden',
    'Norway', 'Denmark', 'Switzerland', 'Austria', 'Belgium', 'Portugal', 'Ireland',
    'New Zealand', 'South Korea', 'Singapore', 'Thailand', 'Malaysia', 'Philippines',
    'Indonesia', 'Vietnam', 'Other'
  ];

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        toast({
          title: 'File too large',
          description: 'Please select an image smaller than 5MB.',
          variant: 'destructive',
        });
        return;
      }
      
      setCreateForm(prev => ({ ...prev, logoFile: file }));
      const reader = new FileReader();
      reader.onload = (e) => {
        setCreateForm(prev => ({ ...prev, logoPreview: e.target?.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const removeLogo = () => {
    setCreateForm(prev => ({ ...prev, logoFile: null, logoPreview: null }));
  };

  const handleCreate = async () => {
    try {
      const brandData = {
        name: createForm.name,
        industry: createForm.industry,
        timezone: createForm.timezone,
        country: createForm.country,
        about: createForm.about,
        logo: createForm.logoFile
      };

      await brandService.createBrand(brandData);
      await fetchBrands();
      setCreatingBrand(false);
      setCreateForm({
        name: '',
        industry: '',
        timezone: '',
        country: '',
        about: '',
        logoFile: null,
        logoPreview: null
      });
      toast({
        title: "Success",
        description: "Brand created successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create brand",
        variant: "destructive",
      });
    }
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-48 bg-gray-200 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (viewMode === 'detail' && selectedBrand) {
    return (
      <div className="p-6">
        <div className="mb-6">
          <Button 
            variant="outline" 
            onClick={() => {
              setViewMode('list');
              setSelectedBrand(null);
            }}
          >
            ← Back to Brands
          </Button>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card>
            <CardHeader className="pb-4">
              <div className="flex items-center space-x-4">
                <Avatar className="h-16 w-16">
                  <AvatarImage src={selectedBrand.logoUrl} />
                  <AvatarFallback className="bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xl">
                    {selectedBrand.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle className="text-2xl">{selectedBrand.name}</CardTitle>
                  <p className="text-muted-foreground">{selectedBrand.industry}</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">Country:</span>
                    <span>{selectedBrand.country || 'Not specified'}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">Timezone:</span>
                    <span>{selectedBrand.timezone}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Building2 className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">Industry:</span>
                    <span>{selectedBrand.industry}</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center space-x-2 mb-2">
                      <Hash className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">Hashtags:</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {selectedBrand.hashtags?.map((tag, index) => (
                        <Badge key={index} variant="secondary">#{tag}</Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              {selectedBrand.about && (
                <div>
                  <h3 className="font-medium mb-2">About</h3>
                  <p className="text-muted-foreground">{selectedBrand.about}</p>
                </div>
              )}

              <div className="flex space-x-2 pt-4">
                <Button onClick={() => handleEdit(selectedBrand)}>
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Brand
                </Button>
                <Button 
                  variant="destructive" 
                  onClick={() => setDeletingBrand(selectedBrand)}
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete Brand
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-3xl font-bold">Brand Management</h1>
          <p className="text-muted-foreground">Manage all your brands in one place</p>
        </div>
        <Button 
          onClick={() => setCreatingBrand(true)}
          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Brand
        </Button>
      </div>

      {brands.length === 0 ? (
        <Card className="text-center py-12">
          <CardContent>
            <Building2 className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-lg font-medium mb-2">No brands found</h3>
            <p className="text-muted-foreground mb-4">Create your first brand to get started</p>
            <Button onClick={() => setCreatingBrand(true)}>
              Create Brand
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {brands.map((brand) => (
            <Card key={brand.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-4">
                <div className="flex items-center space-x-3">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={brand.logoUrl} />
                    <AvatarFallback className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                      {brand.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <CardTitle className="text-lg truncate">{brand.name}</CardTitle>
                    <p className="text-sm text-muted-foreground truncate">{brand.industry}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <MapPin className="h-3 w-3 mr-2" />
                    {brand.country || 'Not specified'}
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Clock className="h-3 w-3 mr-2" />
                    {brand.timezone}
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  <Button 
                    size="sm" 
                    variant="outline" 
                    onClick={() => handleView(brand)}
                    className="flex-1"
                  >
                    <Eye className="h-3 w-3 mr-1" />
                    View
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    onClick={() => handleEdit(brand)}
                    className="flex-1"
                  >
                    <Edit className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    onClick={() => setDeletingBrand(brand)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Edit Dialog */}
      <Dialog open={!!editingBrand} onOpenChange={() => setEditingBrand(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Brand</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Brand Name</Label>
              <Input
                id="name"
                value={editForm.name}
                onChange={(e) => setEditForm(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="industry">Industry</Label>
              <Input
                id="industry"
                value={editForm.industry}
                onChange={(e) => setEditForm(prev => ({ ...prev, industry: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="timezone">Timezone</Label>
              <Select 
                value={editForm.timezone} 
                onValueChange={(value) => setEditForm(prev => ({ ...prev, timezone: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {timezones.map(tz => (
                    <SelectItem key={tz} value={tz}>{tz}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="country">Country</Label>
              <Select 
                value={editForm.country} 
                onValueChange={(value) => setEditForm(prev => ({ ...prev, country: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {countries.map(country => (
                    <SelectItem key={country} value={country}>{country}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="hashtags">Hashtags (comma-separated)</Label>
              <Input
                id="hashtags"
                value={editForm.hashtags}
                onChange={(e) => setEditForm(prev => ({ ...prev, hashtags: e.target.value }))}
                placeholder="marketing, business, social"
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="about">About</Label>
              <Input
                id="about"
                value={editForm.about}
                onChange={(e) => setEditForm(prev => ({ ...prev, about: e.target.value }))}
                placeholder="Brief description of your brand"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditingBrand(null)}>
              Cancel
            </Button>
            <Button onClick={handleUpdate}>
              Update Brand
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Create Brand Dialog */}
      <Dialog open={creatingBrand} onOpenChange={setCreatingBrand}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create New Brand</DialogTitle>
          </DialogHeader>
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="create-name">Brand Name *</Label>
              <Input
                id="create-name"
                value={createForm.name}
                onChange={(e) => setCreateForm(prev => ({ ...prev, name: e.target.value }))}
                placeholder="Enter brand name"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="create-logo">Brand Logo</Label>
              <div className="flex items-center space-x-4">
                {createForm.logoPreview ? (
                  <div className="relative">
                    <img
                      src={createForm.logoPreview}
                      alt="Brand logo preview"
                      className="w-20 h-20 object-cover rounded-lg border-2 border-gray-200"
                    />
                    <button
                      type="button"
                      onClick={removeLogo}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="w-20 h-20 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
                    <Upload className="w-8 h-8 text-gray-400" />
                  </div>
                )}
                <div className="flex-1">
                  <Input
                    id="create-logo"
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    className="cursor-pointer"
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    Upload a logo (PNG, JPG, max 5MB)
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="create-industry">Industry *</Label>
                <Select 
                  value={createForm.industry} 
                  onValueChange={(value) => setCreateForm(prev => ({ ...prev, industry: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select industry" />
                  </SelectTrigger>
                  <SelectContent>
                    {industries.map(industry => (
                      <SelectItem key={industry} value={industry}>{industry}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="create-country">Country *</Label>
                <Select 
                  value={createForm.country} 
                  onValueChange={(value) => setCreateForm(prev => ({ ...prev, country: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select country" />
                  </SelectTrigger>
                  <SelectContent>
                    {countries.map(country => (
                      <SelectItem key={country} value={country}>{country}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="create-timezone">Timezone *</Label>
              <Select 
                value={createForm.timezone} 
                onValueChange={(value) => setCreateForm(prev => ({ ...prev, timezone: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select timezone" />
                </SelectTrigger>
                <SelectContent>
                  {timezones.map(tz => (
                    <SelectItem key={tz} value={tz}>{tz}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="create-about">About Your Brand</Label>
              <Textarea
                id="create-about"
                value={createForm.about}
                onChange={(e) => setCreateForm(prev => ({ ...prev, about: e.target.value }))}
                placeholder="Tell us about your brand, its mission, values, and what makes it unique..."
                className="min-h-[100px]"
              />
              <p className="text-sm text-gray-500">
                This helps us create more targeted content for your brand.
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setCreatingBrand(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleCreate}
              disabled={!createForm.name || !createForm.industry || !createForm.country || !createForm.timezone}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
            >
              Create Brand
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deletingBrand} onOpenChange={() => setDeletingBrand(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure you want to delete this brand?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the brand "{deletingBrand?.name}" and all associated data.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete Brand
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default Brands;