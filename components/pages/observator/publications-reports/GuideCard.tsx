import React from 'react';

interface GuideCardProps {
  title: string;
  description: string;
  type?: 'fiber' | 'security' | 'quality';
  downloadUrl?: string;
}

// Icon for fiber deployment guide
const FiberIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Icon for security guide
const SecurityIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M12 22C12 22 20 18 20 12V5L12 2L4 5V12C4 18 12 22 12 22Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Icon for quality guide
const QualityIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M22 11.08V12C21.9988 14.1564 21.3005 16.2547 20.0093 17.9818C18.7182 19.7088 16.9033 20.9725 14.8354 21.5839C12.7674 22.1953 10.5573 22.1219 8.53447 21.3746C6.51168 20.6273 4.78465 19.2461 3.61096 17.4371C2.43727 15.628 1.87979 13.4881 2.02168 11.3363C2.16356 9.18455 2.99721 7.13631 4.39828 5.49706C5.79935 3.85781 7.69279 2.71537 9.79619 2.24013C11.8996 1.7649 14.1003 1.98232 16.07 2.85999" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M22 4L12 14.01L9 11.01" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const iconMap = {
  fiber: FiberIcon,
  security: SecurityIcon,
  quality: QualityIcon,
};

export const GuideCard: React.FC<GuideCardProps> = ({
  title,
  description,
  type = 'fiber',
  downloadUrl = '#',
}) => {
  const IconComponent = iconMap[type] || FiberIcon;

  return (
    <div className="bg-[#D6F1F3] rounded-lg p-6 flex flex-col h-full">
      {/* Icon */}
      <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4 bg-[#00A5D4]">
        <IconComponent />
      </div>

      {/* Content */}
      <div className="flex-1">
        <h3 className="text-lg font-semibold mb-3">
          {title}
        </h3>
        <p className="text-sm mb-4 text-tertiary">
          {description}
        </p>
      </div>

      {/* Download Button */}
      <a
        href={downloadUrl}
        className="w-full text-center bg-primary text-white font-medium py-3 px-4 rounded transition-opacity hover:opacity-90"
      >
        Consulter
      </a>
    </div>
  );
};
