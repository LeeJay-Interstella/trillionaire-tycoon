#!/usr/bin/env python3
"""Build the game page from the readable source in this folder.

  python3 src/build.py BUILD            -> index.html + version.json for the live game (main)
  python3 src/build.py BUILD --visual   -> the same for the visual-branch preview (its own manifest and icon files)
  add --test                            -> also writes test.html (no config.js, with a window.__T test hook) for local testing
  add --no-min                          -> skip minifying (needs Node: run `npm install` in src/ once)

BUILD is a number such as 2026121520 (year, month, day, then a counter). Raise it to make players see "Update ready".
Run it from the repo root. Never commit config.js changes with secret keys: only the public anon key belongs there.
"""
import os,re,sys,json,subprocess
SRC=os.path.dirname(os.path.abspath(__file__));ROOT=os.path.dirname(SRC)
args=sys.argv[1:];build=next((a for a in args if a.isdigit()),None)
if not build:sys.exit(__doc__)
rd=lambda f:open(os.path.join(SRC,f),encoding='utf-8').read()
t=rd('mentor.js')
i=t.index(" // ---- prototype only: fire any moment on demand ----");j=t.index(" return{check,")
rel=t[:i]+t[j:]
rel=rel.replace("const MDIR='mentor/'","const MDIR='mentor/v1/'")
for a in ["\n  else if(a==='mtest')testPanel();","\n  else if(a==='mt'){const k=el.dataset.k;closeOv();setTimeout(()=>testRun(k),120)}"]:
    assert a in rel,a;rel=rel.replace(a,'')
assert 'testPanel' not in rel and 'mountTest' not in rel
c=rd('mentor.css')+rd('raid.css')
i=c.index("/* prototype-only test button and panel */");j=c.index("/* pointing hand + coach strip */")
c=c[:i]+c[j:]
c=c.replace(".mtt.new{background:#7B3FE4;color:#fff;grid-column:1/-1;text-align:center;font-size:14px}\n","")
assert 'mtestBtn' not in c and '.mtt' not in c
h=rd('base.html')
h=h.replace('</head>','<style>'+c+'</style></head>',1)
a="\n/* intro */\n// falling money";assert h.count(a)==1
h=h.replace(a,'\n'+rel+'\n'+rd('raid.js')+a)
h=re.sub(r'const BUILD=\d+,','const BUILD=%s,'%build,h,count=1)
if '--visual' in args:  # the preview names itself TapTycoon and uses its own icons, so it can sit next to the live game on a home screen
    for x,y in [('content="TapTycoon"><link rel="manifest" href="manifest.json">','content="TapTycoon"><link rel="manifest" href="manifest-visual.json">'),
                ("if(m)m.content='Visual';var l=document.querySelector('link[rel=manifest]');if(l)l.href='manifest-visual.json';",
                 "if(m)m.content='TapTycoon';var l=document.querySelector('link[rel=manifest]');if(l)l.href='manifest-visual.json';var ai=document.querySelector('link[rel=apple-touch-icon]');if(ai)ai.href='apple-touch-icon-visual.png';"),
                ('<link rel="apple-touch-icon" href="apple-touch-icon.png">','<link rel="apple-touch-icon" href="apple-touch-icon-visual.png">')]:
        assert h.count(x)==1,x;h=h.replace(x,y)
b=re.search(r'/\*build\*/const BUILD=(\d+),MUST=(\d+);',h);n=re.search(r'/\*notes\*/const NOTES=(\[.*?\]);',h)
open(os.path.join(ROOT,'version.json'),'w').write(json.dumps({'build':int(b.group(1)),'must':int(b.group(2)),'notes':json.loads(n.group(1)) if n else []},separators=(',',':'))+'\n')
out=[os.path.join(ROOT,'index.html')]
open(out[0],'w',encoding='utf-8').write(h)
if '--test' in args:
    out.append(os.path.join(ROOT,'test.html'))
    open(out[1],'w',encoding='utf-8').write(h.replace('<script src="config.js"></script>','').replace(a,"window.__T=c=>eval(c);"+a,1))
if '--no-min' not in args:subprocess.run(['node',os.path.join(SRC,'min.js')]+out,check=True)
print('built',build,'visual' if '--visual' in args else 'live')
