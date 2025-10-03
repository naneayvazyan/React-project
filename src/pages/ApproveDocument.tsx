import React, { useState } from "react";
import { APPROVE_BOTTOM_STEPS } from 'utils/consts/steps';
import BottomSteps from 'components/molecules/BottomSteps';
import ProvideDetails from "components/molecules/approveDocument/steps/ProvideDetails";
import Approve from "components/molecules/approveDocument/steps/Approve";
import Preview from "components/molecules/approveDocument/steps/Preview";



const ApproveDocument: React.FC = () => {
    const [currentStep, setCurrentStep] = useState(0);

    const renderStep = () => {
        switch (currentStep) {
            case 0:
                return <Approve setCurrentStep={setCurrentStep} />
            case 1:
                return <ProvideDetails setCurrentStep={setCurrentStep}/>
            case 2:
                return <Preview/>;
            default:
                return null;
        }
    };

    return (
        <div className="w-full">
            <div className="h-[calc(100vh-120px) w-full">{renderStep()}</div>
            <BottomSteps steps={APPROVE_BOTTOM_STEPS} currentStep={currentStep} />
        </div>
    );
}

export default ApproveDocument