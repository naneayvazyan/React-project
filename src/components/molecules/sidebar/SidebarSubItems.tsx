import type React from "react"
import { useTranslation } from "react-i18next";

interface SidebarSubItemsProps {
  options: Array<{ label: string; path: string }>
  isOpen: boolean
  onOptionClick: (path: string) => void
}

export const SidebarSubItems: React.FC<SidebarSubItemsProps> = ({ options, isOpen, onOptionClick }) => {
  const { t } = useTranslation();
  return (
    <div className={`${isOpen ? "h-[66px] mt-3" : "h-0"} overflow-hidden flex flex-col duration-300 transition-all`}>
      {options?.map((option, optionIndex) => (
        <div
          onClick={() => onOptionClick(option.path)}
          key={optionIndex}
          className={`w-full flex items-center gap-2 px-2 py-1 pl-8 text-gray-450 hover:text-white ${window.location.pathname === option.path && "text-white"
            }`}
        >
          <p>{t(option.label)}</p>
        </div>
      ))}
    </div>
  )
}
