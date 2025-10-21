import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const DeviceFilters = ({ filters, onFilterChange, onClearFilters }) => {
  const hasActiveFilters = filters?.search;

  return (
    <div className="bg-card border border-border rounded-lg p-4">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 flex-1">
          <Input
            type="search"
            placeholder="Search devices..."
            value={filters?.search || ''}
            onChange={(e) => onFilterChange('search', e?.target?.value)}
            className="w-full sm:w-80"
            startIcon="Search"
          />
        </div>
        
        {hasActiveFilters && (
          <Button
            variant="outline"
            size="sm"
            onClick={onClearFilters}
            iconName="X"
            iconPosition="left"
            iconSize={14}
          >
            Clear Filters
          </Button>
        )}
      </div>
      
      {hasActiveFilters && (
        <div className="flex items-center space-x-2 mt-3 pt-3 border-t border-border">
          <Icon name="Filter" size={14} className="text-muted-foreground" />
          <span className="text-sm text-muted-foreground">
            Active filters: Search
          </span>
        </div>
      )}
    </div>
  );
};

export default DeviceFilters;