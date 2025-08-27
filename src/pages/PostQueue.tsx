
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Edit, Calendar, Image, Plus, Filter, FileText, Building2 } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useBrand } from '@/contexts/BrandContext';

const mockPosts = [
  {
    id: '1',
    caption: 'Check out our latest product launch! 🚀 Excited to share this innovation with you.',
    hashtags: ['#product', '#launch', '#innovation', '#tech'],
    platforms: ['instagram', 'facebook'],
    mediaUrl: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400',
    scheduledDate: '2024-01-25T10:00:00Z',
    status: 'ready' as const,
    brandId: '1'
  },
  {
    id: '2',
    caption: 'Behind the scenes at our office. Our team working hard to deliver amazing results! 💪',
    hashtags: ['#behindthescenes', '#team', '#work', '#office'],
    platforms: ['instagram'],
    scheduledDate: '2024-01-26T14:30:00Z',
    status: 'scheduled' as const,
    brandId: '1'
  },
  {
    id: '3',
    caption: 'Tips for better productivity in your daily workflow...',
    hashtags: ['#productivity', '#tips', '#workflow'],
    platforms: ['facebook', 'tiktok'],
    status: 'draft' as const,
    brandId: '2'
  },
];

const PostQueue = () => {
  const { user } = useAuth();
  const { selectedBrand } = useBrand();
  const [selectedTab, setSelectedTab] = useState('all');
  const [posts] = useState(mockPosts);
  const isAgency = user?.userType === 'agency';

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'draft': return 'bg-gray-500';
      case 'ready': return 'bg-blue-500';
      case 'scheduled': return 'bg-green-500';
      case 'published': return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'instagram': return '📷';
      case 'facebook': return '👥';
      case 'tiktok': return '🎵';
      default: return '📱';
    }
  };

  // Filter posts by selected brand if agency user
  const brandFilteredPosts = isAgency && selectedBrand 
    ? posts.filter(post => post.brandId === selectedBrand.id)
    : posts;

  const filteredPosts = selectedTab === 'all' 
    ? brandFilteredPosts 
    : brandFilteredPosts.filter(post => post.status === selectedTab);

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
              Choose a brand from the header to manage its post queue
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <div className="flex items-center space-x-3 mb-2">
            <h1 className="text-3xl font-bold text-gray-900">Post Queue</h1>
            {isAgency && selectedBrand && (
              <div className="flex items-center space-x-2 px-3 py-1 bg-blue-50 rounded-full">
                <Building2 className="h-4 w-4 text-blue-600" />
                <span className="text-sm font-medium text-blue-700">{selectedBrand.name}</span>
              </div>
            )}
          </div>
          <p className="text-gray-600">
            {isAgency && selectedBrand 
              ? `Manage and schedule ${selectedBrand.name}'s social media content`
              : 'Manage and schedule your social media content'
            }
          </p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
            <Plus className="h-4 w-4 mr-2" />
            Create Post
          </Button>
        </div>
      </div>

      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="all">All ({brandFilteredPosts.length})</TabsTrigger>
          <TabsTrigger value="draft">Drafts ({brandFilteredPosts.filter(p => p.status === 'draft').length})</TabsTrigger>
          <TabsTrigger value="ready">Ready ({brandFilteredPosts.filter(p => p.status === 'ready').length})</TabsTrigger>
          <TabsTrigger value="scheduled">Scheduled ({brandFilteredPosts.filter(p => p.status === 'scheduled').length})</TabsTrigger>
          <TabsTrigger value="published">Published (0)</TabsTrigger>
        </TabsList>

        <TabsContent value={selectedTab} className="space-y-4">
          {filteredPosts.length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  {selectedTab === 'all' ? 'No posts yet' : `No ${selectedTab} posts`}
                </h3>
                <p className="text-gray-600 mb-4">
                  {isAgency && selectedBrand 
                    ? `Create ${selectedBrand.name}'s first post to start building the content queue`
                    : 'Create your first post to start building your content queue'
                  }
                </p>
                <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Create First Post
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {filteredPosts.map((post) => (
                <Card key={post.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex flex-col lg:flex-row lg:items-start space-y-4 lg:space-y-0 lg:space-x-6">
                      {/* Media Preview */}
                      <div className="flex-shrink-0">
                        {post.mediaUrl ? (
                          <img
                            src={post.mediaUrl}
                            alt="Post media"
                            className="w-24 h-24 object-cover rounded-lg"
                          />
                        ) : (
                          <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center">
                            <Image className="h-8 w-8 text-gray-400" />
                          </div>
                        )}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center space-x-2">
                            <Badge className={`${getStatusColor(post.status)} text-white`}>
                              {post.status}
                            </Badge>
                            {post.scheduledDate && (
                              <span className="text-sm text-gray-500">
                                {new Date(post.scheduledDate).toLocaleDateString()} at{' '}
                                {new Date(post.scheduledDate).toLocaleTimeString([], { 
                                  hour: '2-digit', 
                                  minute: '2-digit' 
                                })}
                              </span>
                            )}
                          </div>
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </div>

                        <p className="text-gray-900 mb-3 line-clamp-2">{post.caption}</p>

                        <div className="flex flex-wrap gap-2 mb-3">
                          {post.hashtags.map((tag) => (
                            <span key={tag} className="text-blue-600 text-sm">
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <span className="text-sm text-gray-500">Platforms:</span>
                            {post.platforms.map((platform) => (
                              <span key={platform} className="text-lg">
                                {getPlatformIcon(platform)}
                              </span>
                            ))}
                          </div>

                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm">
                              <Calendar className="h-4 w-4 mr-1" />
                              Schedule
                            </Button>
                            <Button variant="outline" size="sm">
                              <Edit className="h-4 w-4 mr-1" />
                              Edit
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default PostQueue;
