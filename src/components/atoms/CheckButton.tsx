import React from 'react';
import Icon from './Icon';

interface CheckButtonProps {
    label?: string;
    checked?: boolean;
    onChange?: (checked: boolean) => void;
    size?:'small'| 'big'
}

const CheckButton: React.FC<CheckButtonProps> = ({ label, checked = false, onChange, size='big'}) => {
    const toggleCheck = () => {
        onChange?.(!checked);
    };

    return (
        <button
            onClick={toggleCheck}
            className={`flex items-center  bg-transparent text-white w-max ${size==='big'?'gap-[15px]':'gap-[12px]'}`}
        >
            <div
                className={` flex items-center justify-center  border transition-all
          ${checked ? 'bg-green-500/10 border-green-500' : 'border-[#2b2b2b] bg-neutral-925'
          }
          ${size==='big'?'w-6 h-6 rounded-[10px]':'w-5 h-5 rounded-[4px]'}
        `}
            >
                {checked && <Icon name='Done' className='text-green-450' size='18' />}
            </div>
            {
                label &&
                <span className={`text-white ${size==='big'?'text-lg font-normal leading-[22px]':'text-sm font-bold'}`}>{label}</span>
            }
        </button>
    );
};

export default CheckButton;
