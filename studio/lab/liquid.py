"""Own GLSL ripple material. Run from studio/ with optional ModernGL and Pillow."""
import moderngl as gl,struct,math,sys
from PIL import Image
from pathlib import Path
ctx=gl.create_standalone_context(backend='egl')
prog=ctx.program(vertex_shader='''#version 330
in vec2 pos;out vec2 uv;
void main(){uv=pos;gl_Position=vec4(pos,0,1);}
''',fragment_shader='''#version 330
in vec2 uv;out vec4 frag;uniform float t;
float field(vec2 p){
 for(int i=1;i<=5;i++){float k=float(i);p+=0.27/k*sin(k*3.*p.yx+vec2(t,-t)*.8);}
 return sin(p.x*5.+sin(p.y*4.-t)+t)+.45*cos(length(p)*9.+t);
}
void main(){
 vec2 p=uv*vec2(.72,1.28);
 float z=field(p);
 vec3 n=normalize(vec3(z-field(p+vec2(.004,0)),z-field(p+vec2(0,.004)),.027));
 vec3 light=normalize(vec3(cos(t),sin(t),1.2));
 float spec=pow(max(dot(light,n),0.),16.);
 vec3 c=mix(vec3(.014,.04,.11),vec3(.06,.85,.76),smoothstep(-.6,1.6,z));
 c+=vec3(.86,.19,.1)*smoothstep(.0,1.,-z)+spec*.85;
 frag=vec4(c,1.);
}''')
buf=ctx.buffer(struct.pack('6f',-1,-1,3,-1,-1,3))
vao=ctx.simple_vertex_array(prog,buf,'pos')
fb=ctx.simple_framebuffer((360,640));fb.use()
def draw(frame):
 prog['t'].value=frame/30
 vao.render()
 return fb.read()
if __name__=='__main__':
 out=Path('out');out.mkdir(exist_ok=True)
 a=draw(0);assert draw(30)!=a and draw(0)==a
 Image.frombytes('RGB',fb.size,draw(int(sys.argv[1]) if len(sys.argv)>1 else 30)).transpose(Image.Transpose.FLIP_TOP_BOTTOM).save(out/'liquid.png')
 print(ctx.info['GL_RENDERER'])
