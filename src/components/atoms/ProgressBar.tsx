import React from 'react'

interface ProgressBarProps {
    label: string
    current: number
    max: number
    className?: string
}

const ProgressBar:React.FC<ProgressBarProps> = ({ label, current, max, className = ""} ) => {
    const percentage = Math.min((current / max) * 100, 100)

    return (
        <div className={`w-full ${className}`}>
            <div className="flex items-center justify-between mb-2">
                <span className="text-white text-[18px] font-bold ">{label}</span>
                <span className="text-white text-[18px] font-bold ">
          {current}/{max}
        </span>
            </div>

            <div className="w-full border border-[#808080] border-opacity-[0.17] rounded-lg h-[30px] overflow-hidden px-[5px] pt-[5px] pb-[4px]">
                <div
                    className="h-full bg-[#17A25F] rounded-md transition-all duration-300 ease-out"
                    style={{ width: `${percentage}%` }}
                />
            </div>
        </div>
    )
}

export default ProgressBar