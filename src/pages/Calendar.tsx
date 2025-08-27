
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Filter, Building2 } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useBrand } from '@/contexts/BrandContext';

const Calendar = () => {
  const { user } = useAuth();
  const { selectedBrand } = useBrand();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState<'week' | 'month'>('week');
  const isAgency = user?.userType === 'agency';

  // Mock data for calendar events - filter by brand if agency
  const allEvents = [
    {
      id: '1',
      title: 'Product launch post',
      time: '10:00 AM',
      platform: 'Instagram',
      status: 'scheduled',
      date: new Date(2024, 0, 25),
      brandId: '1',
    },
    {
      id: '2',
      title: 'Behind the scenes',
      time: '2:30 PM',
      platform: 'Facebook',
      status: 'ready',
      date: new Date(2024, 0, 26),
      brandId: '1',
    },
    {
      id: '3',
      title: 'Tips & tutorials',
      time: '11:00 AM',
      platform: 'TikTok',
      status: 'draft',
      date: new Date(2024, 0, 27),
      brandId: '2',
    },
  ];

  const events = isAgency && selectedBrand 
    ? allEvents.filter(event => event.brandId === selectedBrand.id)
    : allEvents;

  const getWeekDates = (date: Date) => {
    const week = [];
    const startDate = new Date(date);
    const day = startDate.getDay();
    const diff = startDate.getDate() - day;
    startDate.setDate(diff);

    for (let i = 0; i < 7; i++) {
      const day = new Date(startDate);
      day.setDate(startDate.getDate() + i);
      week.push(day);
    }
    return week;
  };

  const getMonthDates = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());

    const dates = [];
    for (let i = 0; i < 42; i++) {
      const day = new Date(startDate);
      day.setDate(startDate.getDate() + i);
      dates.push(day);
    }
    return dates;
  };

  const navigateDate = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);
    if (view === 'week') {
      newDate.setDate(newDate.getDate() + (direction === 'next' ? 7 : -7));
    } else {
      newDate.setMonth(newDate.getMonth() + (direction === 'next' ? 1 : -1));
    }
    setCurrentDate(newDate);
  };

  const getEventsForDate = (date: Date) => {
    return events.filter(event => 
      event.date.toDateString() === date.toDateString()
    );
  };

  const formatDate = (date: Date) => {
    if (view === 'week') {
      return date.toLocaleDateString('en-US', { 
        weekday: 'long',
        month: 'short',
        day: 'numeric'
      });
    }
    return date.toLocaleDateString('en-US', { 
      month: 'long',
      year: 'numeric'
    });
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const isCurrentMonth = (date: Date) => {
    return date.getMonth() === currentDate.getMonth();
  };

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
              Choose a brand from the header to view its content calendar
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
            <h1 className="text-3xl font-bold text-gray-900">Content Calendar</h1>
            {isAgency && selectedBrand && (
              <div className="flex items-center space-x-2 px-3 py-1 bg-blue-50 rounded-full">
                <Building2 className="h-4 w-4 text-blue-600" />
                <span className="text-sm font-medium text-blue-700">{selectedBrand.name}</span>
              </div>
            )}
          </div>
          <p className="text-gray-600">
            {isAgency && selectedBrand 
              ? `View and manage ${selectedBrand.name}'s posting schedule`
              : 'View and manage your posting schedule'
            }
          </p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          <div className="flex border rounded-lg overflow-hidden">
            <Button
              variant={view === 'week' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setView('week')}
              className="rounded-none"
            >
              Week
            </Button>
            <Button
              variant={view === 'month' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setView('month')}
              className="rounded-none"
            >
              Month
            </Button>
          </div>
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm" onClick={() => navigateDate('prev')}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <h2 className="text-xl font-semibold">
                {formatDate(currentDate)}
              </h2>
              <Button variant="outline" size="sm" onClick={() => navigateDate('next')}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentDate(new Date())}
            >
              Today
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {view === 'week' ? (
            <div className="grid grid-cols-7 gap-4">
              {getWeekDates(currentDate).map((date, index) => (
                <div key={index} className="space-y-2">
                  <div className={`text-center p-2 rounded-lg ${
                    isToday(date) 
                      ? 'bg-blue-100 text-blue-900 font-semibold' 
                      : 'text-gray-700'
                  }`}>
                    <div className="text-sm">
                      {date.toLocaleDateString('en-US', { weekday: 'short' })}
                    </div>
                    <div className="text-lg">
                      {date.getDate()}
                    </div>
                  </div>
                  <div className="space-y-2 min-h-[200px]">
                    {getEventsForDate(date).map((event) => (
                      <div
                        key={event.id}
                        className="p-2 rounded-lg bg-blue-50 border border-blue-200 cursor-pointer hover:bg-blue-100 transition-colors"
                      >
                        <div className="text-xs font-medium text-blue-900">
                          {event.time}
                        </div>
                        <div className="text-sm text-blue-800 line-clamp-2">
                          {event.title}
                        </div>
                        <div className="flex items-center justify-between mt-1">
                          <span className="text-xs text-blue-600">
                            {event.platform}
                          </span>
                          <Badge 
                            variant="secondary" 
                            className="text-xs"
                          >
                            {event.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-7 gap-1">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                <div key={day} className="p-2 text-center font-medium text-gray-500 text-sm">
                  {day}
                </div>
              ))}
              {getMonthDates(currentDate).map((date, index) => (
                <div 
                  key={index}
                  className={`p-2 min-h-[100px] border border-gray-100 ${
                    !isCurrentMonth(date) ? 'text-gray-300' : 'text-gray-900'
                  } ${isToday(date) ? 'bg-blue-50 border-blue-200' : ''}`}
                >
                  <div className={`text-sm mb-1 ${
                    isToday(date) ? 'font-semibold text-blue-900' : ''
                  }`}>
                    {date.getDate()}
                  </div>
                  <div className="space-y-1">
                    {getEventsForDate(date).map((event) => (
                      <div
                        key={event.id}
                        className="text-xs p-1 rounded bg-blue-100 text-blue-800 truncate cursor-pointer hover:bg-blue-200 transition-colors"
                        title={`${event.time} - ${event.title}`}
                      >
                        {event.title}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Upcoming Posts */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Upcoming Posts</CardTitle>
              <CardDescription>
                {isAgency && selectedBrand 
                  ? `Next 5 scheduled posts for ${selectedBrand.name}`
                  : 'Next 5 scheduled posts'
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
          <div className="space-y-3">
            {events.slice(0, 5).map((event) => (
              <div key={event.id} className="flex items-center justify-between p-3 rounded-lg border">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <div>
                    <p className="font-medium">{event.title}</p>
                    <p className="text-sm text-gray-500">
                      {event.date.toLocaleDateString()} at {event.time} • {event.platform}
                    </p>
                  </div>
                </div>
                <Badge variant="secondary">{event.status}</Badge>
              </div>
            ))}
            {events.length === 0 && (
              <div className="text-center py-8">
                <p className="text-gray-500">
                  {isAgency && selectedBrand 
                    ? `No upcoming posts for ${selectedBrand.name}`
                    : 'No upcoming posts scheduled'
                  }
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Calendar;
