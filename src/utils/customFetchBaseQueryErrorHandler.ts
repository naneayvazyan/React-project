export const customFetchBaseQueryErrorHandler = (response: CustomFetchBaseQueryError) => {
    if ('errorData' in response.data && response.data.errorData) {
        return { message: response.data.errorData.errors };
    }

    if ('message' in response.data && response.data.message) {
        return { message: response.data.message };
    }

    return { message: 'Unknown error occurred' };
}