# writes lake-shorts-upload-text.md: one block per Short, in posting order
L="https://youtu.be/PASTE-LAKE-FILM-LINK"
D=[
('shallow-tower',"This shallow lake swallowed a whole tower","The lake was about three meters deep. The tower was about forty-five meters tall. It still disappeared.","What's the deepest water you've ever been in?","#history #mystery #science #engineering"),
('underground-river',"He heard a river. He was underground.","An electrician, a salt mine, and a stream of mud that should not have been there. What he did next helped get everyone out.","What's the strangest sound you've ever heard at work?","#history #survival #truestory #science"),
('canal-backwards',"This canal ran backwards for two days","It normally carries water away from the lake. Then the lake was gone.","What's the strangest thing you've ever seen water do?","#geography #history #science #water"),
('tree-left',"He tied his boat to a tree. Then the tree left.","Two men went out to catch catfish. The lake had other plans.","What's your worst fishing or boating story?","#history #fishing #truestory #lake"),
('lost-evidence',"The evidence fell down the same hole","Two suspects, nine months of work, and a crime scene at the bottom of a lake.","The drill, the mine, or both? What's your verdict?","#mystery #history #truecrime #science"),
('four-men',"Four men never saw the warning","Everyone else was heading out. One foreman drove the other way.","Who's the person you'd want to come looking for you?","#history #survival #truestory #hero"),
('barges-back',"These barges came back from the dead","A whirlpool pulled them under. Days later, the lake gave some of them back.","What have you lost that turned up again much later?","#history #physics #lake #mystery"),
('boring-meeting',"A boring meeting helped save fifty people","Three days before the lake fell in, they went over the escape plan. Again.","What boring lesson turned out to be useful later?","#history #safety #work #truestory"),
]
o=["# Eight lake Shorts: upload text, in posting order\n","Post these after the lake film is live, one every 1 to 2 days, and after the Mars Shorts are finished.\n","## Same for every Short\n","- YouTube: add the lake film under **Related video**. Category Education. Made for kids: No. Altered or AI content: No, because it is clearly a cartoon.\n- Subtitles: video language English, then upload the matching `-captions.srt` file.\n- Instagram and Facebook: turn the AI label on. Use the cover file. Leave the YouTube link out, because links in captions don't open there.\n- Replace the film link below once the film is live.\n"]
for i,(n,t,d,q,h) in enumerate(D,1):
    o.append(f"## {i}. {t}\n\nVideo: `{n}.mp4`  \nCover: `{n}-cover.jpg`  \nSubtitles: `{n}-captions.srt`\n\n**YouTube title**\n\n{t} #shorts\n\n**YouTube description**\n\n{d}\n\nThe full story: {L}\n\nBased on published accounts of the 1981 US mine safety report on the flooding.\n\nThe narration uses a computer-generated voice.\n\n{h}\n\n**Instagram and Facebook caption**\n\n{d}\n\nThe full story is on our YouTube channel, HuhTronz.\n\n{h}\n\n**Pinned comment**\n\n{q}\n")
open('lake-shorts-upload-text.md','w').write('\n'.join(o))
