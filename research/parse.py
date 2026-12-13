import re,html,json
def txt(x): 
  x=re.sub(r'<br\s*/?>',' ',x); return re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>','',x))).strip()
slugs=[l.split() for l in open('slugs.txt').read().split('\n') if l.strip()]
out=[]
for c,s in slugs:
  rec={'slug':s,'line':c,'url_en':f'https://www.malee.co.th/product/{s}/','url_th':f'https://www.malee.co.th/th/product/{s}/'}
  for lang,f in [('en','en_p_'+s+'.html'),('th','thx_p_'+s+'.html')]:
    h=open(f).read()
    m=re.search(r'<div class="product-main-header"><h1>(.*?)</h1><p>(.*?)</p>',h)
    col=re.search(r'--dynamic-bg-color:\s*(#\w+);\s*--dynamic-main-color:\s*(#\w+)',h)
    sizes=re.findall(r"changeProductImage\('([^']+)',\s*'([^']+)',\s*this\)\"?>\s*(.*?)\s*</button>",h,flags=re.S)
    h2=re.search(r'<div class="entry-header"><h2>(.*?)</h2>',h,flags=re.S)
    hid=h[h.find('<div style="display:none;">'):h.find('related-products-wrapper')]
    descs={}
    for did,body in re.findall(r'<div id="(desc-\d)">(.*?)</div>',hid,flags=re.S):
      ps=[txt(p) for p in re.findall(r'<p>(.*?)</p>',body,flags=re.S)]
      ps=[p for p in ps if p]
      if not ps and txt(body): ps=[txt(body)]
      if ps: descs[did]=ps
    bub=re.search(r'<div class="benefit-bubbles">(.*?)</div></div></div>',h,flags=re.S)
    bubbles=[txt(b) for b in re.findall(r'<span>(.*?)</span>',bub.group(1),flags=re.S)] if bub else []
    rec[lang]={'cat':txt(m.group(1)) if m else None,'sub':txt(m.group(2)) if m else None,'name':txt(h2.group(1)) if h2 else None,
      'sizes':[[txt(l),u,d] for u,d,l in sizes],'descs':descs,'bubbles':bubbles}
    if lang=='en' and col: rec['colors']=[col.group(1),col.group(2)]
  out.append(rec)
json.dump(out,open('data.json','w'),ensure_ascii=False,indent=1)
for r in out:
  print(r['slug'],'|',r['en']['name'],'|',r['th']['name'],'|',[x[0] for x in r['en']['sizes']],[x[0] for x in r['th']['sizes']],'| descs',list(r['en']['descs']),list(r['th']['descs']),'| bub',r['en']['bubbles'],r['th']['bubbles'],r.get('colors'))