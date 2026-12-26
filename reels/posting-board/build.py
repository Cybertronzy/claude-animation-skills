# Builds data.js and cover previews from the finished upload texts, so the board can never drift from them.
import re,json,subprocess,shutil,os
R='..'
def lst(p):
    s=open(p).read(); s=s[s.index('D=['):]; s=s[2:s.index('\n]')+2]; return eval(s)
def srt(p):
    b=[x.split('\n')[2:] for x in open(p).read().strip().split('\n\n')]
    return ' '.join(' '.join(x) for x in b)
def cover(src,name,w):
    shutil.copy(src,'covers/'+name)
    subprocess.run(['convert',src,'-resize',f'{w}x','-quality','80','covers/s-'+name],check=True)
TAGS={
'student-400':"sigmund freud, freud eels, male eel, eel mystery, european eel, young freud, weird history, history of science, eel facts",
'leaf-liar':"leptocephalus, eel larva, transparent fish, see through fish, baby eel, glass eel, animal metamorphosis, eel life cycle, ocean animals",
'never-born':"european eel, eel eggs, how do eels reproduce, where do eels come from, animal mystery, ocean mystery, unsolved science, eel facts",
'no-shore':"sargasso sea, sea without a shore, sea with no coast, atlantic ocean, ocean currents, sargassum, geography facts, ocean mystery",
'mud-animal':"aristotle, aristotle eels, spontaneous generation, ancient greek science, weird history, eel mystery, history of science, strange beliefs",
'followed-home':"eel migration, eel tracking, sargasso sea, azores, satellite tag, european eel, animal migration, ocean science, animal mystery",
'one-trip':"silver eel, eel migration, eel life cycle, european eel, animal migration, animals that breed once, river animals, eel facts",
'smaller-baby':"johannes schmidt, danish scientist, sargasso sea, eel larvae, history of science, ocean expedition, scientific discovery, eel mystery",
'nineteen-gone':"european eel, critically endangered animals, endangered eel, glass eels, eel decline, wildlife conservation, river dams, endangered species",
'correct-number':"mars climate orbiter, nasa mistake, metric vs imperial, unit conversion error, pounds newtons, spacecraft lost, mars mission, space disaster",
'two-endings':"mars climate orbiter, lost spacecraft, mars mystery, nasa lost spacecraft, space junk, orbiting the sun, mars mission, space mystery",
'one-wing':"mars climate orbiter, solar panel, sunlight pressure, solar radiation pressure, how spacecraft steer, spacecraft design, space physics, mars mission",
'nobody-loud':"mars climate orbiter, speaking up at work, workplace communication, nasa mistake, warning signs, engineering disasters, team communication, lessons from nasa",
'air-wall':"mars atmosphere, mars air, atmospheric entry, air resistance, spacecraft speed, mars climate orbiter, space physics, how fast is a spacecraft",
'last-chance':"mars climate orbiter, nasa mission control, last chance, trajectory correction, spacecraft lost, mars mission, nasa mistake, space history",
'long-dart':"how to fly to mars, mars journey, nine months to mars, orbital mechanics, mars mission, space navigation, moving target, space physics",
'too-early':"mars climate orbiter, lost signal, nasa signal lost, behind mars, 49 seconds, spacecraft lost, mars mission, space mystery",
'shallow-tower':"lake peigneur, oil rig disaster, sinkhole, vanished lake, salt mine, louisiana history, engineering disasters, lake disappeared, 1980",
'underground-river':"lake peigneur, salt mine, mine escape, survival story, true story, mine flooding, louisiana history, underground, 1980",
'canal-backwards':"lake peigneur, canal ran backwards, delcambre canal, river flowing backwards, waterfall, louisiana, vanished lake, strange geography",
'tree-left':"lake peigneur, whirlpool, giant whirlpool, fishing story, vanished lake, louisiana, fishermen escape, true story, 1980",
'lost-evidence':"lake peigneur, unsolved mystery, oil rig, salt mine, vanished lake, investigation, texaco, engineering disasters, what caused it",
'four-men':"lake peigneur, salt mine, mine rescue, foreman, survival story, true story, mine flooding, everyday heroes, louisiana history",
'barges-back':"lake peigneur, whirlpool, barges, why things float, vanished lake, buoyancy, louisiana, strange history, 1980",
'boring-meeting':"lake peigneur, safety meeting, fire drill, evacuation plan, workplace safety, mine escape, survival story, true story, lessons",
}
V=[]
def film(id,fam,p,sh,cov,end,play,story):
    t=open(p).read(); sec=lambda h:re.search(r'^## '+h+r'\n(.*?)(?=^## |\Z)',t,re.S|re.M).group(1).strip()
    d=sec('Description'); tags=sec('Tags')
    langs=re.findall(r'\*\*(.+?)\*\*\n(.+)\n(.+)',sec('Titles in other languages'))
    for c,_ in cov: cover(f'{R}/{sh}/covers/{c}',c,480)
    V.append(dict(id=id,fam=fam,film=1,title=sec('Title'),desc=d,hash=d.split('\n')[-1],tags=tags,pin=sec('Pinned comment'),covers=cov,
      tr=srt(f'{R}/{sh}/{id}-captions.srt'),srt=id+'-captions.srt',file=id+'.mp4',end=end,play=play,langs=langs,chap='\n'.join(re.findall(r'^\d:\d\d .+',d,re.M)),story=story))
