
import { useAuth } from '@/contexts/AuthContext';
import { useBrand } from '@/contexts/BrandContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { Plus, Calendar, FileText, BarChart3, Settings, Users, TrendingUp, Clock, CheckCircle, RefreshCw, Building2 } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const { selectedBrand, availableBrands } = useBrand();
  const navigate = useNavigate();
  const isAgency = user?.userType === 'agency';
  const hasBrands = isAgency && availableBrands.length > 0;

  // Mock current month strategy data
  const currentMonth = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const hasActiveStrategy = true;

  if (isAgency && !hasBrands) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Card className="w-full max-w-md text-center">
          <CardHeader>
            <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
              <Plus className="h-8 w-8 text-blue-600" />
            </div>
            <CardTitle>No brands yet</CardTitle>
            <CardDescription>
              Create your first brand to start managing social media campaigns
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button 
              onClick={() => navigate('/create-brand')}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
            >
              Create Your First Brand
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (isAgency && !selectedBrand) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Card className="w-full max-w-md text-center">
          <CardHeader>
            <div className="mx-auto w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-4">
              <Building2 className="h-8 w-8 text-orange-600" />
            </div>
            <CardTitle>Select a brand</CardTitle>
            <CardDescription>
              Choose a brand from the header to view its dashboard
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <div className="flex items-center space-x-3 mb-2">
            <h1 className="text-3xl font-bold text-gray-900">My Dashboard</h1>
            {isAgency && selectedBrand && (
              <div className="flex items-center space-x-2 px-3 py-1 bg-blue-50 rounded-full">
                <Building2 className="h-4 w-4 text-blue-600" />
                <span className="text-sm font-medium text-blue-700">{selectedBrand.name}</span>
              </div>
            )}
          </div>
          <p className="text-gray-600">
            {isAgency 
              ? `Manage ${selectedBrand?.name || 'your client'}'s social media campaigns` 
              : 'Track your social media performance'
            }
          </p>
        </div>
        
        {isAgency && (
          <Button 
            onClick={() => navigate('/create-brand')}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Brand
          </Button>
        )}
      </div>

      {/* Brand Overview (Agency Only) */}
      {isAgency && selectedBrand && (
        <Card className="border-l-4 border-l-green-500">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Building2 className="h-5 w-5 text-green-600" />
              <span>Brand Overview</span>
            </CardTitle>
            <CardDescription>
              {selectedBrand.name} • {selectedBrand.industry}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <p className="text-sm font-medium text-gray-600">Connected Platforms</p>
                <p className="text-lg font-semibold text-green-700">
                  {selectedBrand.socialAccounts?.filter(acc => acc.isConnected).length || 0} of {selectedBrand.socialAccounts?.length || 0}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Timezone</p>
                <p className="text-lg font-semibold text-gray-700">{selectedBrand.timezone}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Account Status</p>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-green-700">Active</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Monthly Strategy Status */}
      <Card className="border-l-4 border-l-blue-500">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="h-5 w-5 text-blue-600" />
                <span>Monthly Strategy Status</span>
                {isAgency && selectedBrand && (
                  <span className="text-sm text-gray-500">• {selectedBrand.name}</span>
                )}
              </CardTitle>
              <CardDescription>
                Current month: {currentMonth}
              </CardDescription>
            </div>
            <div className="flex space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate('/strategy-setup')}
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Continue for Next Month
              </Button>
              <Button
                size="sm"
                onClick={() => navigate('/strategy-setup')}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              >
                <Plus className="h-4 w-4 mr-2" />
                New Monthly Strategy
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {hasActiveStrategy ? (
            <div className="flex items-center space-x-4">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <div>
                <p className="font-medium text-green-800">Active Strategy Running</p>
                <p className="text-sm text-gray-600">
                  Strategy is active for {currentMonth} • 18 posts scheduled • 12 posts published
                </p>
              </div>
            </div>
          ) : (
            <div className="flex items-center space-x-4">
              <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
              <div>
                <p className="font-medium text-orange-800">No Active Strategy</p>
                <p className="text-sm text-gray-600">
                  Create a strategy for {currentMonth} to start generating content
                </p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Month's Posts</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24</div>
            <p className="text-xs text-muted-foreground">
              12 published, 12 scheduled
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Scheduled</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">
              Next post in 2 hours
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Engagement</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">85%</div>
            <p className="text-xs text-muted-foreground">
              +12% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {isAgency ? 'Active Brands' : 'Platforms'}
            </CardTitle>
            {isAgency ? (
              <Users className="h-4 w-4 text-muted-foreground" />
            ) : (
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            )}
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{isAgency ? availableBrands.length : '2'}</div>
            <p className="text-xs text-muted-foreground">
              {isAgency ? 'Total brands managed' : 'Connected'}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => navigate('/post-queue')}>
          <CardHeader>
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <FileText className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <CardTitle className="text-lg">Post Queue</CardTitle>
                <CardDescription>
                  {isAgency && selectedBrand ? `Manage ${selectedBrand.name}'s posts` : 'Manage your upcoming posts'}
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">
              12 posts ready to publish, 8 in draft
            </p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => navigate('/calendar')}>
          <CardHeader>
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <Calendar className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <CardTitle className="text-lg">Monthly Calendar</CardTitle>
                <CardDescription>
                  {isAgency && selectedBrand ? `View ${selectedBrand.name}'s schedule` : 'View your posting schedule'}
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">
              5 posts scheduled for this week
            </p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => navigate('/analytics')}>
          <CardHeader>
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <BarChart3 className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <CardTitle className="text-lg">Monthly Analytics</CardTitle>
                <CardDescription>
                  {isAgency && selectedBrand ? `Track ${selectedBrand.name}'s performance` : 'Track your performance'}
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">
              View insights and recommendations
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>
                {isAgency && selectedBrand 
                  ? `Latest activities for ${selectedBrand.name}` 
                  : 'Your latest social media activities'
                }
              </CardDescription>
            </div>
            {isAgency && selectedBrand && (
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <Building2 className="h-4 w-4" />
                <span>{selectedBrand.name}</span>
              </div>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium">Post published successfully</p>
                <p className="text-xs text-gray-500">Instagram • 2 hours ago</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium">Monthly strategy created</p>
                <p className="text-xs text-gray-500">{currentMonth} • 4 hours ago</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium">Content calendar generated</p>
                <p className="text-xs text-gray-500">AI Generated • 1 day ago</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;
