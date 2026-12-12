"""Separate the two exterior streams after assembling Phase18 against the Phase17 baseline."""
from pathlib import Path
from assemble17 import Package,read
directory=Path(__file__).resolve().parents[1]/'实时'
full=directory/'teaching.glb'
doc,_=read(full)
names={'元培楼':set(),'炎培楼':set()}
for i in doc['scenes'][0]['nodes']:
    node=doc['nodes'][i]
    name=node['name']
    if node.get('extras',{}).get('buildingId')=='ZHC-005':names['炎培楼'].add(name)
    else:
        assert name.startswith(('ZHC-001','元培楼')),name
        names['元培楼'].add(name)
assert all(names.values())
yuan,yan=Package(),Package()
yuan.add(full,names['炎培楼']);yan.add(full,names['元培楼'])
yan.save(directory/'yanpei-shell.glb')
yuan.save(full)
