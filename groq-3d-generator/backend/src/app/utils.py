def generate_random_string(length=10):
    import random
    import string
    return ''.join(random.choices(string.ascii_letters + string.digits, k=length))

def validate_mesh_data(mesh_data):
    if not isinstance(mesh_data, dict):
        raise ValueError("Mesh data must be a dictionary.")
    required_keys = ['vertices', 'faces']
    for key in required_keys:
        if key not in mesh_data:
            raise ValueError(f"Missing required key: {key}")
    return True

def log_message(message):
    import logging
    logging.basicConfig(level=logging.INFO)
    logging.info(message)