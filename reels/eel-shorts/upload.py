# writes upload-text.md: one block per Short, in posting order
L="https://youtu.be/PASTE-LONG-VIDEO-LINK"
D=[
('student-400',"He cut open 400 eels for one tiny thing","A 19-year-old student was sent to find the one thing nobody could prove: a male eel. You already know his name.","What's something you gave up on, and what did you do instead?","#history #psychology #eels #science"),
('leaf-liar',"This leaf is alive. And it's lying.","Scientists gave this see-through fish its own name. Then one of them put some in a tank and watched it change.","What animal looks nothing like its baby pictures?","#animals #ocean #nature #science"),
('never-born',"Nobody has ever seen this animal born","People have eaten it for thousands of years. Nobody has ever found a wild egg.","What animal do you think is hiding the biggest secret?","#eels #mystery #nature #science"),
('no-shore',"This sea has no shore","Its borders are ocean currents, and it may be hiding one of nature's oldest secrets.","Where's the strangest place you've ever been in the water?","#ocean #geography #mystery #science"),
('mud-animal',"Aristotle said this animal grows from mud","One of history's greatest thinkers looked inside eel after eel, found nothing, and blamed the mud.","What's the strangest thing people used to believe?","#history #animals #science #eels"),
('followed-home',"Scientists tried to follow this eel home","26 eels, 26 trackers, and one swam into the area where scientists think they breed. Then the tag came off.","If you could follow one animal for a year, which one would you pick?","#ocean #animals #science #mystery"),
('one-trip',"This animal can wait 20 years for one trip","It lives in a river for years. Then one day it turns silver and leaves for good.","What's something you waited years for?","#animals #nature #ocean #science"),
('smaller-baby',"How do you find a birthplace in an ocean?","Johannes Schmidt had one simple idea. It took him the best part of two decades.","What's the longest you've ever spent looking for something?","#history #ocean #science #mystery"),
('nineteen-gone',"Here are 20 baby eels. Now lose 19.","Young eels arriving in Europe are down by about 95% since the 1980s. There is still hope.","What animal would you save first?","#wildlife #ocean #nature #endangered"),
]
o=["# Nine eel Shorts: upload text, in posting order\n","Post one a day, starting the day after the long video goes up. The first two have the strongest hooks.\n","## Same for every Short\n","- YouTube: add the long video under **Related video**. Category Education. Made for kids: No. Altered or AI content: No, because it is clearly a cartoon.\n- Instagram and Facebook: turn the AI label on. Use the cover file. Leave the YouTube link out, because links in captions don't open there.\n- Replace the long-video link below once that video is live.\n"]
for i,(n,t,d,q,h) in enumerate(D,1):
    o.append(f"## {i}. {t}\n\nVideo: `{n}.mp4`  \nCover: `{n}-cover.jpg`\n\n**YouTube title**\n\n{t} #shorts\n\n**YouTube description**\n\n{d}\n\nThe full story: {L}\n\nThe narration uses a computer-generated voice.\n\n{h}\n\n**Instagram and Facebook caption**\n\n{d}\n\nThe full story is on our YouTube channel, HuhTronz.\n\n{h}\n\n**Pinned comment**\n\n{q}\n")
open('eel-shorts-upload-text.md','w').write('\n'.join(o))
