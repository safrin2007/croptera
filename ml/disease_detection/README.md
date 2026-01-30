# Disease Detection Model (Training)

Placeholder for training an image classifier for crop diseases.

## Suggested steps

1. **Dataset:** Use [PlantVillage](https://github.com/spMohanty/PlantVillage-Dataset) or [PlantDoc](https://github.com/pratikkayal/PlantDoc-Object-Detection-Dataset) (or similar). Organize as train/val/test by class (e.g. `tomato_early_blight`, `tomato_healthy`, …).

2. **Model:** Fine-tune a pretrained CNN (e.g. ResNet18, EfficientNet-B0) on the dataset. Export to PyTorch `.pt`/`.pth` or ONNX.

3. **Integration:** Point `DISEASE_MODEL_PATH` in backend `.env` to the exported model and implement loading + inference in `backend/app/ml/disease_detector.py`.

## Example (PyTorch)

```python
# train.py — sketch
import torch
from torchvision import models, transforms
# ... load dataset, train, save model
torch.save(model.state_dict(), "model.pt")
```
