import React from 'react';

import AuthContainer from 'components/molecules/auth/AuthContainer';
import VerifyForm from 'components/molecules/auth/VerifyForm';
import { useAppSelector } from 'store';
import { auth } from 'store/auth/selector';

const VerifyEmail: React.FC = () => {

    const { isSuccess } = useAppSelector(auth.verifyEmail);

    return (
        <AuthContainer isSuccess={isSuccess}>
            <VerifyForm />
        </AuthContainer>
    );
};

export default VerifyEmail;
