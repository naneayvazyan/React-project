import React, { useState, useRef } from 'react';
import i18n from 'i18n';
import Icon from '../atoms/Icon';
import { useOutsideClick } from 'hooks';
const LANGUAGES = [
    { code: 'en', label: 'EN' },
    { code: 'he', label: 'HE' },
];

const LanguageSwitcher: React.FC = () => {
    const [open, setOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>({} as HTMLDivElement);
    const toggleDropdown = () => setOpen(!open);
    const selectLanguage = (lang: any) => {
        i18n.changeLanguage(lang);
        localStorage.setItem('language', lang);
        document.documentElement.setAttribute('dir', lang === 'he' ? 'rtl' : 'ltr');
        document.documentElement.setAttribute('lang', lang);
        setOpen(false);
    };
    useOutsideClick(dropdownRef, () => {
        setOpen(false);
    });

    return (
        <div className="relative inline-block text-left" ref={dropdownRef}>
            <button
                onClick={toggleDropdown}
                className="flex items-center gap-2 p-[6px] rounded-lg bg-neutral-950 text-white border border-gray-950 hover:bg-neutral-800 transition"
            >
                <Icon name="Map" size='20' />
                <span className="font-bold text-sm">{i18n.language?.toUpperCase()}</span>
                <Icon
                    name='ArrowDown'
                    className={`transition duration-300 text-white  ${open ? 'rotate-180' : ''}`}
                />

            </button>

            {open && (
                <div className="absolute mt-2 w-full bg-gray-950 text-white rounded-lg shadow-lg p-2 z-[9999] flex flex-col gap-2">
                    {LANGUAGES.map((lang) => (
                        <button
                            key={lang.code}
                            onClick={() => selectLanguage(lang.code)}
                            className="w-full text-lg text-center transition p-2"
                        >
                            {lang.label}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

export default LanguageSwitcher;
