import React from 'react';

interface PublicationCardProps {
  title: string;
  description: string;
  date: string;
  pageCount: number;
  downloadUrl?: string;
  type?: 'report' | 'study' | 'consultation' | 'decision';
}

const DocumentIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M6 22C5.46957 22 4.96086 21.7893 4.58579 21.4142C4.21071 21.0391 4 20.5304 4 20V4C4 3.46957 4.21071 2.96086 4.58579 2.58579C4.96086 2.21072 5.46957 2 6 2H14C14.3166 1.99949 14.6301 2.06161 14.9225 2.18277C15.215 2.30394 15.4806 2.48176 15.704 2.706L19.292 6.294C19.5168 6.51751 19.6952 6.78335 19.8167 7.07616C19.9382 7.36898 20.0005 7.68297 20 8V20C20 20.5304 19.7893 21.0391 19.4142 21.4142C19.0391 21.7893 18.5304 22 18 22H6Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M14 2V7C14 7.26522 14.1054 7.51957 14.2929 7.70711C14.4804 7.89464 14.7348 8 15 8H20" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M10 9H8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M16 13H8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M16 17H8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const DownloadIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M8 10V2" stroke="white" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M14 10V12.6667C14 13.0203 13.8595 13.3594 13.6095 13.6095C13.3594 13.8595 13.0203 14 12.6667 14H3.33333C2.97971 14 2.64057 13.8595 2.39052 13.6095C2.14048 13.3594 2 13.0203 2 12.6667V10" stroke="white" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M4.66406 6.66602L7.9974 9.99935L11.3307 6.66602" stroke="white" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const PublicationCard: React.FC<PublicationCardProps> = ({
  title,
  description,
  date,
  pageCount,
  downloadUrl = '#',
}) => {
  return (
    <div className="bg-[#D6F1F3] rounded-lg p-6 flex flex-col h-full">
      {/* Icon */}
      <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4 bg-[#00A5D4]">
        <DocumentIcon />
      </div>

      {/* Content */}
      <div className="flex-1">
        <h3 className="text-xl font-semibold mb-3">
          {title}
        </h3>
        <p className="text-sm mb-4 text-tertiary">
          {description}
        </p>
      </div>

      {/* Meta */}
      <div className="flex items-center gap-4 mb-4 text-sm text-tertiary">
        <span>{date}</span>
        <span>{pageCount} pages</span>
      </div>

      {/* Download Button */}
      <a
        href={downloadUrl}
        className="w-full flex items-center justify-center gap-2 text-white font-medium py-3 px-4 rounded transition-opacity hover:opacity-90 bg-primary"
      >
        <DownloadIcon />
        <span>Télécharger le rapport</span>
      </a>
    </div>
  );
};
