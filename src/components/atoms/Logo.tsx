import React from 'react';

interface LogoProps {
  imageName: 'logo' | 'logoText' | 'LogoText2';
  height?: number | string;
  width?: number | string;
  alt?: string;
  className?: string;
}

const Logo: React.FC<LogoProps> = ({
  imageName,
  height = 'auto',
  width = 'auto',
  alt = 'Logo',
  className = '',
}) => {
  const getImagePath = (name: string) => {
    return `/images/png/${name}.png`;
  };

  return (
    <img
      src={getImagePath(imageName)}
      alt={alt}
      height={height}
      width={width}
      className={className}
    />
  );
};

export default Logo;
