"""Authorized YouTube Data API or platform-exported JSON. Never infer retention."""
import os,sys,json,datetime,urllib.request as web,urllib.parse as url
def youtube(query):
 def api(route,**kw):
  req=web.Request('https://www.googleapis.com/youtube/v3/'+route+'?'+url.urlencode(kw),headers={'X-Goog-Api-Key':os.environ['YOUTUBE_API_KEY']})
  return json.load(web.urlopen(req,timeout=20))['items']
 ids=[r['id']['videoId'] for r in api('search',part='snippet',q=query,type='video',videoDuration='short',order='viewCount',maxResults=20)]
 if not ids:return []
 return [dict(platform='YouTube short duration (not verified Shorts)',channel=r['snippet']['channelTitle'],title=r['snippet']['title'],url='https://youtu.be/'+r['id'],views=int(r['statistics']['viewCount']) if 'viewCount' in r['statistics'] else None,published=r['snippet']['publishedAt']) for r in api('videos',part='snippet,statistics',id=','.join(ids))]
def report(rows):
 result={}
 for r in rows:
  key=r['platform']+' / '+r['channel']
  result.setdefault(key,[]).append(dict(r,hook=r['title'].split()[:6]))
 for group in result.values():group.sort(key=lambda r:r.get('views') if r.get('views')!=None else -1,reverse=True)
 return dict(processed=str(datetime.date.today()),groups=result)
if __name__=='__main__':
 rows=youtube(sys.argv[2]) if sys.argv[1]=='youtube' else json.load(open(sys.argv[1]))
 print(json.dumps(report(rows),ensure_ascii=False,indent=2))
