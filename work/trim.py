import json,os
from PIL import Image
d=json.load(open('research/data.json'))
for r in d:
  for s in r['en']['sizes']:
    lab,u,did,loc,wh=s[:5]
    raw='research/official/'+os.path.basename(u)
    im=Image.open(raw).convert('RGBA')
    bb=im.getchannel('A').point(lambda a:255 if a>8 else 0).getbbox()
    pad=int(0.02*max(im.size))
    bb=(max(0,bb[0]-pad),max(0,bb[1]-pad),min(im.width,bb[2]+pad),min(im.height,bb[3]+pad))
    c=im.crop(bb); w,h=c.size
    if h>1400: c=c.resize((round(w*1400/h),1400),Image.LANCZOS)
    c.save(loc,'WEBP',quality=90,method=6)
    print(os.path.basename(loc),im.size,'->',c.size,flush=True)
