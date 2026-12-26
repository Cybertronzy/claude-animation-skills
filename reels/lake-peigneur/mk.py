import json
S=[]
def A(ch,*L):
    for t,g in L: S.append([ch,t,g])
A("o",("At breakfast time, there was a lake here. By lunchtime, there wasn't.",.5),
("It took an oil rig. It took trees. It took a string of barges.",.5),
("Then a canal started running backwards, to fill the hole.",.6),
("And deep under that lake, about fifty people were at work.",2.2))
A("1",("This is Lake Peigneur, in Louisiana, in the south of the United States. In 1980, it was a quiet place to catch catfish.",.45),
("It was big, but it was shallow. In most places, about as deep as a swimming pool.",.5),
("Now look underneath. Under the lake was a mountain of salt. And inside the salt was a mine.",.5),
("People had been digging there since 1919. They'd carved out huge rooms, held up by thick pillars of salt. The deepest level was about four hundred and fifty meters down.",.5),
("So. A lake on top. A giant empty space below.",.6),
("And then, somebody came looking for oil.",2.1))
A("2",("The oil company, Texaco, put a rig on the lake and started to drill. The hole was about as wide as a large pizza.",.45),
("Two nights later, before sunrise, the drill got stuck. More than three hundred and seventy meters down.",.5),
("Then the crew heard popping sounds. And the rig began to lean.",.5),
("They did a very smart thing. They left.",.6),
("Not long after, the tower fell over. It was about forty-five meters tall. The lake was about three meters deep.",.5),
("And the whole thing went under.",.8),
("So where did it go?",2.2))
A("3",("Down in the mine, the day shift had only just started. There were three visitors from a university, too. They had picked an interesting day.",.5),
("Around ten past eight, an electrician called Junius Gaddison heard banging.",.6),
("It was fuel drums, knocking together. They were floating towards him, on a river of mud.",.5),
("Remember, he's about four hundred meters underground. There isn't supposed to be a river.",.55),
("He warned the men near him. Then he flashed the lights three times. That was the signal. Everybody out.",2.1))
A("4",("Some men were far away, and hadn't seen the lights. So a foreman, Randy La Salle, drove off into the dark to find them.",.5),
("He found four of them. And he brought them back.",.5),
("The way out was a lift. People had to wait their turn, some of them with muddy water around their boots.",.5),
("Up it went. And down again. And up. And down.",.5),
("By nine o'clock, the last of them stepped out into the daylight.",.5),
("About fifty people went down into that mine. And every single one came out.",2.1))
A("5",("Up on the lake, two fishermen had noticed something odd. The water was moving. In a circle.",.5),
("They raced for the shore, tied the boat to a tree, and ran.",.4),
("When they looked back, the whirlpool was taking the tree.",.55),
("It grew to about four hundred meters across. It took the rig, then another rig, then the barges. A whole piece of the shore slid in, with part of a garden on it.",.5),
("And within about three hours, the lake was empty.",.9),
("Then a canal that normally carries water away from the lake turned around, and ran backwards. About thirty shrimp boats were left sitting on the bottom of it.",.45),
("The water poured over the edge like a waterfall, for about two days.",.5),
("And when the lake was full again, some of the barges popped back up.",.6),
("It's still there today. But now it's salty, and much deeper. And one brick chimney still sticks out of the water.",2.1))
A("6",("So, who pulled the plug?",.6),
("You probably think it's obvious. The drill went straight into the mine.",.45),
("And maybe it did. When they marked the drill's position on a map of the mine, it landed just inside.",.5),
("But the government's investigators found another problem. That mine had been slowly squashing for years. The ground above it was sinking, by several centimeters every year.",.5),
("So maybe it was the drill. Maybe it was the mine. Maybe it was both.",.5),
("And nobody could go down and check, because the crime scene was at the bottom of a lake. Even some of the drilling records had gone down the hole.",.5),
("After nine months, their answer was this. It was not possible to find the exact cause.",.6),
("The oil company and its contractor still paid the mine's owners thirty-two million dollars, to settle it out of court.",2.1))
A("7",("But here's the part I like best.",.5),
("A whole lake fell on top of about fifty people. And nobody was hurt getting out.",.5),
("Was it luck? Some of it.",.5),
("But three days earlier, the miners had a safety meeting. And they went over the escape plan. Again.",.5),
("I'm guessing it was not an exciting meeting.",.6),
("Then the lights flashed three times. And everybody knew exactly what to do.",.6),
("So the next time somebody makes you practice the boring thing, one more time?",.6),
("Maybe pay attention. You never know when a lake is coming.",.9),
("Next time: the British once grew a hedge across India. It was more than a thousand miles long. And it was there to guard salt.",7.2))
json.dump(S,open('script.json','w'),indent=0,ensure_ascii=False); print(len(S),sum(len(s[1].split()) for s in S))
