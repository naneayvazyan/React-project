import React from "react";
import AuthContainer from 'components/molecules/auth/AuthContainer';
import SignUpForm from "components/molecules/auth/SignUpForm";

const SignUp: React.FC = () => {
    return (
        <AuthContainer isSuccess>
            <SignUpForm/>
        </AuthContainer>
    )
}

export default SignUp
