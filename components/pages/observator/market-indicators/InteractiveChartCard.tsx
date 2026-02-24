import React from 'react';

interface InteractiveChartCardProps {
  title: string;
  icon?: React.ReactNode;
  chartType?: 'line' | 'pie' | 'bar' | 'area';
  bgColor?: string;
  chartBgColor?: string;
}

const ChartPlaceholderIcon = ({ type }: { type: string }) => {
  if (type === 'pie') {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="#00A5D4" strokeWidth="2"/>
        <path d="M12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22" stroke="#00667E" strokeWidth="2"/>
        <text x="12" y="15" textAnchor="middle" fill="#00667E" fontSize="8" fontWeight="bold">51%</text>
      </svg>
    );
  }

  if (type === 'bar') {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" width="120" height="80" viewBox="0 0 120 80" fill="none">
        <rect x="10" y="40" width="20" height="35" fill="#084F60" rx="2"/>
        <rect x="40" y="20" width="20" height="55" fill="#00667E" rx="2"/>
        <rect x="70" y="30" width="20" height="45" fill="#00A5D4" rx="2"/>
      </svg>
    );
  }

  // Default line chart
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="120" height="80" viewBox="0 0 120 80" fill="none">
      <path d="M10 60 L30 40 L50 45 L70 25 L90 35 L110 20" stroke="#00667E" strokeWidth="3" fill="none"/>
      <circle cx="10" cy="60" r="4" fill="#00A5D4"/>
      <circle cx="30" cy="40" r="4" fill="#00A5D4"/>
      <circle cx="50" cy="45" r="4" fill="#00A5D4"/>
      <circle cx="70" cy="25" r="4" fill="#00A5D4"/>
      <circle cx="90" cy="35" r="4" fill="#00A5D4"/>
      <circle cx="110" cy="20" r="4" fill="#00A5D4"/>
    </svg>
  );
};

const DefaultIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path d="M18 20V10M12 20V4M6 20V14" stroke="#00667E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const InteractiveChartCard: React.FC<InteractiveChartCardProps> = ({
  title,
  icon,
  chartType = 'line',
  bgColor = '#F0F9FF',
  chartBgColor = '#E0F2FE',
}) => {
  return (
    <div id="interactive-chart" className="rounded-lg p-6" style={{ backgroundColor: bgColor }}>
      {/* Header with icon and title */}
      <div className="flex items-center gap-2 mb-6">
        <div style={{ color: '#00667E' }}>
          {icon || <DefaultIcon />}
        </div>
        <h3 className="text-base font-semibold" style={{ color: '#00667E' }}>
          {title}
        </h3>
      </div>

      {/* Chart Placeholder */}
      <div
        className="rounded-lg flex items-center justify-center"
        style={{
          backgroundColor: chartBgColor,
          minHeight: '200px',
        }}
      >
        <div className="flex flex-col items-center gap-2">
          <ChartPlaceholderIcon type={chartType} />
          <p className="text-sm" style={{ color: '#4A5565' }}>
            Graphique interactif disponible
          </p>
        </div>
      </div>
    </div>
  );
};
