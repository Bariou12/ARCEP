import React from 'react';
import Image from 'next/image';
import { DataPlanTable } from './DataPlanTable';
import { MixedPlanTable } from './MixedPlanTable';
import { VoicePlanTable } from './VoicePlanTable';

interface OperatorSectionProps {
  name: string;
  logo?: string;
  showDataPlans?: boolean;
  showMixedPlans?: boolean;
  showVoicePlans?: boolean;
}

export const OperatorSection: React.FC<OperatorSectionProps> = ({
  name,
  logo,
  showDataPlans = true,
  showMixedPlans = true,
  showVoicePlans = true,
}) => {
  return (
    <section className="mb-12">
      <div className="flex items-center gap-3 mb-6">
        {logo ? (
          <div className="relative w-12 h-12">
            <Image
              src={logo}
              alt={`${name} logo`}
              fill
              className="object-contain"
            />
          </div>
        ) : (
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold bg-primary"
          >
            {name.charAt(0)}
          </div>
        )}
        <h2 className="text-2xl font-bold" style={{ color: '#00667E' }}>
          {name}
        </h2>
      </div>

      {/* Plan Tables */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        {showDataPlans && <DataPlanTable />}
        {showMixedPlans && <MixedPlanTable />}
        {showVoicePlans && <VoicePlanTable />}
      </div>
    </section>
  );
};
