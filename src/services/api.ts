
import { Post, User, Brand, Strategy, UserType } from '@/types/auth';

// Mock data for posts
export const mockPosts: Post[] = [
  {
    id: '1',
    caption: 'Exciting news coming soon! Stay tuned for our latest updates. 🚀',
    hashtags: ['#comingsoon', '#exciting', '#updates'],
    platforms: ['instagram', 'facebook'],
    mediaUrl: 'https://images.unsplash.com/photo-1682685797247-1953a1911a1c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDF8MHxlZGl0b3JpYWwtZmVlZHwxfHx8ZW58MHx8fHx8&auto=format&fit=crop&w=800&q=60',
    scheduledDate: '2024-01-15T10:00:00Z',
    status: 'ready',
    brandId: '1',
    strategyId: '1'
  },
  {
    id: '2',
    caption: 'Behind the scenes of our creative process. What do you think? 💭',
    hashtags: ['#behindthescenes', '#creative', '#process'],
    platforms: ['instagram'],
    mediaUrl: 'https://images.unsplash.com/photo-1682665793947-447922949545?ixlib=rb-4.0.3&ixid=M3wxMjA3fDF8MHxlZGl0b3JpYWwtZmVlZHw0fHx8ZW58MHx8fHx8&auto=format&fit=crop&w=800&q=60',
    scheduledDate: '2024-01-16T14:30:00Z',
    status: 'ready',
    brandId: '1',
    strategyId: '1'
  },
  {
    id: '3',
    caption: 'New blog post is live! Check it out for tips on boosting your productivity. ✍️',
    hashtags: ['#blogpost', '#productivity', '#tips'],
    platforms: ['facebook'],
    mediaUrl: 'https://images.unsplash.com/photo-1695494484574-44674554e916?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxlZGl0b3JpYWwtZmVlZHw1fHx8ZW58MHx8fHx8&auto=format&fit=crop&w=800&q=60',
    scheduledDate: '2024-01-17T09:00:00Z',
    status: 'draft',
    brandId: '1',
    strategyId: '1'
  },
  {
    id: '4',
    caption: 'Weekend vibes! Share your plans in the comments below. 🎉',
    hashtags: ['#weekendvibes', '#plans', '#community'],
    platforms: ['instagram', 'facebook'],
    mediaUrl: 'https://images.unsplash.com/photo-1695402734493-76c9b1434a29?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxlZGl0b3JpYWwtZmVlZHw3fHx8ZW58MHx8fHx8&auto=format&fit=crop&w=800&q=60',
    scheduledDate: '2024-01-18T16:00:00Z',
    status: 'scheduled',
    brandId: '1',
    strategyId: '1'
  },
  {
    id: '5',
    caption: 'Throwback Thursday! Here is a memory from our early days. 📸',
    hashtags: ['#throwbackthursday', '#memory', '#tbt'],
    platforms: ['instagram'],
    mediaUrl: 'https://images.unsplash.com/photo-1694833673337-562f41e9825a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxlZGl0b3JpYWwtZmVlZHwxN3x8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=60',
    scheduledDate: '2024-01-19T11:00:00Z',
    status: 'published',
    brandId: '1',  
    strategyId: '1'
  },
];

// Function to fetch posts (mock implementation)
export const getPosts = async (): Promise<Post[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockPosts);
    }, 500);
  });
};

// Auth response types
interface AuthResponse {
  token: string;
  user: User;
}

const BASE_URL = 'http://127.0.0.1:9000';

// Helper function to get auth token
const getAuthToken = (): string | null => {
  return localStorage.getItem('auth_token');
};

// Helper function to create authenticated headers
const getAuthHeaders = () => {
  const token = getAuthToken();
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
  };
};

// Auth service
export const authService = {
  login: async (email: string, password: string): Promise<AuthResponse> => {
    const formData = new URLSearchParams();
    formData.append('username', email);
    formData.append('password', password);

    const response = await fetch(`${BASE_URL}/auth/token/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Login failed');
    }

    const data = await response.json();
    
    // Get user data after successful login
    const userResponse = await fetch(`${BASE_URL}/users/me/`, {
      headers: {
        Authorization: `Bearer ${data.access_token}`,
      },
    });

    let userData;
    if (userResponse.ok) {
      userData = await userResponse.json();
    } else {
      // Fallback user data if /users/me/ doesn't exist yet
      userData = {
        id: '1',
        email,
        name: 'User',
        userType: 'individual' as const,
        createdAt: new Date().toISOString(),
      };
    }

    return {
      token: data.access_token,
      user: {
        id: userData.id?.toString() || '1',
        email: userData.email || email,
        name: userData.name || 'User',
        userType: (userData.userType || 'individual') as UserType,
        createdAt: userData.createdAt || new Date().toISOString(),
      },
    };
  },

  register: async (email: string, password: string, name: string): Promise<AuthResponse> => {
    const response = await fetch(`${BASE_URL}/users/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        password,
        name,
      }),
    });

    if (!response.ok) {
      throw new Error('Registration failed');
    }

    const userData = await response.json();

    // After successful registration, login to get token
    const loginResponse = await authService.login(email, password);
    
    return {
      token: loginResponse.token,
      user: {
        id: userData.id?.toString() || '1',
        email: userData.email,
        name: name,
        userType: 'individual' as const,
        createdAt: new Date().toISOString(),
      },
    };
  },

  getCurrentUser: async (): Promise<User> => {
    const token = getAuthToken();
    if (!token) {
      throw new Error('No auth token found');
    }

    const response = await fetch(`${BASE_URL}/users/me/`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to get current user');
    }

    const userData = await response.json();
    
    return {
      id: userData.id?.toString() || '1',
      email: userData.email,
      name: userData.name || 'User',
      userType: (userData.userType || 'individual') as UserType,
      createdAt: userData.createdAt || new Date().toISOString(),
    };
  }
};

// Brand service
export const brandService = {
  createBrand: async (brandData: any) => {
    const token = getAuthToken();
    if (!token) {
      throw new Error('No auth token found');
    }

    const formData = new FormData();
    formData.append('name', brandData.name);
    formData.append('industry', brandData.industry);
    formData.append('timezone', brandData.timezone);
    formData.append('country', brandData.country);
    
    if (brandData.about) {
      formData.append('about', brandData.about);
    }
    
    if (brandData.logo) {
      formData.append('logo', brandData.logo);
    }

    const response = await fetch(`${BASE_URL}/brands/`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Failed to create brand');
    }

    return await response.json();
  },

  getAllBrands: async () => {
    const token = getAuthToken();
    if (!token) {
      throw new Error('No auth token found');
    }

    const response = await fetch(`${BASE_URL}/brands/`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to get brands');
    }

    return await response.json();
  },

  getBrandById: async (brandId: string) => {
    const token = getAuthToken();
    if (!token) {
      throw new Error('No auth token found');
    }

    const response = await fetch(`${BASE_URL}/brands/${brandId}`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to get brand');
    }

    return await response.json();
  },

  updateBrand: async (brandId: string, brandData: any) => {
    const token = getAuthToken();
    if (!token) {
      throw new Error('No auth token found');
    }

    const response = await fetch(`${BASE_URL}/brands/${brandId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(brandData),
    });

    if (!response.ok) {
      throw new Error('Failed to update brand');
    }

    return await response.json();
  },

  deleteBrand: async (brandId: string) => {
    const token = getAuthToken();
    if (!token) {
      throw new Error('No auth token found');
    }

    const response = await fetch(`${BASE_URL}/brands/${brandId}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to delete brand');
    }

    return await response.json();
  }
};
