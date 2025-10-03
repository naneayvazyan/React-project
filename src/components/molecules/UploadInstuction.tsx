import React from 'react';
import Button from "../atoms/Button";
import Icon from "../atoms/Icon";
import { useRouteTranslation } from "hooks";
import { useTranslation } from 'react-i18next';

interface IFileUploadInstructionsProps {
    onClickDownload: () => void;
}
const TIPS = [
    "UseOur",
    "SeparateMultiple",
    'AvoidQuotes',
    "DontRemove",
];

const STEPS = [
    "UploadYour",
    "ReviewSelect",
];
const FileUploadInstructions: React.FC<IFileUploadInstructionsProps> = ({ onClickDownload }) => {
    const t = useRouteTranslation()
    const { t: t1 } = useTranslation();
    return (
        <div className="w-full p-[14px] bg-gray-950 rounded-[20px] text-white flex flex-col gap-4 items-center">
            <div className="flex items-center gap-2 text-lg font-semibold">
                <Icon name="File" className="text-green-450" />
                <h2 className="text-lg font-normal">{t1('File Instructions')}</h2>
            </div>

            <div className="space-y-1 text-base w-full flex flex-col items-start justify-start">
                {
                    STEPS.map((elem, index) => (
                        <div className="flex items-start gap-1" key={index}>
                            <span className="font-medium">{index + 1}.</span>
                            <span>{t(elem)}</span>
                        </div>
                    ))
                }

            </div>

            <div className="bg-[#131217] w-full p-3 rounded-[13px] text-sm space-y-1 flex flex-col gap-[6px]">
                <div className="flex items-center justify-between">
                    <span className="font-medium text-sm">{t('Tips')}:</span>
                    <Button label={t('DownloadTemplate')} rightIcon="Download" onClick={() => onClickDownload()} className="w-max py-[6px]" size="small" />
                </div >
    <div className="text-xs">
        {
            TIPS.map((elem, index) => (
                <div className="flex items-center gap-2" key={index}>
                    <span className="leading-7">•</span>
                    <span>{t(elem)}</span>
                </div>
            ))
        }
    </div>
            </div >
        </div >
    );
};

export default FileUploadInstructions;
