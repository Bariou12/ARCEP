import React from 'react';
import Image from 'next/image';

interface InstagramIconProps {
  className?: string;
}

const InstagramIcon: React.FC<InstagramIconProps> = ({ className = '' }) => {
  return (
    <Image 
      src="/icons/svg/instagram.svg" 
      alt="Instagram" 
      width={24} 
      height={24}
      className={className}
    />
  );
};

export default InstagramIcon;