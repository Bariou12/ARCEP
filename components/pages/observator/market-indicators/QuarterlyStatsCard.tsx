import React from 'react';

interface QuarterlyStatsCardProps {
  title: string;
  description: string;
  date: string;
  downloadUrl?: string;
}

const DocumentIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M14 2V8H20" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M16 13H8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M16 17H8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M10 9H9H8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const DownloadIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M8 10V2" stroke="white" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M14 10V12.6667C14 13.0203 13.8595 13.3594 13.6095 13.6095C13.3594 13.8595 13.0203 14 12.6667 14H3.33333C2.97971 14 2.64057 13.8595 2.39052 13.6095C2.14048 13.3594 2 13.0203 2 12.6667V10" stroke="white" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M4.66406 6.66602L7.9974 9.99935L11.3307 6.66602" stroke="white" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const QuarterlyStatsCard: React.FC<QuarterlyStatsCardProps> = ({
  title,
  description,
  date,
  downloadUrl = '#',
}) => {
  return (
    <div id="statistiques-trimestrielles" className="bg-[#D6F1F3] rounded-lg p-6 flex flex-col h-full">
      {/* Icon */}
      <div className="mb-4 bg-[#FF7300] w-8 rounded flex items-center justify-center py-2">
        <DocumentIcon />
      </div>

      {/* Content */}
      <div className="flex-1">
        <h3 className="text-lg font-semibold mb-2" style={{ color: '#00667E' }}>
          {title}
        </h3>
        <p className="text-sm mb-3" style={{ color: '#4A5565' }}>
          {description}
        </p>
        <p className="text-xs mb-4" style={{ color: '#4A5565' }}>
          Date de publication : {date}
        </p>
      </div>

      {/* Download Button */}
      <a
        href={downloadUrl}
        className="w-full flex items-center justify-center gap-2 text-white font-medium py-3 px-4 rounded transition-opacity hover:opacity-90"
        style={{ backgroundColor: '#00667E' }}
      >
        <DownloadIcon />
        <span>Télécharger</span>
      </a>
    </div>
  );
};
