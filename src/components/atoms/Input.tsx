import React, { useState } from 'react';
import Icon from './Icon';
import { IconName } from 'assets/icons';

interface InputProps {
    inputRef?: React.RefObject<HTMLInputElement>;
    type?: 'text' | 'number' | 'password' | 'textarea';
    onChange: (value: string) => void;
    placeholder?: string;
    errorMessage?: string;
    leftIcon?: IconName;
    isSuccess?: boolean;
    disabled?: boolean;
    className?: string;
    isError?: boolean;
    label?: string;
    value?: string;
}

const Input: React.FC<InputProps> = ({
    placeholder = '',
    disabled = false,
    leftIcon = null,
    errorMessage = '',
    isSuccess = false,
    isError = false,
    inputRef = null,
    type = 'text',
    className = '',
    label = '',
    onChange,
    value,
    ...props
}) => {
    const [focus, setFocus] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const inputType = type === 'password' ? (showPassword ? 'text' : 'password') : type;

    const baseWrapperClasses = 'w-full h-full rounded-lg border bg-[#60606021] p-2 transition-colors duration-200 gap-2.5 max-md:p-1.5';
    const wrapperClasses = [
        baseWrapperClasses,
             isError
            ? '!border-red-600'
            : isSuccess
            ? '!border-green-600'
            : focus
            ? '!border-green-500'
            : 'border-[#60606021]',
        type !== 'textarea' ? 'flex items-center gap-2' : '',
        className
    ].join(' ');

    const labelClasses = [
        'mb-1 font-semibold text-sm text-gray-450',
    ].join(' ');

    const inputClasses = [
        'h-full w-full bg-transparent outline-none placeholder-gray-450 text-white text-sm',
        'text-base font-medium',
    ].join(' ');

    const iconBaseClasses = 'w-6 h-6 !text-gray-450';
    const iconActiveClasses = focus ? 'text-green-500' : '';
    const iconErrorClasses = isError ? 'text-red-600' : '';
    const iconDisabledClasses = disabled ? 'text-neutral-400 cursor-not-allowed' : '';
    const iconLeftClasses = [
        iconBaseClasses,
        iconDisabledClasses,
        iconErrorClasses,
        iconActiveClasses,
    ].join(' ');

    const iconRightClasses = [
        'cursor-pointer',
        iconBaseClasses,
        iconDisabledClasses,
        iconErrorClasses,
        iconActiveClasses,
    ].join(' ');

    const errorMessageClasses = 'text-red-600 font-semibold text-xs mt-1 h-4';

    return (
        <div className={className} {...props}>
            {label && <label className={labelClasses}>{label}</label>}
            <div className={wrapperClasses}>
                {leftIcon && <Icon name={leftIcon} size='20px' className={iconLeftClasses} />}
                <input
                    type={inputType}
                    className={inputClasses}
                    placeholder={placeholder}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    onFocus={() => setFocus(true)}
                    onBlur={() => setFocus(false)}
                    disabled={disabled}
                    ref={inputRef}
                />
                {type === 'password' && (
                    <Icon
                        name={showPassword ? 'Eye' : 'EyeClosed'}
                        className={iconRightClasses}
                        size="20px"
                        onClick={() => setShowPassword((prev) => !prev)}
                    />
                )}
            </div>
            {isError && <span className={errorMessageClasses}>{errorMessage}</span>}
        </div>
    );
};

export default Input;
