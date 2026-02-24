import React from 'react';
import Image from 'next/image';

interface FacebookIconProps {
  className?: string;
}

const FacebookIcon: React.FC<FacebookIconProps> = ({ className = '' }) => {
  return (
    <Image 
    
      src="/icons/svg/facebook.svg" 
      alt="Facebook" 
      width={24} 
      height={24}
      className={className}
    />
  );
};

export default FacebookIcon;