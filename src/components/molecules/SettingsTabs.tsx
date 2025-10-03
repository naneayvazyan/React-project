import React from 'react';
import Icon from '../atoms/Icon';
import { IconName } from 'assets/icons';
import { useRouteTranslation } from 'hooks';

interface TabItem {
    name: "General" | "Billing";
    icon: IconName;
}

interface ISettingsTabsProps {
    activeTab: "General" | "Billing";
    setActiveTab: React.Dispatch<React.SetStateAction<"General" | "Billing">>;
}

const tabs: TabItem[] = [
    { name: 'General', icon: 'User' },
    { name: 'Billing', icon: 'Billing' },
];

const SettingsTabs: React.FC<ISettingsTabsProps> = ({ activeTab, setActiveTab }) => {
    const t = useRouteTranslation()
    return (
        <div className="flex border-b border-[#202020] w-full">
            {tabs.map((tab) => (
                <button
                    key={tab.name}
                    onClick={() => setActiveTab(tab.name)}
                    className={`relative flex items-center gap-2 py-5 px-[55px] text-base  transition max-sm:text-sm max-sm:px-[20px]
            ${activeTab === tab.name ? 'text-white font-bold' : 'text-gray-450 font-medium'}`}
                >
                    <Icon name={tab.icon} />
                    {t(tab.name)}
                    {activeTab === tab.name && (
                        <span className="absolute bottom-0 left-0 w-full h-[1px] bg-green-500" />
                    )}
                </button>
            ))}
        </div>
    );
};

export default SettingsTabs;
