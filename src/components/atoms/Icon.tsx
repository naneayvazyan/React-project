import React from 'react';
import { IconName, SVG } from 'assets/icons';

export interface IconProps {
    name: IconName;
    color?: string;
    size?: string;
    className?: string;
    onClick?: () => void;
}

const Icon: React.FC<IconProps & React.HTMLAttributes<SVGElement>> = ({
    name = 'Template',
    size = '24',
    className,
    onClick,
    ...props
}) => {
    const Icon = SVG[name];
    if (!Icon) {
        console.warn(`Icon with name "${name}" does not exist.`);
        return null;
    }
    return <Icon height={size} width={size} className={className} onClick={onClick} {...props} />;
};

export default Icon;
