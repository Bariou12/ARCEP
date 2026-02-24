import FilesIcon from '@/public/icons/FilesIcon';
import DownloadIcon from '@/public/icons/DownloadIcon';
import React from 'react';

interface PDFDownloadCardProps {
  title: string;
  description: string;
  downloadUrl?: string;
}

const PDFIcon = () => (
  <DownloadIcon/>
);

const DownloadIconn = () => (
  <DownloadIcon/>
);

export const PDFDownloadCard: React.FC<PDFDownloadCardProps> = ({
  title,
  description,
  downloadUrl = '#',
}) => {
  return (
    <div id="telechargement-pdf" className="bg-white border border-gray-200 rounded-lg p-6 flex flex-col h-full">
      {/* Icon */}
      <div className="mb-4 bg-[#FF7300] w-8 rounded flex items-center justify-center py-2">
        <PDFIcon />
      </div>

      {/* Content */}
      <div className="flex-1">
        <h3 className="text-lg font-semibold mb-2" style={{ color: '#00667E' }}>
          {title}
        </h3>
        <p className="text-sm mb-4" style={{ color: '#4A5565' }}>
          {description}
        </p>
      </div>

      <a
        href={downloadUrl}
        className="w-full flex items-center justify-center gap-2 text-white font-medium py-3 px-4 rounded transition-opacity hover:opacity-90"
        style={{ backgroundColor: '#00667E' }}
      >
        <DownloadIconn />
        <span>Télécharger</span>
      </a>
    </div>
  );
};
