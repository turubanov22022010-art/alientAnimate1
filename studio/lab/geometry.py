# blender -b -t 2 -noaudio --factory-startup --python geometry.py
import bpy,math,json,os
bpy.ops.mesh.primitive_torus_add(major_segments=64,minor_segments=12,minor_radius=.22)
obj=bpy.context.object
for v in obj.data.vertices:v.co.z+=.25*math.sin(3*math.atan2(v.co.y,v.co.x))
os.makedirs('out',exist_ok=True)
json.dump(dict(vertices=[list(v.co) for v in obj.data.vertices],faces=[list(f.vertices) for f in obj.data.polygons]),open('out/torus.json','w'))
assert len(obj.data.vertices)==768
