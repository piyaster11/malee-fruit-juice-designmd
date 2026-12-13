import json,os,subprocess,hashlib
from PIL import Image
d=json.load(open('research/data.json'))
for r in d:
  for lang in ['en','th']:
    b=[];[b.append(x) for x in r[lang]['bubbles'] if x not in b]; r[lang]['bubbles']=b
  for i,(lab,u,did) in enumerate(r['en']['sizes']):
    fn=os.path.basename(u); raw='research/official/'+fn
    if not os.path.exists(raw): subprocess.run(['curl','-sL','-A','Mozilla/5.0','-o',raw,u])
    im=Image.open(raw); w,h=im.size
    out=f"assets/packs/{r['slug']}-{lab.replace(' ','')}.webp"
    if h>1400: im=im.resize((round(w*1400/h),1400),Image.LANCZOS)
    im.save(out,'WEBP',quality=90,method=6)
    r['en']['sizes'][i].append(out); r['en']['sizes'][i].append([w,h])
    print(r['slug'],lab,(w,h),im.size,im.mode,os.path.getsize(out)//1024,'KB')
json.dump(d,open('research/data.json','w'),ensure_ascii=False,indent=1)
for r in d:
  print('##',r['slug']); print(' EN',r['en']['descs']); print(' TH',r['th']['descs'])