import bpy,json
from pathlib import Path
out=Path(__file__).resolve().parents[1];log={}
for name,groups in [('厥文楼三层资产',[c for c in bpy.data.collections if c.name.startswith('Juewen_')]),('朱雀河赛艇与码头',[bpy.data.collections[n] for n in ('Zhuque_Dock','Zhuque_RacingShell')])]:
    # Detach imported facade parents and scene-referencing material drivers in this temporary session.
    for group in groups:
        for ob in group.objects:
            if ob.parent:
                transform=ob.matrix_world.copy();ob.parent=None;ob.matrix_world=transform
            ob.animation_data_clear()
            if ob.type=='MESH':
                for m in ob.data.materials:
                    if not m:continue
                    m.animation_data_clear()
                    if m.node_tree:m.node_tree.animation_data_clear()
    f=out/'资产'/(name+'.blend');bpy.data.libraries.write(str(f),set(groups),fake_user=True,compress=True)
    with bpy.data.libraries.load(str(f)) as (src,dst):log[name]={'collections':list(src.collections),'meshes':len(src.meshes),'materials':len(src.materials),'images':list(src.images)}
(out/'核验/分项资产回读.json').write_text(json.dumps(log,ensure_ascii=False,indent=1))
