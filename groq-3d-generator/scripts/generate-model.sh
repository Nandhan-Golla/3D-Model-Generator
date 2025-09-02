#!/bin/bash

# This script generates a 3D model using the Groq Cloud inference service.

# Set environment variables
export GROQ_API_URL="https://api.groq.cloud/v1/inference"
export MODEL_TEMPLATE_PATH="./models/templates/model_template.json"
export OUTPUT_MODEL_PATH="./models/outputs/generated_model.obj"

# Function to generate the model
generate_model() {
    echo "Starting model generation..."

    # Call the Groq Cloud API for inference
    response=$(curl -s -X POST "$GROQ_API_URL" \
        -H "Content-Type: application/json" \
        -d @"$MODEL_TEMPLATE_PATH")

    # Check if the response contains an error
    if [[ $(echo "$response" | jq -r '.error') != "null" ]]; then
        echo "Error generating model: $(echo "$response" | jq -r '.error')"
        exit 1
    fi

    # Save the generated model to the output path
    echo "$response" | jq -r '.model' > "$OUTPUT_MODEL_PATH"
    echo "Model generated successfully at $OUTPUT_MODEL_PATH"
}

# Execute the function
generate_model