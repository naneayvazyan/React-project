import { IActivityStep, IBottomStep } from 'types/steps';

export const DOCUMENT_ACTIVITY_STEPS: IActivityStep[] = [
    { label: 'DocumentCreated', time: '10th January, 10:30', icon: 'Done', step: 1 },
    { label: 'DocumentSent', time: '10th January, 10:30', icon: 'DocumentExport', step: 2 },
    { label: 'ViewedRecipient', time: '', icon: 'EyeCheck', step: 3 },
    { label: 'SignedRecipient', time: '', icon: 'Pen', step: 4 },
    { label: 'DocumentCompleted', time: '', icon: 'DocumentCheck', step: 5 },
];
export const BOTTOM_STEPS: IBottomStep[] = [
    { label: 'UploadPrepare', icon: 'Done', step: 1 },
    { label: 'AssignConfigure', icon: 'DocumentExport', step: 2 },
    { label: 'SendSchedule', icon: 'EyeCheck', step: 3 },
];
export const BOTTOM_STEPS_TEMPLATE: IBottomStep[] = [
    { label: 'Upload', icon: 'Done', step: 1 },
    { label: 'AssignConfigure', icon: 'DocumentExport', step: 2 },
    { label: 'SendSchedule', icon: 'EyeCheck', step: 3 },
];
export const APPROVE_BOTTOM_STEPS: IBottomStep[] = [
    { label: 'ApproveDocument', icon: 'Done', step: 1 },
    { label: 'ProvideDetails', icon: 'DocumentExport', step: 2 },
    { label: 'PreviewDocument', icon: 'EyeCheck', step: 3 },
];
