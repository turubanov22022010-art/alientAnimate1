import concurrent.futures as cf,subprocess,json,datetime,re
repos='remotion-dev/remotion greensock/GSAP mrdoob/three.js pmndrs/react-three-fiber blender/blender pixijs/pixijs rive-app/rive-wasm airbnb/lottie-web ManimCommunity/manim d3/d3 patriciogonzalezvivo/lygia processing/p5.js microsoft/playwright browserbase/stagehand upstash/context7 firecrawl/firecrawl exa-labs/exa-mcp-server apify/apify-mcp-server opencv/opencv Breakthrough/PySceneDetect m-bain/whisperX librosa/librosa software-mansion/react-native-reanimated pmndrs/rapier microsoft/playwright-mcp'.split()
docs='https://www.remotion.dev/docs/license.md https://www.remotion.dev/docs/lambda https://developers.google.com/youtube/v3/docs/search/list https://developers.tiktok.com/doc/research-api-get-started https://developers.facebook.com/docs/instagram-platform/ https://elevenlabs.io/docs/api-reference/text-to-speech/convert-with-timestamps https://ai.google.dev/gemini-api/docs/video-understanding https://developer.vimeo.com/api/reference/videos https://docs.blender.org/api/current/ https://ffmpeg.org/ffmpeg-filters.html https://www.scenedetect.com/docs/latest/ https://docs.browserbase.com/ https://modal.com/docs https://docs.runpod.io/ https://fal.ai/docs https://replicate.com/docs'.split()
def read(x):
 try:
  if x in repos:
   r=json.loads(subprocess.check_output(['gh','api','repos/'+x],timeout=25,stderr=subprocess.DEVNULL))
   return dict(url=r['html_url'],license=(r.get('license') or {}).get('spdx_id'),pushed=r['pushed_at'],archived=r['archived'],description=r['description'])
  s=subprocess.check_output(['curl','-fsSL','--max-time','20',x],stderr=subprocess.DEVNULL).decode(errors='replace')
  t=re.sub(r'\s+',' ',re.sub('<[^>]*>',' ',re.sub(r'<(script|style).*?</\1>','',s,flags=re.S)))
  return dict(url=x,excerpt=t[:360],signals=re.findall(r'.{0,35}(?:free for|quota cost|alignment|sidechaincompress|approved researchers|license is|Free License).{0,80}',t,re.I)[:3])
 except Exception:return dict(url=x,error='unavailable')
with cf.ThreadPoolExecutor(5) as pool:json.dump(dict(date=str(datetime.date.today()),sources=list(pool.map(read,repos+docs))),open('knowledge/sources.json','w'),ensure_ascii=False,indent=2)
