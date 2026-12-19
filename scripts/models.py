"""Run from repository root using Blender's bpy 4.3 module (Python 3.11)."""
import bpy as b, math, os, gzip
from math import pi, sin, cos
from pathlib import Path
from mathutils import Vector
out=Path('public/models').resolve()
out.mkdir(exist_ok=True)
b.ops.wm.read_factory_settings(use_empty=True)
palette={}
for name,color,metal,rough in [
 ('ceramic','e6edf8',.18,.24),('silver','a4b4c9',.78,.22),('rim','e9f8ff',.9,.13),
 ('onyx','192131',.35,.29),('black','070c13',.15,.24),('blue','3076ef',.45,.22),
 ('indigo','564be6',.6,.21),('mint','1de998',.12,.23),('ice','55edff',.1,.25),
 ('uv','9850ff',.1,.3),('screen','062e68',.18,.2)]:
 m=b.data.materials.new(name);m.diffuse_color=tuple((i/255)**2.2 for i in bytes.fromhex(color))+(1,);m.metallic=metal;m.roughness=rough;palette[name]=m
def finish(n,col,bev):
 o=b.context.object;o.name=n;o.data.materials.append(palette[col])
 if bev:
  m=o.modifiers.new('edge','BEVEL');m.width=bev;m.segments=4;m.harden_normals=True
  o.modifiers.new('polish','WEIGHTED_NORMAL')
 return o
def box(n,pos,size,col='ceramic',bev=.04):
 b.ops.mesh.primitive_cube_add(location=pos);o=b.context.object
 o.dimensions=size;b.ops.object.transform_apply(location=False,rotation=False,scale=True)
 return finish(n,col,bev)
def disc(n,pos,r,d,col='silver',front=False):
 b.ops.mesh.primitive_cylinder_add(vertices=32,radius=r,depth=d,location=pos,rotation=(pi/2 if front else 0,0,0))
 return finish(n,col,min(.025,d*.16))
def rod(n,a,z,r,col):
 v=Vector(z)-Vector(a);o=disc(n,(Vector(z)+Vector(a))/2,r,v.length,col);o.rotation_euler=v.to_track_quat('Z','Y').to_euler();return o
def save(name):
 file=out/(name+'.glb')
 b.ops.export_scene.gltf(filepath=str(file),export_apply=True,export_texcoords=False,export_yup=True,export_animations=False,export_cameras=False,export_lights=False)
 file.with_suffix('.glb.gz').write_bytes(gzip.compress(file.read_bytes(),mtime=0));file.unlink()
 b.ops.object.select_all(action='SELECT');b.ops.object.delete()
def prism(n,points,y,d,mat,bevel):
 pts=[((x-25.5)/10,q,(17.5-z)/10) for q in (y-d/2,y+d/2) for x,z in points]
 k=len(points);faces=[tuple(reversed(range(k))),tuple(range(k,2*k))]+[(i,(i+1)%k,k+(i+1)%k,k+i) for i in range(k)]
 mesh=b.data.meshes.new(n);mesh.from_pydata(pts,[],faces);mesh.update()
 o=b.data.objects.new(n,mesh);b.context.collection.objects.link(o);b.context.view_layer.objects.active=o
 finish(n,mat,bevel)
for n,pts,material,y in [('alpha',[(0,34),(18,1),(26.6,16.7),(22,25.2),(18,18),(9,34)],'silver',.18),('apex',[(15,34),(33,1),(51,34),(41.5,34),(33,18),(24.5,34)],'blue',-.15)]:
 for i,(dy,d,mat,edge) in enumerate([(0,.48,material,.078),(.29,.08,'rim',.025),(.415,.11,'indigo',.032),(.54,.07,'rim',.02)]):
  prism(n+str(i),pts,y+dy,d,mat,edge)
