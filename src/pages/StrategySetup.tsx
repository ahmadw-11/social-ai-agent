
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';

const StrategySetup = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState('');
  const navigate = useNavigate();
  const { toast } = useToast();

  const totalSteps = 4; // Updated to 4 steps after merging
  const progress = (currentStep / totalSteps) * 100;

  // Generate month options (current month + next 11 months)
  const generateMonthOptions = () => {
    const options = [];
    const currentDate = new Date();
    
    for (let i = 0; i < 12; i++) {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth() + i, 1);
      const value = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      const label = date.toLocaleDateString('en-US', { 
        month: 'long', 
        year: 'numeric' 
      });
      options.push({ value, label });
    }
    
    return options;
  };

  const monthOptions = generateMonthOptions();

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleFinish = async () => {
    setIsLoading(true);
    try {
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      toast({
        title: 'Monthly strategy created successfully!',
        description: `Your content strategy for ${monthOptions.find(m => m.value === selectedMonth)?.label} is ready. AI will start generating posts.`,
      });
      navigate('/dashboard');
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to create strategy. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                <CalendarIcon className="h-8 w-8 text-blue-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Strategy Month & Goals</h3>
                <p className="text-gray-600">Choose your strategy month and define your objectives</p>
              </div>
            </div>

            <div className="space-y-4">
              <Label htmlFor="month">Strategy Month *</Label>
              <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a month" />
                </SelectTrigger>
                <SelectContent>
                  {monthOptions.map((month) => (
                    <SelectItem key={month.value} value={month.value}>
                      {month.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-4">
              <Label htmlFor="goals">What are your main goals? *</Label>
              <div className="space-y-3">
                {['Increase brand awareness', 'Drive website traffic', 'Generate leads', 'Boost engagement', 'Build community'].map((goal) => (
                  <div key={goal} className="flex items-center space-x-2">
                    <Checkbox id={goal} />
                    <Label htmlFor={goal}>{goal}</Label>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="tone">Brand tone and voice *</Label>
              <Textarea
                id="tone"
                placeholder="Describe your brand's personality (e.g., professional, friendly, quirky, inspirational)"
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="audience">Target audience *</Label>
              <Textarea
                id="audience"
                placeholder="Describe your target audience (age, interests, demographics, pain points)"
                rows={3}
              />
            </div>

            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-medium text-blue-900 mb-2">Monthly Strategy Benefits</h4>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Focused content planning for one month</li>
                <li>• Easy to track and measure performance</li>
                <li>• Flexible to adjust strategy each month</li>
                <li>• Reuse successful strategies for future months</li>
              </ul>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label>Which platforms do you want to focus on? *</Label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { name: 'Instagram', description: 'Visual content & stories' },
                  { name: 'Facebook', description: 'Community building' },
                  { name: 'TikTok', description: 'Short-form videos' },
                ].map((platform) => (
                  <Card key={platform.name} className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <Checkbox id={platform.name} />
                        <Label htmlFor={platform.name} className="font-medium">{platform.name}</Label>
                      </div>
                      <p className="text-sm text-gray-600">{platform.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="frequency">How often do you want to post? *</Label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {['1-2 times/week', '3-4 times/week', '5-7 times/week', 'Multiple times/day'].map((freq) => (
                  <Card key={freq} className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardContent className="p-3 text-center">
                      <div className="flex items-center justify-center mb-2">
                        <Checkbox id={freq} />
                      </div>
                      <Label htmlFor={freq} className="text-sm">{freq}</Label>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="themes">Weekly content themes</Label>
              <div className="space-y-3">
                {['Monday: Motivation', 'Tuesday: Tips & Tutorials', 'Wednesday: Behind-the-scenes', 'Thursday: Testimonials', 'Friday: Fun/Entertainment'].map((theme, index) => (
                  <Input
                    key={index}
                    placeholder={theme}
                    className="w-full"
                  />
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="hashtags">Brand hashtags *</Label>
              <Textarea
                id="hashtags"
                placeholder="Enter your brand hashtags separated by commas (e.g., #yourbrand, #industry, #yourslogan)"
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="competitors">Competitors or inspiration accounts</Label>
              <Textarea
                id="competitors"
                placeholder="List accounts you admire or compete with (optional)"
                rows={2}
              />
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="font-semibold text-green-900 mb-4">Monthly Strategy Summary</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="font-medium text-green-800">Strategy Month:</p>
                  <p className="text-green-700">{monthOptions.find(m => m.value === selectedMonth)?.label || 'Not selected'}</p>
                </div>
                <div>
                  <p className="font-medium text-green-800">Goals:</p>
                  <p className="text-green-700">Brand awareness, engagement</p>
                </div>
                <div>
                  <p className="font-medium text-green-800">Platforms:</p>
                  <p className="text-green-700">Instagram, Facebook</p>
                </div>
                <div>
                  <p className="font-medium text-green-800">Posting frequency:</p>
                  <p className="text-green-700">3-4 times per week</p>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="font-semibold text-blue-900 mb-2">What happens next?</h3>
              <ul className="text-sm text-blue-700 space-y-2">
                <li>• AI will generate your monthly content calendar</li>
                <li>• Posts will be scheduled throughout the selected month</li>
                <li>• You can review, edit, and reschedule posts as needed</li>
                <li>• At month-end, you can extend or create a new strategy</li>
              </ul>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const getStepTitle = () => {
    switch (currentStep) {
      case 1: return 'Month & Goals';
      case 2: return 'Platforms & Frequency';
      case 3: return 'Content Themes';
      case 4: return 'Review & Confirm';
      default: return '';
    }
  };

  const getStepDescription = () => {
    switch (currentStep) {
      case 1: return 'Choose your strategy month and define your objectives';
      case 2: return 'Choose platforms and posting schedule';
      case 3: return 'Set up content themes and hashtags';
      case 4: return 'Review your monthly strategy and start creating content';
      default: return '';
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Monthly Content Strategy Setup</h1>
        <p className="text-gray-600 mt-2">
          Step {currentStep} of {totalSteps}: Create your personalized monthly content strategy
        </p>
        <Progress value={progress} className="mt-4" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{getStepTitle()}</CardTitle>
          <CardDescription>{getStepDescription()}</CardDescription>
        </CardHeader>
        <CardContent>
          {renderStep()}

          <div className="flex justify-between mt-8">
            <Button
              type="button"
              variant="outline"
              onClick={currentStep === 1 ? () => navigate('/dashboard') : handlePrevious}
              disabled={isLoading}
            >
              <ChevronLeft className="h-4 w-4 mr-2" />
              {currentStep === 1 ? 'Cancel' : 'Previous'}
            </Button>

            {currentStep < totalSteps ? (
              <Button
                onClick={handleNext}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                disabled={currentStep === 1 && !selectedMonth}
              >
                Next
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            ) : (
              <Button
                onClick={handleFinish}
                className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700"
                disabled={isLoading}
              >
                {isLoading ? 'Creating Monthly Strategy...' : 'Complete Setup'}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default StrategySetup;
