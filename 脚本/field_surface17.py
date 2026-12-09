"""Generate seamless metre-scale sports surfaces from coloured fibres and rubber chips."""
from pathlib import Path
import numpy as np
from PIL import Image

root = Path(__file__).resolve().parents[1] / '资产'
rng = np.random.default_rng(1709)
size = 512
grain = rng.normal(size=(size, size))
# Short fibres lean in the direction of the pile. Wrapped offsets tile across the UV seams.
pile = sum(np.roll(grain, shift=(i, i // 2), axis=(0, 1)) for i in range(8)) / np.sqrt(8)
tufts = rng.normal(size=(size, size))
field = np.array([74, 111, 54]) + pile[:, :, None] * [6, 9, 4] + tufts[:, :, None] * [2, 3, 2]
Image.fromarray(field.clip(0, 255).astype('uint8')).save(root / '运动草纤维.jpg', quality=93)

chips = rng.normal(size=(size, size))
chips += .48 * np.roll(chips, 1, axis=1) + .34 * np.roll(chips, 1, axis=0)
rubber = np.array([89, 119, 120]) + chips[:, :, None] * [6, 7, 7]
Image.fromarray(rubber.clip(0, 255).astype('uint8')).save(root / '蓝绿跑道颗粒.jpg', quality=93)
