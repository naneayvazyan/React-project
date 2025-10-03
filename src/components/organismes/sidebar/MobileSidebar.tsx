import React, { useEffect, useRef, useState } from 'react';
import { SidebarActiveIndicator } from 'components/molecules/sidebar/SidebarActiveIndicator';
import { SidebarItem } from 'components/molecules/sidebar/SidebarItem';
import { SIDEBAR_ITEMS } from 'utils/consts/sideBar';
import { useLocation, useNavigate } from 'react-router-dom';
import { MobileSidebarFooter } from 'components/molecules/sidebar/MobileSidebarFooter';
import LanguageSwitcher from 'components/molecules/LanguageSwitcher';
import { ROUTE_PATHS } from 'routes/consts';

interface IMobileSidebar {
    isOpenSidebar: boolean;
    setIsOpenSidebar: React.Dispatch<React.SetStateAction<boolean>>;
}

export const MobileSidebar: React.FC<IMobileSidebar> = ({ isOpenSidebar, setIsOpenSidebar }) => {
    const [isOpenSelect, setIsOpenSelect] = useState<boolean>(false);
    const [activeTabIndex, setActiveTabIndex] = useState<number>(0);
    const [openSlidebarIndex, setOpenSlidebarIndex] = useState<number>(0);

    const location = useLocation();
    const navigate = useNavigate();
    const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

    const openOptionsLink = (path: string) => {
        navigate(path);
        setActiveTabIndex(openSlidebarIndex);
        setIsOpenSelect(false);
        setIsOpenSidebar(false);
    };

    const onMouseEnter = (index: number, hasOptions: boolean) => {
        if (hoverTimeoutRef.current) {
            clearTimeout(hoverTimeoutRef.current);
        }
        if (!isOpenSidebar) {
            if (hasOptions) {
                setIsOpenSelect(true);
                setOpenSlidebarIndex(index);
            } else {
                setIsOpenSelect(false);
            }
        }
    };

    const onSidebarItemMouseEnter = (index: number, hasOptions: boolean) => {
        if (isOpenSelect && openSlidebarIndex !== index && !isOpenSidebar) {
            setIsOpenSelect(false);
        }
        onMouseEnter(index, hasOptions);
    };

    const onMouseLeave = () => {
        if (!isOpenSidebar) {
            if (hoverTimeoutRef.current) {
                clearTimeout(hoverTimeoutRef.current);
            }
            hoverTimeoutRef.current = setTimeout(() => {
                setIsOpenSelect(false);
            }, 150);
        }
    };

    const onDropdownMouseEnter = () => {
        if (hoverTimeoutRef.current) {
            clearTimeout(hoverTimeoutRef.current);
        }
    };

    const onDropdownMouseLeave = () => {
        if (!isOpenSidebar) {
            setIsOpenSelect(false);
        }
    };

    const onItemClick = (index: number, path?: string) => {
        setOpenSlidebarIndex(index);
        if (path) {
            navigate(path);
            setIsOpenSelect(false);
            setIsOpenSidebar(false);
        }
    };
    const onSettingsClick = () => {
        navigate(ROUTE_PATHS.SETTINGS, { state: { tab: 'Billing' } })
        setIsOpenSidebar(false);

    };
    const onToggleSelect = () => {
        setIsOpenSelect((prev) => !prev);
    };

    useEffect(() => {
        return () => {
            if (hoverTimeoutRef.current) {
                clearTimeout(hoverTimeoutRef.current);
            }
        };
    }, []);

    useEffect(() => {
        if (location.pathname) {
            const index = SIDEBAR_ITEMS.findIndex(
                (item) => item.path && location.pathname.includes(item.path),
            );
            if (index !== -1) {
                setActiveTabIndex(index);
            }
        }
    }, [location.pathname]);

    return (
        <div
            className={`fixed left-0 w-full h-[calc(100vh-70px)] bg-gray-950 top-[70px] duration-300 translate-all z-[10] ${isOpenSidebar ? 'translate-y-0' : '-translate-y-full'
                }`}
        >
            <div className='flex flex-col gap-[10px] relative overflow-hidden p-[30px]'>
                <SidebarActiveIndicator
                    activeTabIndex={activeTabIndex}
                    isOpenSidebar={isOpenSidebar}
                    isOpenSelect={isOpenSelect}
                    isMobile
                />

                {SIDEBAR_ITEMS.map((item, index) => (
                    <SidebarItem
                        key={index}
                        item={item}
                        index={index}
                        activeTabIndex={activeTabIndex}
                        isOpenSidebar={isOpenSidebar}
                        isOpenSelect={isOpenSelect}
                        openSlidebarIndex={openSlidebarIndex}
                        onItemClick={onItemClick}
                        onMouseEnter={onSidebarItemMouseEnter}
                        onMouseLeave={onMouseLeave}
                        onDropdownMouseEnter={onDropdownMouseEnter}
                        onDropdownMouseLeave={onDropdownMouseLeave}
                        onToggleSelect={onToggleSelect}
                        onOptionClick={openOptionsLink}
                    />
                ))}
            </div>
            <div className='pl-[30px] rtl:pl-0 rtl:pr-[30px]'>
                <LanguageSwitcher />
            </div>
            <hr className='border-neutral-950 mx-[30px] my-[10px]' />
            <MobileSidebarFooter onSettingsClick={onSettingsClick} />
        </div>
    );
};