save('aa')
# Quadrotor and electromagnetic trap carrier
box('body',(0,0,.33),(1.36,1.43,.53),'onyx',.21)
box('lid',(0,0,.56),(1.22,1.25,.3),'silver',.13)
box('visor',(0,-.714,.36),(.9,.04,.13),'black')
box('nav',(0,-.74,.36),(.51,.02,.035),'mint')
disc('eye',(0,-.64,.06),.15,.24,'black',True)
disc('lens',(0,-.764,.06),.095,.025,'ice',True)
for x in [-1,1]:
 for y in [-1,1]:
  p=(1.73*x,1.49*y,.43)
  rod('boom',(.35*x,.42*y,.33),p,.099,'onyx')
  disc('motor',p,.218,.4,'black')
  disc('band',(p[0],p[1],.5),.222,.065,'mint')
  disc('axle',(p[0],p[1],.71),.08,.21,'silver')
  box('rotor',(p[0],p[1],.83),(2.3,.142,.04),'silver',.019)
  rod('leg',(.49*x,.45*y,.23),(.84*x,.53*y,-.8),.047,'onyx')
 rod('foot',(.84*x,-.82,-.8),(.84*x,.82,-.8),.055,'silver')
disc('magnet',(0,0,-.09),.32,.32,'silver')
for i,(r,d,col) in enumerate([(.43,.14,'onyx'),(.39,.095,'mint'),(.38,.38,'silver'),(.39,.06,'black'),(.36,.22,'onyx')]):
 z=[-.32,-.435,-.67,-.89,-1.03][i];disc('load',(0,0,z),r,d,col)
save('drone')
# Six individually addressable assemblies
for i in range(6):
 z=1.15-i*.46;n='part'+str(i)
 disc(n,(0,0,z),1.13,.29,['onyx','onyx','silver','onyx','black','silver'][i])
 disc(n,(0,0,z+.13),1.135,.055,['uv','mint','ice','mint','blue','mint'][i])
 disc(n,(0,0,z+.17),.97,.05,'black')
 disc(n,(0,0,z+.205),.43,.04,'silver')
 for j in range(12):
  a=j*pi/6
  box(n,(.78*cos(a),.78*sin(a),z+.208),(.23,.063,.023),'silver',.01).rotation_euler.z=a
 if i==2:
  disc(n,(0,-1.15,z),.19,.21,'black',True);disc(n,(0,-1.262,z),.11,.03,'ice',True)
 if i==0:disc(n,(0,0,z+.25),.26,.07,'uv')
save('trap')
# Concept kiosk with a raised height arm, contact surfaces and a digital guide
box('plinth',(0,-.26,-1.98),(2.04,1.93,.21),'silver',.095)
box('scale',(0,-.33,-1.83),(1.94,1.84,.17),'ceramic',.08)
box('column',(0,.35,-.23),(1.15,.65,3.45),'ceramic',.23)
box('housing',(0,0,.61),(2.04,.56,2.49),'ceramic',.26)
box('bezel',(0,-.274,.76),(1.81,.13,1.86),'onyx',.065)
box('display',(0,-.346,.76),(1.73,.035,1.77),'screen',.017)
box('mast',(0,.25,1.94),(.44,.44,.65),'silver',.095)
box('arch',(0,-.44,2.26),(.66,1.94,.21),'ceramic',.1)
disc('height',(0,-1.19,2.14),.12,.1,'ice')
disc('thermal',(0,-.27,1.76),.046,.09,'black',True)
box('tray',(0,-.54,-.41),(2.23,.88,.15),'ceramic',.07)
box('ecg',(0,-.981,-.4),(1.56,.02,.041),'blue',.01)
for x in [-1,1]:
 box('pad',(x*.69,-.66,-.305),(.44,.45,.085),'silver',.04)
 box('foot',(x*.27,-.65,-1.737),(.28,.62,.034),'blue',.016)
 box('edge',(x*.43,.018,-1.16),(.055,.03,1.02),'ice')
disc('pulse',(0,-.74,-.302),.114,.094,'blue')
disc('face',(0,-.397,.87),.54,.08,'ice',True)
disc('mask',(0,-.445,.87),.453,.045,'screen',True)
for x in [-1,1]:
 box('blink',(x*.175,-.48,.91),(.071,.028,.166),'ice',.014)
 disc('ear',(x*.57,-.4,.86),.096,.069,'ice',True)
for j in range(7):
 a=pi*1.32+j*.06*pi;disc('smile',(.24*cos(a),-.48,.93+.24*sin(a)),.022,.02,'ice',True)
for j in range(17):
 box('voice',((j-8)*.064,-.384,.117),(.027,.026,.05+.18*abs(cos(j*.76))),'ice',.01)
save('cor')
