export interface ModelGenerationRequest {
    prompt: string;
    parameters: {
        resolution: number;
        style: string;
        format: 'obj' | 'fbx' | 'glb';
    };
}

export interface ModelGenerationResponse {
    modelId: string;
    status: 'pending' | 'completed' | 'failed';
    downloadUrl?: string;
    errorMessage?: string;
}

export interface InferenceResult {
    modelId: string;
    generatedModel: string; // Base64 encoded model data or URL
    timestamp: Date;
}