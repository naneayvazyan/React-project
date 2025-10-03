import React from 'react';
import Icon from '../atoms/Icon';
import { useTranslation } from 'react-i18next';

interface IEditButtonProps {
    isActive: boolean;
    onClick: () => void;
    label?: string;
}

const EditButton: React.FC<IEditButtonProps> = ({
    isActive,
    onClick,
    label = 'Edit',
}) => {
    const { t } = useTranslation()
    return (
        <div
            onClick={onClick}
            className={`w-[72px] border border-gray-900 rounded-lg py-[6px] px-[12px] flex gap-[10px] items-center justify-center cursor-pointer ${isActive ? 'text-gray-450' : ''
                }`}
        >
            <Icon name="Edit" className="text-gray-450" />
            <p className="text-grey-450 text-xs font-bold">{t(label)}</p>
        </div>
    );
};

export default EditButton;
