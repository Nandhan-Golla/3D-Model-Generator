import request from 'supertest';
import app from '../../src/server/index'; // Adjust the path as necessary

describe('Inference API', () => {
    it('should return a 200 status and a valid 3D model response', async () => {
        const response = await request(app)
            .post('/api/inference') // Adjust the endpoint as necessary
            .send({
                // Add necessary request body parameters for inference
                input: 'sample input data'
            });

        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('modelUrl'); // Adjust based on expected response structure
        expect(response.body.modelUrl).toMatch(/\.glb$/); // Assuming the model is in GLB format
    });

    it('should return a 400 status for invalid input', async () => {
        const response = await request(app)
            .post('/api/inference')
            .send({
                // Invalid input
                input: ''
            });

        expect(response.status).toBe(400);
        expect(response.body).toHaveProperty('error'); // Adjust based on expected error response structure
    });
});