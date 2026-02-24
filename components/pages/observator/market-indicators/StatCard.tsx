import React from 'react';

interface StatCardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  growth?: string;
  iconBgColor?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  icon,
  title,
  value,
  growth,
  iconBgColor = '#FFEDD4',
}) => {
  return (
    <div className="bg-[#D6F1F3] rounded-lg p-6 relative">
      {/* Growth indicator */}
      {growth && (
        <div className="absolute bg-[#DCFCE7] top-4 right-4 text-sm font-medium text-green-600">
          {growth}
        </div>
      )}

      {/* Icon */}
      <div
        className="w-12 h-12 rounded-full flex items-center justify-center mb-4"
        style={{ backgroundColor: iconBgColor , color:'#FF7300'}}
      >
        {icon}
      </div>

      {/* Title */}
      <p className="text-lg mb-2 text-tertiary">
        {title}
      </p>

      {/* Value */}
      <h3 className="text-4xl font-bold text-primary">
        {value}
      </h3>
    </div>
  );
};

// Icons for different stat types
export const MobileIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
    <rect x="5" y="2" width="14" height="20" rx="2" stroke="#FF7300" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <line x1="12" y1="18" x2="12" y2="18" stroke="#FF7300" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const PenetrationIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M22 12H18L15 21L9 3L6 12H2" stroke="#FF7300" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const InternetIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="10" stroke="#FF7300" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <line x1="2" y1="12" x2="22" y2="12" stroke="#FF7300" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 2C14.5013 4.73835 15.9228 8.29203 16 12C15.9228 15.708 14.5013 19.2616 12 22C9.49872 19.2616 8.07725 15.708 8 12C8.07725 8.29203 9.49872 4.73835 12 2Z" stroke="#FF7300" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const DataTrafficIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" stroke="#FF7300" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
