import axios from 'axios';

class GroqClient {
    private baseUrl: string;

    constructor(baseUrl: string) {
        this.baseUrl = baseUrl;
    }

    async generateModel(data: any): Promise<any> {
        try {
            const response = await axios.post(`${this.baseUrl}/generate`, data);
            return response.data;
        } catch (error) {
            throw new Error(`Error generating model: ${error.message}`);
        }
    }

    async getModelStatus(modelId: string): Promise<any> {
        try {
            const response = await axios.get(`${this.baseUrl}/status/${modelId}`);
            return response.data;
        } catch (error) {
            throw new Error(`Error fetching model status: ${error.message}`);
        }
    }
}

export default GroqClient;