import axios from "axios"

export const getTemplateFromAws = async (path: string, filename: string): Promise<File> => {
    try {
        const response = await axios.get(path, { responseType: 'blob' });
        
        if (response.status !== 200) {
            throw new Error(`Failed to fetch file: ${response.status}`);
        }
        
        const blob = response.data;
        const file = new File([blob], filename, { type: blob.type });
        
        return file;
    } catch (error) {
        console.error('Error fetching template from AWS:', error);
        throw new Error('Failed to load template file');
    }
};