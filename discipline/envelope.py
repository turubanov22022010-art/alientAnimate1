import subprocess,json,array,math,sys
samples=array.array('h',subprocess.check_output(['ffmpeg','-v','error','-i',sys.argv[1],'-ac','1','-ar','24000','-f','s16le','-']))
with open('src/levels.json','w') as f:json.dump([round(min(1,math.sqrt(sum(x*x for x in samples[i:i+800])/800)/5900),3) for i in range(0,len(samples),800)],f)