def shorts(fam,dr,link,src,play):
    for n,t,d,q,h in lst(f'{R}/{dr}/upload.py'):
        cover(f'{R}/{dr}/out/{n}-cover.jpg',n+'-cover.jpg',270)
        desc=[d,'{{FILM}}']+([src] if src else [])+['The narration uses a computer-generated voice.',h]
        V.append(dict(id=n,fam=fam,film=0,title=t+' #shorts',name=t,desc='\n\n'.join(desc),ig=f'{d}\n\nThe full story is on our YouTube channel, HuhTronz.\n\n{h}',
          hash=h,tags=TAGS[n]+', '+'science explained, huhtronz',pin=q,covers=[[n+'-cover.jpg','']],tr=srt(f'{R}/{dr}/out/{n}-captions.srt'),
          srt=n+'-captions.srt',file=n+'.mp4',git=f'{fam}-short-{n}.mp4',play=play))
film('eel-mystery','eel',f'{R}/eel-mystery/eel-mystery-upload-text.md','eel-mystery',[['eel-mystery-thumbnail.jpg','']],'7:16','The Eel Mystery','It opens with "Nobody has ever seen this animal being born."')
shorts('eel','eel-shorts',0,'','The Eel Mystery')
film('mars-orbiter','mars',f'{R}/mars-orbiter/mars-orbiter-upload-text.md','mars-orbiter',[['mars-thumbnail-3.jpg','Best single choice'],['mars-thumbnail-1.jpg',''],['mars-thumbnail-2.jpg','']],'5:51','The Mars Mistake','It ends with a lake draining away. If yours ends with people dancing, it is the old one.')
shorts('mars','mars-shorts',0,'Source: NASA Mars Climate Orbiter Mishap Investigation Board, Phase I Report, 1999.','The Mars Mistake')
film('lake-peigneur','lake',f'{R}/lake-peigneur/lake-peigneur-upload-text.md','lake-peigneur',[['lake-thumbnail-1.jpg','Best single choice'],['lake-thumbnail-2.jpg',''],['lake-thumbnail-3.jpg','']],'5:08','The Vanished Lake','It opens with "At breakfast time, there was a lake here."')
l=V[-1]; l['desc'],k=re.subn(r'Watch the last one.*','{{MARS}}',l['desc']); assert k==1
shorts('lake','lake-shorts',0,'Based on published accounts of the 1981 US mine safety report on the flooding.','The Vanished Lake')
m=next(v for v in V if v['id']=='mars-orbiter')
m['desc'],k=re.subn(r'Watch the last one.*','{{EEL}}',m['desc']); assert k==1
for v in V:
    assert 'PASTE' not in json.dumps(v); assert len(v['title'])<=100; assert len(v['tags'])<=470,v['id']; print(v['id'],len(v['title']),len(v['tags']))
open('data.js','w').write('const VIDEOS = [\n'+',\n'.join(json.dumps(v,ensure_ascii=False) for v in V)+'\n];\n')
