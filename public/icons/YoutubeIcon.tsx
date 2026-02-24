import React from 'react';
import Image from 'next/image';

interface YoutubeIconProps {
  className?: string;
}

const YoutubeIcon: React.FC<YoutubeIconProps> = ({ className = '' }) => {
  return (
    <Image 
      src="/icons/svg/youtube.svg" 
      alt="Youtube" 
      width={28} 
      height={26}
      className={className}
    />
  );
};

export default YoutubeIcon;