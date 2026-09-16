"""Rebuild derived teaching maps from Stellarium Chinese index.json and HYG v4 CSV.gz.
Usage: python3 scripts/build-mansions.py [research-directory]
Derived catalog/lines: CC BY-SA 4.0. See public/data/ATTRIBUTION.txt.
"""
import csv,gzip,json,math,re,sys,hashlib
from pathlib import Path
root=Path(__file__).resolve().parents[1]; src=Path(sys.argv[1]) if len(sys.argv)>1 else root.parent/'research'
culture=json.loads((src/'chinese.json').read_text()); catalog={int(r['hip']):r for r in csv.DictReader(gzip.open(src/'hyg.csv.gz','rt')) if r['hip']}
editorial=json.loads((root/'scripts/mansion-editorial.json').read_text())
groups=[('东方青龙','角亢氐房心尾箕'),('北方玄武','斗牛女虚危室壁'),('西方白虎','奎娄胃昴毕觜参'),('南方朱雀','井鬼柳星张翼轸')]
def roman(s):
 v={'I':1,'V':5,'X':10,'L':50,'C':100};return sum(-v[c] if i+1<len(s) and v[c]<v[s[i+1]] else v[c] for i,c in enumerate(s))
def cn(n):
 return '一二三四五六七八九'[n-1] if n<10 else ('十' if n<20 else '二十')+('一二三四五六七八九'[n%10-1] if n%10 else '')
def relative(a,b):
 dx=b['x']-a['x'];dy=b['y']-a['y'];return ('右' if dx>20 else '左' if dx< -20 else '')+('下' if dy>20 else '上' if dy< -20 else '')+'方'
result=[]
for e in editorial:
 c=next(c for c in culture['constellations'] if c['common_name'].get('native')==e['name']+'宿' or (e['name']=='星' and c['common_name']['english']=='Star'))
 prefix=c['common_name']['english']; selected={}
 for hip in dict.fromkeys(h for line in c['lines'] for h in line):
  for name in culture['common_names'].get('HIP '+str(hip),[]):
   m=re.fullmatch(re.escape(prefix)+r' ([IVXLC]+)',name['english'])
   if m:selected[hip]=roman(m[1])
 hips=sorted(selected,key=selected.get);rows=[catalog[h] for h in hips]
 ras=[float(r['ra'])*math.pi/12 for r in rows];ds=[math.radians(float(r['dec'])) for r in rows]
 ra0=math.atan2(sum(map(math.sin,ras)),sum(map(math.cos,ras)));d0=sum(ds)/len(ds)
 points=[]
 for ra,d in zip(ras,ds):
  q=math.sin(d0)*math.sin(d)+math.cos(d0)*math.cos(d)*math.cos(ra-ra0)
  points.append((-math.cos(d)*math.sin(ra-ra0)/q,-(math.cos(d0)*math.sin(d)-math.sin(d0)*math.cos(d)*math.cos(ra-ra0))/q))
 xs,ys=zip(*points);scale=min(500/(max(xs)-min(xs)),340/(max(ys)-min(ys)));cx=(max(xs)+min(xs))/2;cy=(max(ys)+min(ys))/2
 stars=[dict(id='hip'+str(h),name=e['name']+'宿'+cn(selected[h]),x=round(520+(x-cx)*scale,2),y=round(340+(y-cy)*scale,2),r=round(max(2.1,5.8-float(r['mag'])*.65),2),hip=h,ra=float(r['ra']),dec=float(r['dec']),mag=float(r['mag'])) for h,r,(x,y) in zip(hips,rows,points)]
 for s in stars:
  s['hitRadius']=round(min(28,min(math.hypot(s['x']-t['x'],s['y']-t['y'])/2 for t in stars if s!=t)),2)
 first=min(stars,key=lambda s:s['mag']);second=max(stars,key=lambda s:math.hypot(s['x']-first['x'],s['y']-first['y']));targets=[first,second]
 if len(stars)>3:targets.append(max((s for s in stars if s not in targets),key=lambda s:min(math.hypot(s['x']-t['x'],s['y']-t['y']) for t in targets)))
 steps=['找到本图较亮的'+first['name']]+['从'+targets[i-1]['name']+'向'+relative(targets[i-1],s)+'寻找'+s['name'] for i,s in enumerate(targets[1:],1)]
 hints=['观察星点大小与亮度；必要时点“显示星名”，先记住它的位置。']+['沿连线观察相对位置，目标在上一颗星的'+relative(targets[i-1],s)+'。' for i,s in enumerate(targets[1:],1)]
 group=next(g for g,names in groups if e['name'] in names)
 lines=[[hips.index(a),hips.index(b)] for line in c['lines'] for a,b in zip(line,line[1:]) if a in hips and b in hips]
 result.append(dict(name=e['name'],group=group,lesson=dict(title=e['title'],sub=e['name']+'宿 · '+group,text=e['text'],targets=[s['id'] for s in targets],steps=steps,hints=hints,note=e['note']),stars=stars,lines=lines,review=[first['id'],second['id']],pronunciation=e['name']+'宿 '+e['pinyin']+' xiù',quiz={k:e[k] for k in ['q','options','answer','why']}))
out=root/'public/data';out.mkdir(parents=True,exist_ok=True);(out/'mansions.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
print([(r['name'],len(r['stars'])) for r in result])
