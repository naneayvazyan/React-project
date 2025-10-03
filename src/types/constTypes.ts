export interface IAsyncOperationState<D = null> {
    isLoading: boolean;
    isSuccess: boolean;
    isError: boolean;
    message: string | null;
    data: D | null;
}
