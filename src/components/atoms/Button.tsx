import React, { ButtonHTMLAttributes } from 'react';
import Icon from './Icon';
import { IconName } from '@/assets/icons';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'transparent';
    size?: 'small' | 'big';
    rightIcon?: IconName;
    leftIcon?: IconName;
    isLoading?: boolean;
    label?: string;
}

const Button: React.FC<ButtonProps> = ({
    variant = 'primary',
    isLoading = false,
    rightIcon = null,
    leftIcon = null,
    size = 'big',
    label = null,
    className = '',
    ...props
}) => {
    const base =
        'inline-flex items-center justify-start gap-2 font-medium transition-all rounded-lg  w-full disabled:opacity-50 disabled:cursor-not-allowed';

    const sizeStyles = size === 'big' ? 'text-base font-bold py-2 px-4 max-md:px-2 max-md:py-1.5 ' : 'text-sm p-2 max-md:p-1';

    const variantStyles = {
        primary: 'bg-gradient-to-r from-green-450 to-green-850',
        secondary: 'shadow-[0_0_12px_3px_#056335]',
        transparent: 'bg-transparent border border-gray-600',
    }[variant];

    const buttonClassName =
        `relative text-white transition-all duration-400 hover:bg-gradient-to-l ${base} ${sizeStyles} ${variantStyles} ${className}`.trim();

    const iconSize = size === 'big' ? '24' : '20';

    return (
        <button className={buttonClassName} {...props}>
            {leftIcon && (
                <span className={isLoading ? 'invisible' : ''}>
                    <Icon name={leftIcon} size={iconSize} />
                </span>
            )}
            {label && (
                <span className={isLoading ? 'invisible' : ''}>
                    {label}
                </span>
            )}
            {rightIcon && (
                <span className={isLoading ? 'invisible' : ''}>
                    <Icon name={rightIcon} size={iconSize} />
                </span>
            )}
            {isLoading && (
                <span className="absolute left-1/2 -translate-x-1/2">
                    <Icon name="CircleLoading" size={iconSize} className="animate-spin" />
                </span>
            )}
        </button>
    );
};

export default Button;
