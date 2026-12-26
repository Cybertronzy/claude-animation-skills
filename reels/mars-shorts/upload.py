# writes mars-shorts-upload-text.md: one block per Short, in posting order
L="https://youtu.be/PASTE-MARS-FILM-LINK"
D=[
('correct-number',"A correct number destroyed this spacecraft","Two teams, one number, two different meanings. Nobody caught it for nine months.","What's the smallest mistake you've ever seen cause a big mess?","#space #mars #nasa #science"),
('two-endings',"This dead spacecraft might still be out there","You'll often hear that it burned up at Mars. The investigators weren't so sure.","If you could find one lost thing in space, what would it be?","#space #mars #mystery #nasa"),
('one-wing',"This spacecraft had only one wing","Sunlight pushes. On most spacecraft that's no problem. On this one, it started something.","What tiny thing has caused you a huge problem?","#space #physics #mars #science"),
('nobody-loud',"Somebody noticed. Nobody said it loudly.","The warning signs were there for months. People talked about them. They emailed about them.","When did you stay quiet and wish you hadn't?","#space #psychology #history #work"),
('air-wall',"How can thin air destroy a spacecraft?","The air on Mars is less than a fiftieth as thick as ours. At the right speed, that doesn't matter.","What's the fastest you've ever travelled, and in what?","#physics #mars #space #science"),
('last-chance',"They had one last chance to save it","One hour to go, one move left, and nobody had prepared it.","What's the closest you've ever cut a deadline?","#space #mars #nasa #history"),
('long-dart',"Imagine throwing a dart for nine months","You're standing on something that moves. So is the target.","What's the hardest thing you've ever tried to hit, catch or throw?","#space #mars #physics #science"),
('too-early',"This signal died 49 seconds too early","It was supposed to vanish. Just not yet.","What's the longest you've ever waited for a reply?","#space #mars #nasa #mystery"),
]
o=["# Eight Mars Shorts: upload text, in posting order\n","Post these after the Mars film is live, one every 1 to 2 days, and after the eel Shorts are finished.\n","## Same for every Short\n","- YouTube: add the Mars film under **Related video**. Category Education. Made for kids: No. Altered or AI content: No, because it is clearly a cartoon.\n- Subtitles: video language English, then upload the matching `-captions.srt` file.\n- Instagram and Facebook: turn the AI label on. Use the cover file. Leave the YouTube link out, because links in captions don't open there.\n- Replace the film link below once the film is live.\n"]
for i,(n,t,d,q,h) in enumerate(D,1):
    o.append(f"## {i}. {t}\n\nVideo: `{n}.mp4`  \nCover: `{n}-cover.jpg`  \nSubtitles: `{n}-captions.srt`\n\n**YouTube title**\n\n{t} #shorts\n\n**YouTube description**\n\n{d}\n\nThe full story: {L}\n\nSource: NASA Mars Climate Orbiter Mishap Investigation Board, Phase I Report, 1999.\n\nThe narration uses a computer-generated voice.\n\n{h}\n\n**Instagram and Facebook caption**\n\n{d}\n\nThe full story is on our YouTube channel, HuhTronz.\n\n{h}\n\n**Pinned comment**\n\n{q}\n")
open('mars-shorts-upload-text.md','w').write('\n'.join(o))
