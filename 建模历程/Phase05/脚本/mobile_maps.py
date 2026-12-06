from pathlib import Path
from PIL import Image
out=Path(__file__).resolve().parents[1]/'资产'
dst=out/'实时贴图';dst.mkdir(exist_ok=True)
for key in ('矿物','木纹','树皮','织纹'):
    for ch in ('Albedo','Roughness','Normal'):
        im=Image.open(out/'纹理'/(key+'_'+ch+'.png')).convert('RGB').resize((512,512),Image.Resampling.LANCZOS)
        im.save(dst/(key+'_'+ch+'.jpg'),quality=90,subsampling=0)
