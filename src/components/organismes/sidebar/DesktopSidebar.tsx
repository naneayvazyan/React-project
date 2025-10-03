import React from 'react';
import { useEffect, useState, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { SIDEBAR_CREATE_ITEMS, SIDEBAR_ITEMS } from 'utils/consts/sideBar';
import { ROUTE_PATHS } from 'routes/consts';
import { useOutsideClick } from 'hooks/useOutSideClick';
import { SidebarHeader } from '../../molecules/sidebar/SidebarHeader';
import { SidebarItem } from '../../molecules/sidebar/SidebarItem';
import { SidebarFooter } from '../../molecules/sidebar/SidebarFooter';
import { SidebarActiveIndicator } from '../../molecules/sidebar/SidebarActiveIndicator';

interface ISideBar {
    isOpenSidebar: boolean;
    setIsOpenSidebar: React.Dispatch<React.SetStateAction<boolean>>
}

export const Sidebar: React.FC<ISideBar> = ({ isOpenSidebar, setIsOpenSidebar }) => {
    const [isOpenSelect, setIsOpenSelect] = useState<boolean>(false);
    const [activeTabIndex, setActiveTabIndex] = useState<number>(0);
    const [openSlidebarIndex, setOpenSlidebarIndex] = useState<number>(0);
    const [isOpenCreateItem, setIsOpenCreateItem] = useState<boolean>(false);

    const location = useLocation();
    const navigate = useNavigate();
    const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);
    const createItemRef = useRef<HTMLDivElement>({} as HTMLDivElement);

    const openOptionsLink = (path: string) => {
        navigate(path);
        setActiveTabIndex(openSlidebarIndex);
        setIsOpenSelect(false);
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
        }
    };

    const onToggleSelect = () => {
        setIsOpenSelect((prev) => !prev);
    };

    const onSettingsClick = () => {
        navigate(ROUTE_PATHS.SETTINGS);
    };

    const onToggleCreateItem = () => {
        setIsOpenCreateItem((prev) => !prev);
    };

    const onCreateItemClick = (path: string) => {
        navigate(path);
        setIsOpenCreateItem(false);
    };

    useOutsideClick(createItemRef, () => setIsOpenCreateItem(false));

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
            className={`
                fixed top-0 z-[21] flex flex-col h-screen bg-gray-950 justify-between duration-300 transition-all p-4
                ${isOpenSidebar ? 'w-[300px]' : 'w-[88px]'}
                left-0 rtl:left-auto rtl:right-0
                `}
        >
            <div className='flex flex-col gap-10'>
                <SidebarHeader
                    isOpenSidebar={isOpenSidebar}
                    onToggleSidebar={() => setIsOpenSidebar((prev) => !prev)}
                />

                <div className='flex flex-col gap-[10px] relative'>
                    <SidebarActiveIndicator
                        activeTabIndex={activeTabIndex}
                        isOpenSidebar={isOpenSidebar}
                        isOpenSelect={isOpenSelect}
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
            </div>

            <SidebarFooter
                isOpenSidebar={isOpenSidebar}
                isOpenCreateItem={isOpenCreateItem}
                createItems={SIDEBAR_CREATE_ITEMS}
                onSettingsClick={onSettingsClick}
                onToggleCreateItem={onToggleCreateItem}
                onCreateItemClick={onCreateItemClick}
                createItemRef={createItemRef}
            />
        </div>
    );
};
