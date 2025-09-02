import unittest
from src.app.inference.pipeline import generate_3d_model

class TestInference(unittest.TestCase):

    def test_generate_3d_model(self):
        input_data = {
            "parameters": {
                "shape": "cube",
                "size": 1.0
            }
        }
        expected_output = {
            "model": "3D model data for a cube of size 1.0"
        }
        output = generate_3d_model(input_data)
        self.assertEqual(output, expected_output)

    def test_generate_3d_model_invalid_shape(self):
        input_data = {
            "parameters": {
                "shape": "invalid_shape",
                "size": 1.0
            }
        }
        with self.assertRaises(ValueError):
            generate_3d_model(input_data)

    def test_generate_3d_model_missing_parameters(self):
        input_data = {}
        with self.assertRaises(KeyError):
            generate_3d_model(input_data)

if __name__ == '__main__':
    unittest.main()