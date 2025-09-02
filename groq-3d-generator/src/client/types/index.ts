export interface Model {
    id: string;
    name: string;
    description: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface InferenceRequest {
    modelId: string;
    inputData: any;
}

export interface InferenceResponse {
    success: boolean;
    outputData: any;
    error?: string;
}