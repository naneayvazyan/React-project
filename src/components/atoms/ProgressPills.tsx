import React from 'react';

interface ProgressPillsProps {
    activity: { isDone: boolean }[]
}

const ProgressPills: React.FC<ProgressPillsProps> = ({activity}) => {
    const calculateDonePercentage = (items: { isDone: boolean }[]): number => {
        if (!items.length) return 0;

        const doneCount = items.filter(item => item.isDone).length;
        const totalCount = items.length;

        return Math.round((doneCount / totalCount) * 100);
    };

    const percent = calculateDonePercentage(activity)

  return (
    <div className="flex items-center gap-[7px]">
      <div className="flex gap-[7px]">
        {activity.map((item,index) => {
          const isActive = item.isDone;
          return (
            <div
              key={index}
              className={`h-2 w-[31px] rounded-[9px] ${
                isActive
                  ? 'bg-green-500 shadow-[0_0_6px_2px_#17A25F50]'
                  : 'bg-neutral-950'
              }`}
            />
          );
        })}
      </div>
      <span className="text-white text-xs font-bold">{percent}%</span>
    </div>
  );
};

export default ProgressPills;
