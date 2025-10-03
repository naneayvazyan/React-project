import React from 'react';
import SignInForm from 'components/molecules/auth/SignInForm';
import AuthContainer from 'components/molecules/auth/AuthContainer';

const SignIn: React.FC = () => {
    return (
        <AuthContainer isSuccess>
            <SignInForm />
        </AuthContainer>
    );
};

export default SignIn;
