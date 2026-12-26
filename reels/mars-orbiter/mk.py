import json
S=[]
def A(ch,*L):
    for t,g in L: S.append([ch,t,g])
A("o",("September 23rd, 1999. A spacecraft is about to go behind Mars. When it does, its radio signal will disappear.",.3),
("That's fine. That's the plan. The engineers even know the exact second it should happen.",.7),
("The signal disappears.",.8),
("Forty-nine seconds too early.",.9),
("It should come back in about twenty-one minutes. So they wait. Twenty-one minutes. Twenty-two. Thirty.",.7),
("It never comes back.",.9),
("There was no explosion on camera. No alien. No meteor.",.4),
("The thing that destroyed this spacecraft was a number. And the number was correct.",.6),
("So how does a correct number destroy a spacecraft?",2.1))
A("1",("Meet the Mars Climate Orbiter. It launched in December 1998, and its job was lovely. It was going to be a weather satellite for another planet.",.45),
("The journey took nine months. And getting there is like throwing a dart at a moving target, from another moving target, when the dart takes nine months to land.",.5),
("The aim had to be very good. Pass too far from Mars, and you sail off into space.",.25),
("Pass too close, and you hit the atmosphere. At that speed, even thin air is a wall.",.5),
("The plan was to pass two hundred and twenty-six kilometers above Mars. The lowest it could possibly survive was about eighty.",.5),
("Remember that number. Eighty.",2.1))
A("2",("The orbiter had one odd feature. Its solar panel stuck out on one side only, like a bird with a single wing.",.45),
("Now, sunlight pushes. Very, very gently, but it pushes. And on a lopsided spacecraft, that push slowly tries to turn it.",.45),
("So inside, small spinning wheels pushed back. When those wheels got too fast, little thrusters fired to calm them down.",.45),
("Each puff was tiny. But each one also nudged the orbiter's path, just a little.",.4),
("And because of that single wing, the puffs came ten to fourteen times more often than the navigators expected.",.45),
("Tiny nudge. Tiny nudge. Tiny nudge. For nine months.",.5),
("That's not a problem, as long as somebody is counting them properly.",2.1))
A("3",("There were two teams. One, in Colorado, looked after the spacecraft. Their software worked out how hard each puff had pushed.",.3),
("They sent that number to the other team, in California, who worked out where the spacecraft was going.",.5),
("Let's say the file says one.",.6),
("The Colorado software means one pound of force, for one second.",.4),
("The California team reads one newton, for one second. Because that's what the rules said it would be.",.5),
("Same number. Different thing. One pound of force is about four and a half newtons.",.45),
("So every single puff was really more than four times stronger than the navigators believed.",.5),
("The number was right. The unit was wrong. And the computer never asked.",2.1))
A("4",("Now you might think, surely somebody noticed.",.5),
("Somebody did. That's the painful part.",.5),
("For the first four months, the thruster files had so many problems that the navigators couldn't use them at all. They had to find out about the puffs by email.",.45),
("In April, the files were fixed. And within about a week, the numbers looked strange.",.45),
("Through the spring and summer, one way of tracking the orbiter kept saying the same thing. You're closer to Mars than you think.",.5),
("People talked about it. They sent emails about it. But it never went into the official system for reporting problems. The one that forces somebody to stop and deal with it.",.5),
("Everybody had a small worry. Nobody had a loud one.",2.1))
A("5",("The final week. The orbiter should be on its way to two hundred and twenty-six kilometers.",.4),
("New estimates come in. More like a hundred and seventy. Perhaps a hundred and fifty.",.4),
("Lower than planned. But still above eighty.",.5),
("An hour before arrival, another update. A hundred and ten.",.6),
("There was one card left to play. A fifth course correction, a last little burn to push the orbiter higher. They talked about it.",.4),
("But nobody had prepared for it. Nothing had been tested. And the clock had run out.",.5),
("The engine fires. The orbiter slips behind Mars. Forty-nine seconds early.",2.2))
A("6",("Six days later, somebody finds it. Pounds. Newtons.",.5),
("They run the numbers again, this time with the right units. How high was it, really?",.5),
("Not two hundred and twenty-six. Not a hundred and ten.",.7),
("Fifty-seven.",1.1),
("The weather satellite had flown straight into the weather.",.5),
("Maybe the air tore it apart. Or maybe it came out the other side, broken, and it's still out there, circling the Sun. Investigators couldn't tell.",2.1))
A("7",("It's easy to laugh at this one. The space agency that forgot to convert.",.4),
("But read the investigation, and it tells a different story. It does name the units as the root cause. Then it lists eight more things that went wrong.",.25),
("Too few navigators. Not enough training. Teams that didn't talk enough. Software that nobody tested properly from one end to the other.",.5),
("The mistake was tiny. What made it deadly was that it had nine months to grow, and every chance to catch it slipped past.",.5),
("That's how a lot of disasters work. It's not one big mistake. It's a small one, that everybody could nearly see.",.6),
("So next time something looks slightly off, and you think, somebody else has probably checked that?",.6),
("Maybe be the loud one.",.9),
("Next time: in 1518, one woman started dancing in the street. Soon, dozens of people couldn't stop. And almost everything you've heard about it is wrong.",7.0))
json.dump(S,open('script.json','w'),indent=0,ensure_ascii=False); print(len(S),sum(len(s[1].split()) for s in S))
