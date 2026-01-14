import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Slider } from './ui/slider';
import { Switch } from './ui/switch';
import { Badge } from './ui/badge';
import { Checkbox } from './ui/checkbox';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  ArrowLeft, 
  MapPin, 
  GraduationCap, 
  Euro, 
  Home,
  Users,
  Clock,
  Volume2,
  Cigarette,
  Heart,
  Dog,
  Car,
  RefreshCw,
  Plus,
  X
} from 'lucide-react';

interface FiltersScreenProps {
  onBack: () => void;
  onApplyFilters: (filters: any) => void;
}

export function FiltersScreen({ onBack, onApplyFilters }: FiltersScreenProps) {
  const [filters, setFilters] = useState({
    // Location
    maxDistance: [25], // km
    wards: [] as string[],
    
    // Demographics
    ageRange: [18, 30],
    universities: [] as string[],
    
    // Budget
    budgetRange: [3000000, 8000000], // VND
    
    // Living Preferences
    roomType: 'any' as string,
    furnished: null as boolean | null,
    
    // Lifestyle
    smokingOk: false,
    petsOk: false,
    partiesOk: false,
    quietStudy: false,
    
    // Study Habits
    studyTogether: false,
    sameFieldPreferred: false,
    
    // Compatibility
    minCompatibility: [70],
    
    // Availability
    moveInDate: '' as string,
  });

  const [wardInput, setWardInput] = useState('');
  const [universityInput, setUniversityInput] = useState('');

  const universities = [
    'HCMUT', 'HCMUS', 'UEH', 'VNUHCM', 'RMIT Vietnam', 'HUFLIT'
  ];

  const roomTypes = [
    { value: 'shared', label: 'Shared Room' },
    { value: 'private', label: 'Private Room' },
    { value: 'studio', label: 'Studio Apartment' },
    { value: 'wg', label: 'WG Room' }
  ];

  const handleAddWard = () => {
    if (wardInput.trim() && !filters.wards.includes(wardInput.trim())) {
      setFilters(prev => ({
        ...prev,
        wards: [...prev.wards, wardInput.trim()]
      }));
      setWardInput('');
    }
  };

  const handleRemoveWard = (ward: string) => {
    setFilters(prev => ({
      ...prev,
      wards: prev.wards.filter(w => w !== ward)
    }));
  };

  const handleAddUniversity = () => {
    if (universityInput.trim() && !filters.universities.includes(universityInput.trim())) {
      setFilters(prev => ({
        ...prev,
        universities: [...prev.universities, universityInput.trim()]
      }));
      setUniversityInput('');
    }
  };

  const handleRemoveUniversity = (university: string) => {
    setFilters(prev => ({
      ...prev,
      universities: prev.universities.filter(u => u !== university)
    }));
  };

  const handleUniversityToggle = (university: string) => {
    setFilters(prev => ({
      ...prev,
      universities: prev.universities.includes(university)
        ? prev.universities.filter(u => u !== university)
        : [...prev.universities, university]
    }));
  };

  const resetFilters = () => {
    setFilters({
      maxDistance: [25],
      wards: [],
      ageRange: [18, 30],
      universities: [],
      budgetRange: [3000000, 8000000],
      roomType: 'any',
      furnished: null,
      smokingOk: false,
      petsOk: false,
      partiesOk: false,
      quietStudy: false,
      studyTogether: false,
      sameFieldPreferred: false,
      minCompatibility: [70],
      moveInDate: '',
    });
  };

  const applyFilters = () => {
    onApplyFilters(filters);
    onBack();
  };

  const activeFiltersCount = [
    filters.wards.length > 0,
    filters.universities.length > 0,
    filters.roomType !== 'any',
    filters.furnished !== null,
    filters.smokingOk,
    filters.petsOk,
    filters.partiesOk,
    filters.quietStudy,
    filters.studyTogether,
    filters.sameFieldPreferred,
    filters.moveInDate !== '',
  ].filter(Boolean).length;

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="flex items-center justify-between p-4">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Filters</span>
          </button>
          
          <div className="flex items-center space-x-2">
            {activeFiltersCount > 0 && (
              <Badge variant="secondary" className="bg-primary/10 text-primary">
                {activeFiltersCount} active
              </Badge>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={resetFilters}
              className="text-muted-foreground hover:text-foreground"
            >
              <RefreshCw className="w-4 h-4 mr-1" />
              Reset
            </Button>
          </div>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Location */}
        <Card className="p-4">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <MapPin className="w-5 h-5 text-primary" />
              <h3 className="font-medium">Location</h3>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Maximum Distance: {filters.maxDistance[0]} km
                </label>
                <Slider
                  value={filters.maxDistance}
                  onValueChange={(value) => setFilters(prev => ({ ...prev, maxDistance: value }))}
                  max={100}
                  min={1}
                  step={1}
                  className="w-full"
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Wards</label>
                {filters.wards.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-3">
                    {filters.wards.map(ward => (
                      <Badge
                        key={ward}
                        variant="default"
                        className="bg-primary text-primary-foreground flex items-center gap-1 pr-1"
                      >
                        <span>{ward}</span>
                        <button
                          onClick={() => handleRemoveWard(ward)}
                          className="ml-1 hover:bg-primary-foreground/20 rounded-full p-0.5 transition-colors"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                )}
                <div className="flex gap-2">
                  <Input
                    value={wardInput}
                    onChange={(e) => setWardInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddWard();
                      }
                    }}
                    placeholder="Type ward name and press Enter"
                    className="flex-1"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleAddWard}
                    className="shrink-0"
                  >
                    <Plus className="w-4 h-4 mr-1" />
                    Add
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Demographics */}
        <Card className="p-4">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <GraduationCap className="w-5 h-5 text-accent-teal" />
              <h3 className="font-medium">Demographics</h3>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Age Range: {filters.ageRange[0]} - {filters.ageRange[1]} years
                </label>
                <Slider
                  value={filters.ageRange}
                  onValueChange={(value) => setFilters(prev => ({ ...prev, ageRange: value }))}
                  max={35}
                  min={18}
                  step={1}
                  className="w-full"
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Universities</label>
                {filters.universities.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-3">
                    {filters.universities.map(university => (
                      <Badge
                        key={university}
                        variant="default"
                        className="bg-accent-teal text-white flex items-center gap-1 pr-1"
                      >
                        <span>{university}</span>
                        <button
                          onClick={() => handleRemoveUniversity(university)}
                          className="ml-1 hover:bg-white/20 rounded-full p-0.5 transition-colors"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                )}
                <div className="mb-3">
                  <p className="text-xs text-muted-foreground mb-2">Quick select:</p>
                  <div className="flex flex-wrap gap-2">
                    {universities.map(university => (
                      <Badge
                        key={university}
                        variant={filters.universities.includes(university) ? "default" : "outline"}
                        className={`cursor-pointer transition-colors text-xs ${
                          filters.universities.includes(university) 
                            ? 'bg-accent-teal text-white' 
                            : 'hover:bg-muted'
                        }`}
                        onClick={() => handleUniversityToggle(university)}
                      >
                        {university}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Input
                    value={universityInput}
                    onChange={(e) => setUniversityInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddUniversity();
                      }
                    }}
                    placeholder="Type university name and press Enter"
                    className="flex-1"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleAddUniversity}
                    className="shrink-0"
                  >
                    <Plus className="w-4 h-4 mr-1" />
                    Add
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Budget */}
        <Card className="p-4">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <Euro className="w-5 h-5 text-accent-salmon" />
              <h3 className="font-medium">Budget</h3>
            </div>
            
            <div>
              <label className="text-sm font-medium mb-2 block">
                Monthly Budget: {filters.budgetRange[0].toLocaleString()} - {filters.budgetRange[1].toLocaleString()} VND
              </label>
              <Slider
                value={filters.budgetRange}
                onValueChange={(value) => setFilters(prev => ({ ...prev, budgetRange: value }))}
                max={15000000}
                min={0}
                step={100000}
                className="w-full"
              />
            </div>
          </div>
        </Card>

        {/* Living Preferences */}
        <Card className="p-4">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <Home className="w-5 h-5 text-purple-500" />
              <h3 className="font-medium">Living Preferences</h3>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Room Type</label>
                <Select 
                  value={filters.roomType} 
                  onValueChange={(value) => setFilters(prev => ({ ...prev, roomType: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Any room type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="any">Any room type</SelectItem>
                    {roomTypes.map(type => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">Furnished</p>
                    <p className="text-xs text-muted-foreground">Prefer furnished rooms</p>
                  </div>
                  <Switch
                    checked={filters.furnished === true}
                    onCheckedChange={(checked) => 
                      setFilters(prev => ({ ...prev, furnished: checked ? true : null }))
                    }
                  />
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Lifestyle */}
        <Card className="p-4">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <Users className="w-5 h-5 text-green-500" />
              <h3 className="font-medium">Lifestyle</h3>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Cigarette className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">Smoking OK</p>
                    <p className="text-xs text-muted-foreground">Comfortable with smoking roommates</p>
                  </div>
                </div>
                <Switch
                  checked={filters.smokingOk}
                  onCheckedChange={(checked) => 
                    setFilters(prev => ({ ...prev, smokingOk: checked }))
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Dog className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">Pets OK</p>
                    <p className="text-xs text-muted-foreground">Comfortable with pets</p>
                  </div>
                </div>
                <Switch
                  checked={filters.petsOk}
                  onCheckedChange={(checked) => 
                    setFilters(prev => ({ ...prev, petsOk: checked }))
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Volume2 className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">Parties OK</p>
                    <p className="text-xs text-muted-foreground">Comfortable with social gatherings</p>
                  </div>
                </div>
                <Switch
                  checked={filters.partiesOk}
                  onCheckedChange={(checked) => 
                    setFilters(prev => ({ ...prev, partiesOk: checked }))
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">Quiet Study Time</p>
                    <p className="text-xs text-muted-foreground">Need quiet hours for studying</p>
                  </div>
                </div>
                <Switch
                  checked={filters.quietStudy}
                  onCheckedChange={(checked) => 
                    setFilters(prev => ({ ...prev, quietStudy: checked }))
                  }
                />
              </div>
            </div>
          </div>
        </Card>

        {/* Compatibility */}
        <Card className="p-4">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <Heart className="w-5 h-5 text-accent-salmon" />
              <h3 className="font-medium">Compatibility</h3>
            </div>
            
            <div>
              <label className="text-sm font-medium mb-2 block">
                Minimum Compatibility: {filters.minCompatibility[0]}%
              </label>
              <Slider
                value={filters.minCompatibility}
                onValueChange={(value) => setFilters(prev => ({ ...prev, minCompatibility: value }))}
                max={95}
                min={50}
                step={5}
                className="w-full"
              />
            </div>
          </div>
        </Card>

        {/* Apply Button */}
        <div className="sticky bottom-4">
          <Button 
            onClick={applyFilters}
            className="w-full bg-gradient-to-r from-primary to-accent-teal hover:from-primary/90 hover:to-accent-teal/90 text-white h-12"
          >
            Apply Filters
            {activeFiltersCount > 0 && (
              <Badge variant="secondary" className="ml-2 bg-white/20 text-white border-white/20">
                {activeFiltersCount}
              </Badge>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}