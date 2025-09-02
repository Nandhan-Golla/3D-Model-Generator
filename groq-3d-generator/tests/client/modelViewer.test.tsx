import React from 'react';
import { render, screen } from '@testing-library/react';
import ModelViewer from '../../client/components/ModelViewer';

describe('ModelViewer Component', () => {
    test('renders ModelViewer without crashing', () => {
        render(<ModelViewer />);
        const modelViewerElement = screen.getByTestId('model-viewer');
        expect(modelViewerElement).toBeInTheDocument();
    });

    test('displays loading state initially', () => {
        render(<ModelViewer />);
        const loadingElement = screen.getByText(/loading/i);
        expect(loadingElement).toBeInTheDocument();
    });

    test('renders model when data is available', () => {
        const mockModelData = { /* mock model data */ };
        render(<ModelViewer modelData={mockModelData} />);
        const modelElement = screen.getByTestId('model');
        expect(modelElement).toBeInTheDocument();
    });
});