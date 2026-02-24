'use client';

import React, { useState } from 'react';

interface PlanFiltersProps {
  onFilterChange?: (filters: { operator: string; planType: string }) => void;
}

export const PlanFilters: React.FC<PlanFiltersProps> = ({ onFilterChange }) => {
  const [selectedOperator, setSelectedOperator] = useState('Tous les opérateurs');
  const [selectedPlanType, setSelectedPlanType] = useState('Tous');

  const operators = ['Tous les opérateurs', 'Togo', 'Moov Africa'];
  const planTypes = ['Tous', 'Data', 'Mixte', 'Voix'];

  const handleOperatorChange = (operator: string) => {
    setSelectedOperator(operator);
    onFilterChange?.({ operator, planType: selectedPlanType });
  };

  const handlePlanTypeChange = (planType: string) => {
    setSelectedPlanType(planType);
    onFilterChange?.({ operator: selectedOperator, planType });
  };

  return (
    <div className="bg-white rounded-lg p-6 mb-8 shadow-sm flex justify-between">
      {/* Operator Filters */}
      <div className="mb-6">
        <div className="flex flex-wrap gap-3">
          {operators.map((operator) => (
            <button
              key={operator}
              onClick={() => handleOperatorChange(operator)}
              className="px-4 py-2 rounded-full font-medium transition-all text-sm"
              style={{
                backgroundColor: selectedOperator === operator ? '#00667E' : 'white',
                color: selectedOperator === operator ? 'white' : '#00667E',
                border: '1px solid #00667E'
              }}
            >
              {operator}
            </button>
          ))}
        </div>
      </div>

      {/* Plan Type Filters */}
      <div className="flex gap-4 items-center">
        <h3 className="text-sm font-medium" style={{ color: '#00667E' }}>
          Type de forfait
        </h3>
        <div className="flex flex-wrap gap-3">
          {planTypes.map((planType) => (
            <button
              key={planType}
              onClick={() => handlePlanTypeChange(planType)}
              className="px-4 py-2 rounded-full font-medium transition-all text-sm"
              style={{
                backgroundColor: selectedPlanType === planType ? '#00667E' : 'white',
                color: selectedPlanType === planType ? 'white' : '#00667E',
                border: '1px solid #00667E'
              }}
            >
              {planType}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
