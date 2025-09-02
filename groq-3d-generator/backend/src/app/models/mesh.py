class Mesh:
    def __init__(self, vertices, faces):
        self.vertices = vertices
        self.faces = faces

    def to_dict(self):
        return {
            "vertices": self.vertices,
            "faces": self.faces
        }

    @classmethod
    def from_dict(cls, data):
        return cls(
            vertices=data.get("vertices"),
            faces=data.get("faces")
        )