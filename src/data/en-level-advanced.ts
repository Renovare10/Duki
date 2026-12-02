import type { LibraryText } from "../types";

type AdvancedReading = Pick<LibraryText, "id" | "level" | "title" | "blurb" | "body"> & {
  topics: string[];
};

/** Original readings for the L7–8 shelf; order fixes their permanent createdAt values. */
const READINGS: AdvancedReading[] = [
  {
    id: "en-l7-the-second-violin", level: 7,
    title: "The Second Violin",
    blurb: "A repairer's daughter must decide what an old instrument is worth.",
    topics: ["arts", "family", "work"],
    body: `The violin arrived in a supermarket bag, wrapped in a towel that smelled of oranges. Its owner, a thin man in a delivery uniform, placed it on my father's workbench as carefully as if it were asleep. He wanted to know whether we could repair the crack beside the bridge. My father adjusted his glasses and asked how soon he needed it.

"Friday," the man said. "My daughter has an audition. She borrowed this from her school, and I dropped it."

It was Wednesday afternoon. My father had three customers waiting for repairs, and his right hand had been troubling him all week. I watched him move his fingers beneath the bench before he answered. He could mend the crack, he said, but the glue would need time. The instrument might not be ready by Friday morning.

The man nodded without looking up. Then he asked about the price. When my father told him, he took out his phone, opened something on the screen, and closed it again. He would think about it. He left the violin with us because carrying it around on his remaining deliveries seemed worse than leaving it anywhere else.

After he went, I said we should do the job free. I had recently returned from university and was helping in the shop until I found other work. My father asked whether I had also decided to pay the electricity bill. I told him he was being unkind. He said nothing, which was more annoying than an argument.

On a shelf above his desk stood a black case I knew well. Inside was my old violin, the one I had stopped playing at sixteen. It was a plain student instrument, worth less than the cracked one on the bench, but its sound was warm and even. I suggested lending it to the girl for Friday. My father looked at me for a moment, then asked me to check the strings.

That evening I played for the first time in nearly five years. The notes were ugly at first. My fingers remembered where to go but arrived too late, like people running for a train. Slowly, a tune came back. My father continued working in the next room. When I finished, he called out that the A string was slightly flat. I laughed, though he was right.

The delivery driver returned on Thursday with his daughter. She was perhaps fourteen, with wet hair and a serious expression. We explained the arrangement. Her father began thanking us, but she asked if she could try the instrument before accepting it. I liked her immediately. She played a short passage, stopped, adjusted the bow, and tried again. Then she said it would do very well.

While her father filled in the loan form, she asked why I had given up playing. I started to explain about exams and being busy. These were the answers I usually gave. She waited, looking directly at me. Eventually I admitted that I had disliked being average at something I loved. She considered this and said her teacher's orchestra needed second violins. Apparently they were always short of them.

They brought the instrument back on Saturday. She had not won a place, but the panel had invited her to try again the following year. Her father paid a deposit for the repair and arranged to pay the rest in smaller amounts. My father had already discussed this with him by phone. Neither of them seemed interested in making a speech about it.

After closing time, I took the black case from its shelf. Inside, the girl had left a folded rehearsal schedule with an address circled in blue. I asked my father if he could manage the shop alone on Tuesday evenings. He flexed his sore hand, considered the question, and said he supposed he had managed for the previous five years. This time, before I began to play, I checked the A string.`
  },
  {
    id: "en-l7-why-the-street-stays-hot", level: 7,
    title: "Food Truck Summer",
    blurb: "Two rival food trucks, one hot street, and a lunch crowd that can only choose one.",
    topics: ["work", "food", "humor"],
    body: `For three summers, Rosa's Tacos had been the only food truck on Harbour Street, and Rosa liked it that way. Every weekday at half past eleven, she parked in the same spot outside the insurance office, opened the window and started serving. By one o'clock there was a queue of thirty office workers, and by two she had usually sold out.

Then, on the first Monday in June, a shiny blue truck parked directly opposite her. On its side, in large white letters, were the words Big Dave's Burgers.

Big Dave was not particularly big. He was a cheerful man in his twenties with a baseball cap and a loudspeaker, which he used to announce his daily special. "Double cheese! Double bacon! Double happiness!" he shouted across the street.

Rosa watched three of her regular customers hesitate, look at her, look at Dave, and walk across the road.

"It's fine," she told her nephew Luis, who helped her in the truck during the school holidays. "People try new things. They'll come back."

They did not come back. By Friday, Rosa's queue had shrunk to twelve people, and Dave's had grown to forty. He had started giving away free lemonade with every burger. Rosa responded by lowering her prices. Dave responded with a buy-one-get-one-free offer. Rosa responded by not sleeping very well.

"This is a war," Luis said, delighted. He was fifteen and found the whole thing extremely entertaining.

"It's not a war," Rosa said. "It's business."

The following week, it became a war. Rosa added a new sauce, so spicy that customers had to sign a piece of paper before trying it. It was a huge success. Dave introduced a burger topped with pineapple and chilli and called it the Rosa Killer. Rosa was so angry that she burned two tortillas.

Then came the heat wave. On Wednesday, the temperature reached thirty-six degrees. Inside the trucks, beside the hot grills, it felt closer to fifty. At one o'clock, Rosa heard a loud bang from across the street, followed by silence. Dave's loudspeaker had stopped.

Luis leaned out of the window. "His generator's dead," he reported. "There's smoke coming out of it. He's got a queue of thirty people and no power."

Rosa kept working. It was not her problem. She served two customers and then looked across the street again. Dave was standing beside his truck with his cap in his hands, staring at a fridge full of meat that would be ruined in an hour. He looked about twelve years old.

Rosa sighed. "Luis," she said. "Get the long cable."

"Are you serious?"

"Just get it."

Her truck had a second generator, which she kept for emergencies. They ran the cable across the street, and Dave's fridge started humming again. His grill came back on. His customers cheered, although it was not clear whether they were cheering for Rosa or for the burgers.

When the lunch rush was over, Dave walked across the road carrying two cold lemonades. "I don't know what to say," he said. "Thank you. Seriously."

"You owe me for the fuel," Rosa said.

"Of course." He paused. "Can I ask you something? How do you make that sauce?"

Rosa laughed for the first time in two weeks. "Absolutely not."

By the end of the summer, they had reached an agreement. On Mondays, Wednesdays and Fridays, Rosa parked outside the insurance office and Dave parked by the station. On Tuesdays and Thursdays, they swapped. Once a month, they parked side by side and sold a special: a burger in a taco, with Rosa's sauce and Dave's pineapple. They called it the Peace Treaty. It was so popular that the local newspaper wrote about it.

Luis was disappointed. He said peace was boring. But he ate two Peace Treaties every time.`
  },
  {
    id: "en-l7-the-wrong-end-of-the-route", level: 7,
    title: "The Wrong End of the Route",
    blurb: "A trainee bus driver discovers why one passenger refuses to get off.",
    topics: ["travel", "work", "feelings"],
    body: `On my third morning as a bus driver, I reached the final stop with one passenger still aboard. She was sitting behind the empty space for wheelchairs, holding a paper bag against her knees. I switched off the engine and told her we had arrived. She looked through the window, then back at me. This was not where she wanted to be.

I had spent the whole route worrying about small mistakes. At the market I had stopped too far from the pavement. Outside the hospital I had shut the doors before a man with a walking stick reached them, then opened them again in embarrassment. Now I wondered whether I had missed a turn. I checked the route number on the dashboard. It was correct.

The woman showed me an appointment letter. She needed the eye clinic on West Road. We were at the sports center on East Road, several kilometers away. She said the number 18 had always taken her to the clinic. Until the previous month, that was true. A route change had sent it through the new housing district instead. The replacement service was the number 31.

I explained this twice, each time less successfully. She became quiet. I recognized the expression because my mother wore it when a machine at the railway station rejected her payment. It was the look of someone trying not to cause trouble while realizing that everyone nearby was waiting for her to disappear.

My break was twelve minutes long. The clinic appointment was in twenty. I thought about driving her there. The road was wide enough, and there were no other passengers. For a moment it seemed obvious. Then I remembered the controller's warning: a bus was not a private car, and we could not invent routes. I used the radio to explain the situation.

The controller asked whether the passenger was safe and whether she needed medical assistance. I said she seemed well, just worried. He told me to stay at the stop while he checked the connecting services. Through the open front door came the sounds of a swimming lesson. Children were shouting behind the sports center wall. The woman folded her letter until the clinic address disappeared inside it.

"My son offered to come," she said. "I told him I could manage a bus."

I admitted that I had been driving one for only three days and was not sure I could manage it either. She gave a short laugh. Then the radio sounded. The 31 would leave from the next street in eight minutes, but its journey to the clinic would take half an hour. There was no way to reach her appointment on time by bus.

I asked if she wanted help calling the clinic. She handed me the letter, then changed her mind and took out her own phone. I pointed to the number. While she spoke to the receptionist, I drew a small map on the back of an old duty sheet. I marked our stop, the crossing with traffic lights, and the shelter for the 31.

The receptionist said she could still be seen, though she might have to wait. Relief made the woman suddenly talkative. She told me about the trouble with her left eye, her son's new baby, and the mistake in the bus company's printed leaflet. The controller asked over the radio whether I was ready to begin the return service. My break had ended.

At the door, the woman studied my map. "You draw like my grandson," she said. I apologized. "He's six," she added, and smiled before stepping down.

I watched until she reached the crossing, then started the engine. That afternoon I reported the outdated leaflet to my supervisor. I wanted the story to end with a corrected notice appearing the next morning, but it took two weeks. In the meantime, I learned to ask passengers for destinations when they seemed uncertain. I also learned where the connecting services stopped. These were not questions on the driving test, although I needed the answers almost every day.`
  },
  {
    id: "en-l7-a-loaf-full-of-holes", level: 7,
    title: "A Loaf Full of Holes",
    blurb: "A stressed software engineer takes up baking. Then he enters the office bake-off.",
    topics: ["food", "work", "humor"],
    body: `When Nathan's doctor told him he needed a hobby, he assumed she was joking. He was a software engineer who worked sixty hours a week, ate lunch at his desk and checked his email in the shower. His hobby, as far as he was concerned, was sleeping.

"I'm serious," she said, writing something on her computer. "Your blood pressure is too high for a thirty-four-year-old. Find something you do with your hands that has nothing to do with a screen."

That weekend, Nathan watched a video about making sourdough bread. It was not a decision so much as an accident; the video simply started playing after another one finished. But something about it caught his attention. The baker in the video spoke slowly. She folded the dough gently, waited, folded it again, and waited some more. Nothing about it was urgent. Nathan found it almost hypnotic.

He bought flour, a glass jar and a set of digital scales. Following the instructions, he mixed flour and water to make what bakers call a starter, a living mixture of wild yeast and bacteria that makes bread rise. Every morning, before checking his email, he fed it more flour and water and watched it bubble. He gave it a name, Gerald, and was slightly embarrassed when he caught himself saying good morning to it.

His first loaf was flat and as hard as a brick. His second was raw in the middle. His third was edible, if you were hungry and not fussy. But by the end of the month, he was producing bread that his flatmate described, with his mouth full, as "actually amazing."

The surprising thing was what happened to the rest of his life. Sourdough could not be rushed. If the dough needed four hours, it needed four hours, regardless of deadlines. So Nathan began leaving work on time. He stopped answering messages after eight. He slept better. At his next check-up, his blood pressure had come down.

Then, in October, an email went round the office. The company was holding its first bake-off. Each team would enter one item, and the winner would be chosen by the chief executive, Patricia Lang, a woman known for her sharp suits and sharper questions.

"You have to enter," said his colleague Aisha. "You never stop talking about your bread."

"I talk about it a normal amount," said Nathan, who had once spent twenty minutes explaining hydration levels to the delivery driver.

He entered. The night before the competition, he made what he considered his best loaf ever: dark and crispy outside, light and soft inside. He placed it carefully in a box and carried it to work like a newborn baby.

The other entries were impressive. The marketing team had made a three-layer chocolate cake. Finance had produced sixty perfect cupcakes in the company colours. Human Resources had made a gingerbread model of the office building, complete with tiny gingerbread employees at tiny gingerbread desks.

Patricia Lang walked slowly along the table, tasting each item and saying nothing. When she reached Nathan's bread, she picked up a knife and cut it in half.

Inside was an enormous hole. It was the size of a tennis ball, right in the middle, as though something had been living in the loaf and had recently moved out.

Somebody laughed. Nathan wanted the floor to swallow him.

Patricia looked at the hole for a long time. Then she broke off a piece of the crust, tasted it and closed her eyes.

"Who made this?" she asked.

Nathan raised his hand. "I'm sorry about the hole. I think the dough rose too fast. It's a fermentation thing."

"Don't apologise," she said. "My grandfather was a baker in Lyon. I haven't tasted bread like this since I was ten." She turned to the room. "The gingerbread is very clever. The cupcakes are beautiful. But this is the only thing on the table I would cross the city for."

Nathan's team won. The prize was a small gold trophy and an afternoon off, which Nathan spent, of course, baking.

The following Monday, there was a new message in his inbox. It was from Patricia Lang. The subject line said Gerald. The message said: I would like some of your starter, please. Also, we should talk about your workload. I hear you've started going home on time. Good.`
  },
  {
    id: "en-l7-the-name-below-the-photograph", level: 7,
    title: "The Name Below the Photograph",
    blurb: "A museum volunteer notices that a familiar face has the wrong name.",
    topics: ["history", "family", "arts"],
    body: `My grandmother found the mistake before she had taken off her coat. We were visiting the town museum, where I had spent six Saturdays helping prepare an exhibition about local factories. Beside a photograph of women assembling radios, a label identified the woman nearest the camera as a supervisor named Margaret Bell. My grandmother leaned forward and said, "That's your Aunt June. Margaret was much taller."

I looked at the photograph. The woman had dark eyebrows and a serious mouth, but so did half the women in our old family albums. I asked how she could be certain. Grandmother pointed to the woman's left hand. There was a pale mark beside her thumb. June had burned herself on a stove as a child. I could see something in the photograph, although it might have been a scratch on the print.

The exhibition opened in four days. We had printed labels, painted walls, and persuaded a retired engineer to lend us a heavy radio from his sitting room. I wanted my work to be finished. When I told the curator what Grandmother had said, I hoped he would smile and explain why the museum was right. Instead, he asked whether she could come back with any photographs of June.

At home we emptied two boxes onto the dining table. Most pictures had nothing written on the back. Relatives stood beside cars no one could identify, or smiled in gardens that had since become shops. Grandmother named people confidently until she came to a wedding group. Then she called the groom by two different names and became cross when I asked which was correct.

I began to feel uncomfortable about the museum photograph. Remembering one detail clearly did not make every memory reliable. When I said this, Grandmother pushed back her chair. She had worked with June. She had watched her leave for the factory each morning. Why, she asked, was a label written last week more trustworthy than a person who had actually been there?

I had no good answer. I did have a photograph from June's retirement party. On the back, in June's own handwriting, was a date and a list of names. Near the center stood the same narrow-faced woman as in the museum picture. Beside her was someone taller, identified as Margaret Bell. Grandmother tapped the table once, satisfied, and went to put the kettle on.

The curator welcomed the evidence but did not immediately order a new label. He showed us the file for the exhibition photograph. Its identification had come from a newspaper cutting, written decades after the picture was taken. It might be wrong. He wanted to compare staff records and contact the family that had donated the print before deciding how to describe it.

Grandmother thought this was unnecessary. I was beginning to enjoy it. We were looking at the same photograph but asking different questions: who was there, who had named them, and when the naming had happened. A clear picture could still carry uncertain information. I had spent weeks straightening labels without thinking much about the words on them.

By opening day, the museum had located a staff newsletter containing another copy of the photograph. It named June in the front row. The replacement label included the corrected identification and the newsletter's date. The curator also placed a small notice near the exit inviting visitors to share information about other photographs. He warned me that not every suggested correction would be right.

Grandmother came wearing the same coat. She read the new label in silence, then walked through the rest of the exhibition. At the radio display she stopped and described a test the factory workers used to check each finished set. None of us had known about it. This time I fetched a notebook. Before writing down her account, I asked if I could record her name and the years she had worked there. She gave me the dates slowly and made me read them back.`
  },
  {
    id: "en-l7-the-box-that-changed-the-port", level: 7,
    title: "The Wrong Box",
    blurb: "Jess gets her neighbour's parcel by mistake. It's a wedding dress, for a wedding tomorrow.",
    topics: ["shopping", "news", "adventure"],
    body: `The parcel was waiting outside Jess's door when she got home from work on Friday evening. It was large, white and surprisingly light. She carried it inside, assuming it was the winter coat she had ordered, and opened it with a kitchen knife.

It was not a coat. Under several layers of tissue paper lay a long ivory dress covered in tiny pearls. Pinned to the top was a card that said: Congratulations, Chloe! Final alterations complete. Wishing you a perfect day.

Jess checked the label on the box. It said Flat 4B. She lived in Flat 4D.

She knew Chloe slightly. They had talked in the lift a few times, mostly about the weather and the broken heating. She knew that Chloe was getting married, because Chloe had mentioned it with the bright, slightly desperate energy of someone who had been planning a wedding for eighteen months. She did not know when.

Jess carried the box down the corridor and knocked on 4B. Nobody answered. She knocked again. A neighbour's door opened instead, and an elderly man in slippers looked out.

"She's gone," he said. "Left this morning with a suitcase. Wedding's tomorrow, up in the Lake District. Very excited, she was."

Jess looked at the dress. Then she looked at the man. "Did she take a dress with her?"

The man thought about it. "She said something about the dress being delivered to the hotel. Some problem with the shop."

Jess went back into her flat and sat on the sofa with the dress beside her, as if it might start crying. She searched online for the dress shop. It had closed at six. She found Chloe's surname on the delivery label and searched for her on social media. Chloe's profile was private, but her most recent public post, from two hours earlier, showed a lake, a pretty hotel and the words Twenty hours to go! Dress arriving tomorrow morning, fingers crossed!!

Jess realised what had happened. The shop had sent the dress to Chloe's home address instead of the hotel. Tomorrow morning, Chloe would wait for a delivery that was never going to arrive.

She tried calling the hotel. The receptionist was polite but firm: she could not give out a guest's room number or phone number, and she could not wake a guest at night for "a stranger with a dress." She agreed to pass on a message. Jess was not confident that this would work.

It was half past eight. The Lake District was four hours' drive away. Jess had a small car, a full tank of petrol and, she discovered, a stronger sense of responsibility than she had realised.

"This is ridiculous," she said out loud. Then she put the dress carefully on the back seat, fastened the seatbelt around the box and set off.

The drive was long and dark. It rained for most of the journey. Somewhere near Lancaster, she stopped for coffee and a sandwich, and the woman at the till asked where she was going so late. When Jess explained, the woman insisted on giving her a free chocolate bar. "For the wedding," she said. Two lorry drivers at the next table wished her luck.

She arrived at the hotel just after one in the morning. The night porter, a young man called Callum, listened to the whole story in silence. Then he looked at the dress, looked at Jess's tired face and made a decision.

"I can't give you her room number," he said. "But I can take it up myself."

Jess waited in the lobby. Five minutes later, she heard a scream from somewhere upstairs. For a moment she was worried. Then she heard running footsteps, and Chloe appeared at the top of the stairs in pyjamas and a face mask, holding the box against her chest.

"You drove here?" Chloe said. "From Manchester? At night?"

"It seemed like the right thing to do," said Jess, who was beginning to wonder whether it had been.

Chloe hugged her so hard that the face mask left a green mark on Jess's shoulder. Then she insisted that Jess stay, and the hotel found her a small room under the roof.

The next afternoon, Jess watched the wedding from the back row in a borrowed dress. The bride looked beautiful. During the speeches, Chloe's new husband raised his glass and said, "And to Jess, from 4D, who drove a hundred and fifty miles in the rain for a woman she'd only ever talked to about the heating."

Everybody cheered. Jess has never had a problem with her neighbours since. The heating, however, is still broken.`
  },
  {
    id: "en-l7-the-midnight-gardener", level: 7,
    title: "The Midnight Gardener",
    blurb: "Missing water turns a peaceful vegetable garden into a small investigation.",
    topics: ["nature", "humor", "adventure"],
    body: `By the end of June, everyone in the community garden had accused someone else of stealing water. The rain barrel beside the shed was full on Monday evening and nearly empty by Tuesday morning. There had been no rain for a week. Under the new watering agreement, each plot could receive two cans a day. Someone, Priya announced, was taking considerably more.

She called a meeting beside her beans. Twelve gardeners stood in the heat while she explained the evidence. Mr. Cole, whose tomatoes were unusually large, looked offended before anyone mentioned his name. Elena pointed out that she grew flowers, which several members seemed to consider less deserving of water than vegetables. Ben, who had joined in April, asked whether someone had checked the barrel for a leak.

Priya said she had. Beneath the tap was a dry paving stone. The barrel stood upright on bricks, and no water was running down its sides. Besides, she had heard someone in the garden late the previous night. She lived in a flat overlooking the gate. There had been a scraping noise and then a bang. Nobody admitted to a midnight visit.

Ben disliked suspicion more than he disliked losing sleep. He volunteered to watch the garden that evening. Priya offered to join him, partly because she owned a flask and partly because she did not entirely trust a new member with the investigation. They settled behind the shed at ten. By eleven, the tea was gone and Priya had explained every disagreement the garden had experienced in fifteen years.

At half past eleven, a light appeared by the gate. Ben sat up so sharply that his folding chair collapsed. The light vanished. They heard hurried steps outside the fence, followed by a quiet voice asking whether someone needed help. It was Mr. Cole. He had come to put fleece over his young plants because the night was cooler than expected. He shone his torch on the broken chair and tried not to smile.

They let him finish his work and leave. Priya whispered that visiting one's tomatoes in darkness was not proof of innocence. Ben suggested that nobody could remove a barrel of water in a pocket. They waited another hour. A fox passed along the far fence. Somewhere beyond the railway line, a machine hummed. Then came a hollow knock from the shed.

The barrel was still beside it. Ben checked the level with his torch: lower than before. Priya examined the dry stone beneath the tap and folded her arms. He walked around the back instead. In the narrow space between barrel and wall, his shoe sank into wet soil. A thin stream was coming from a split near the bottom, almost hidden behind a supporting brick.

He put his hand against the plastic. The crack widened slightly when he pressed. They had filled the barrel in the evening, and the weight of the water had pushed against the damaged section. From the front, neither the crack nor the damp ground was visible. Water had been soaking into the earth behind the shed, where nobody usually walked.

At the next meeting, Priya brought a photograph of the split. She apologized without naming anyone, which Elena said was not quite sufficient. Eventually Priya apologized to Mr. Cole in particular. He accepted, then admitted that he had sometimes taken a third can before the restrictions began. This confession produced another argument, shorter but louder than the first.

Replacing the barrel cost more than expected. Ben suggested moving it away from the wall so everyone could inspect it. The others agreed. They also put a measuring stick beside it and wrote down the level each evening. For several weeks the garden was almost painfully polite.

Then somebody began leaving the shared tools in the wrong cupboard. Priya proposed a sign-out book. Ben said he would help paint labels but would not, under any circumstances, spend another night behind the shed. His repaired chair was now reserved for sitting beside his own small, slightly disappointing potatoes.`
  },
  {
    id: "en-l7-what-a-menu-translates", level: 7,
    title: "What the Menu Didn't Say",
    blurb: "Lucas wants to impress his date at a Sichuan restaurant. He can't read the menu.",
    topics: ["food", "feelings", "humor"],
    body: `Lucas had chosen the restaurant because the reviews said it was "authentic," "unforgettable" and "not for beginners." He wanted his second date with Mei to be unforgettable. He did not consider himself a beginner. He ate hot sauce on his eggs.

The restaurant was small and crowded, with red lanterns hanging from the ceiling and a fish tank by the door. A waiter showed them to a table near the kitchen and handed them two menus. Lucas opened his and felt his confidence disappear.

The menu was mostly in Chinese. Under each dish was an English translation, but the translations did not help very much. There was "Husband and Wife Lung Slice." There was "Ants Climbing a Tree." There was a dish simply called "Fire Explosion," with three small red chilli symbols beside it.

Mei was reading her menu with a small smile. Lucas had met her through a dating app, and her profile had said she was a pharmacist who loved hiking, old films and "people who don't take themselves too seriously." He had read that last part several times.

"Do you want me to order?" she asked.

"No, no," said Lucas. "I've got this."

When the waiter came, Lucas pointed confidently at three dishes. The waiter raised his eyebrows. He said something to Mei in Mandarin. Mei answered, and the waiter laughed and walked away.

"What did he say?" asked Lucas.

"He asked if you were sure," said Mei. "I told him you were very brave."

The first dish was "Ants Climbing a Tree," which turned out to be glass noodles with minced pork. There were no ants. Lucas was relieved. It was delicious, slightly spicy and covered in green onions.

The second dish was "Husband and Wife Lung Slice." Mei explained that it was thin slices of beef in chilli oil, and that the name came from a married couple who had sold it from a cart in Chengdu many years ago. "There's no lung in it," she said. "Usually."

Lucas took a large bite. For about three seconds, it was fine. Then his lips began to tingle. Then his tongue went numb. It was a strange, buzzing feeling, as though his mouth had become a mobile phone on silent mode.

"That's the Sichuan pepper," Mei said, watching him with interest. "It's not really hot. It's more like electricity. Are you okay?"

"Great," said Lucas, whose voice had gone slightly higher. "Really great."

Then the third dish arrived. It was "Fire Explosion." It was a large plate of fried chicken pieces buried under a small mountain of dried red chillies. The smell alone made his eyes water.

"You don't have to eat this," said Mei gently.

"I want to," said Lucas, which was not true.

He ate one piece of chicken. Then he drank his entire glass of water, then Mei's glass of water, then a glass of water that the waiter brought without being asked. Tears were running down his face. A family at the next table had stopped eating to watch.

Mei was laughing so hard that she had to put her chopsticks down. "I'm sorry," she said. "I'm not laughing at you. Well, I am. But in a nice way."

Lucas wiped his eyes with a napkin and started laughing too. "I can't read Chinese," he admitted. "I just pointed at the ones with the most chillies. I wanted you to think I was cool."

"I grew up in Chengdu," Mei said. "My grandmother puts chilli in her tea. You could never have won this one." She waved to the waiter and ordered something in Mandarin. A few minutes later, a bowl of cold sweet soup with rice balls arrived, and a plate of cucumber with garlic. "For emergencies," she explained.

They stayed until the restaurant closed. Mei told him about her grandmother, who had once beaten a chef in a chilli-eating competition at the age of seventy. Lucas told her about the time he had tried to impress a girl at school by skateboarding and had ended up in hospital. "I see a pattern," said Mei.

On their next date, Mei chose the restaurant. It was a quiet Italian place with a short menu and no chilli symbols at all. When Lucas opened the menu, he found a small note inside, in Mei's handwriting. It said: Everything here is safe. You're already cool enough.`
  },
  {
    id: "en-l7-the-silent-request", level: 7,
    title: "The Silent Request",
    blurb: "A late-night radio host receives a request for something she cannot play.",
    topics: ["arts", "work", "feelings"],
    body: `Mara's radio program began at midnight, when the advertising office was dark and the building's automatic lights kept switching off around her. She played music for taxi drivers, people finishing late shifts, and anyone who could not sleep. Between songs she read messages. Most requested familiar recordings. Some described a rainy motorway or a kitchen table covered in unpaid bills. She read those more slowly.

The unusual message arrived on a Thursday. A listener named Daniel asked her to play a recording of the sea. He did not mean a song about it. He wanted the sound of waves on a beach, preferably without music, birds, or someone explaining how peaceful it was. Mara checked the station's sound library. There was a storm, a ship's horn, and a short splash labeled "water, general."

She apologized on air and played the next scheduled track. Ten minutes later Daniel wrote again. His mother had moved into a care home inland. She had lived by the coast for most of her life and missed the sea at night. He had tried recordings on his phone, but she disliked the little speaker. The radio beside her bed sounded familiar. She trusted it in a way she did not trust his phone.

Mara knew she should continue with the program. The producer had already complained that she read too many long messages. Still, she asked whether anyone listening had a clear recording of waves. She said they needed permission to broadcast it, not a clip taken from a film or another person's channel. Then she waited, feeling slightly foolish.

The first offering included a dog barking directly into a microphone. The second had a family arguing about sandwiches. A fisherman sent a recording made from his boat, but its engine covered almost everything else. Mara listened through headphones while a song played. She could see why Daniel had been so specific. The sea apparently came with many unwanted companions.

Near one o'clock, a message arrived from Ruth, a night receptionist at a small coastal hotel. She had recorded waves earlier that week using a portable recorder. She used the recording when editing her own holiday videos. The beach had been empty, and the hotel had no music playing outside. She attached the file and confirmed that she had made it herself and was happy for the station to use it.

Mara downloaded it, checked the sound, and called the duty editor. Broadcasting several minutes without speech or music was not part of the schedule. The editor listened, asked about permission, and approved a short section. He warned her that listeners might think the station had broken. She promised to explain before it began.

At one fifteen, Mara announced the recording. She resisted the urge to describe an imaginary moonlit beach. Ruth's waves were enough. A low rush approached, broke softly, and withdrew over stones. Mara watched the seconds pass on the screen. For once she had nothing to prepare, nothing to say, and no reason to fill the room with her voice.

Messages appeared almost immediately. One driver said he had checked his radio twice. A nurse on her break asked where the beach was. Someone complained that the sound made an unpleasant night feel longer. Mara read none of these aloud. When the recording ended, she identified Ruth, thanked her, and returned to the music.

Daniel's final message came just before the program finished. His mother had been asleep when the waves played. He had listened alone in the chair beside her bed. He thanked Mara anyway and asked whether Ruth might allow them a copy for another evening.

Mara forwarded the request with Daniel's permission. She was disappointed at first, though she could not have said exactly what result she had expected. On her way home, the city buses were starting their routes. She left her headphones in her bag and listened to the uneven noise of the waking street.`
  },
  {
    id: "en-l7-the-plant-by-the-window", level: 7,
    title: "The Plant by the Window",
    blurb: "For a year, three colleagues have secretly cared for the office plant. There's a problem.",
    topics: ["work", "humor", "nature"],
    body: `There was a large green plant in the corner of the third floor at Harmon & Webb Accounting, beside the window that looked out onto the car park. It had been there longer than anybody could remember. Nobody knew who had bought it or what kind of plant it was. But it was the only living thing on the third floor that did not complain about the coffee machine, and people were fond of it.

Sandra from payroll watered it every Monday. She had started doing this in January, after noticing that the soil looked dry. She used the water left in her bottle at the end of the day and felt quietly proud of herself.

Gary from accounts watered it every Wednesday. He had started in March, because he had read that office plants reduced stress, and he was very stressed. He gave it half a glass of water and occasionally talked to it when he thought nobody was listening.

Priya, the newest member of the team, watered it every Friday. She had started in June, on her second day, because she wanted to make a good impression and the plant looked like it needed help. Sometimes she added a little plant food that she brought from home.

None of them knew about the others.

The plant, to everybody's satisfaction, looked wonderful. Its leaves were shiny and dark green. It never dropped a single one. Visitors often commented on it. "You must have green fingers," a client said to Gary once. Gary blushed and said it was all about consistency.

The trouble began in November, when the cleaner, Mrs Okonjo, noticed a smell. It was a damp, unpleasant smell, like an old towel, and it seemed to be coming from the corner by the window. She investigated and found that the plant's pot was full of water. Not damp. Full. There was a small lake on top of the soil, and something green and slimy was growing in it.

She reported this to the office manager, Doug, who called a short meeting.

"Somebody," said Doug, "has been drowning the plant."

There was an awkward silence. Then Sandra said, "I water it on Mondays. Only a little."

Gary looked surprised. "I water it on Wednesdays."

Priya's face turned red. "I do Fridays. With plant food."

Doug looked at the three of them. "So the plant has been watered three times a week for most of the year?"

"It looks very healthy," said Gary defensively.

Mrs Okonjo, who had been standing at the back of the room, cleared her throat. "Excuse me," she said. "I think you should come and look at this."

They followed her to the corner. She had emptied the water from the pot and pulled the plant gently upwards. It came out of the soil far too easily. At the bottom of the stem, instead of roots, there was a block of grey plastic.

"It's not real," said Mrs Okonjo. "It never was. I've dusted it every week for six years."

For a long moment, nobody spoke. Then Priya started laughing, then Sandra, and finally Gary, who laughed so much that he had to sit down. Doug tried to stay serious and failed.

"You talked to it," Sandra said to Gary, wiping her eyes. "I heard you."

"It was a good listener," said Gary.

The story spread around the building within an hour. By the afternoon, someone from the fifth floor had put a small sign on the pot: Please do not water. I am fine. By Friday, the company newsletter had published a photograph of the plant with the headline Office Plant Survives a Year of Kindness.

The following week, Mrs Okonjo arrived with a real plant, a small spider plant in a red pot, which she placed on the windowsill. Underneath it, she taped a schedule. Water on Monday only. Sandra. Talk to it any day. Gary. Plant food once a month. Priya.

The spider plant is still alive. The plastic one remains in its corner, where it is dusted weekly and, on Wednesdays, occasionally addressed.`
  },
  {
    id: "en-l8-the-missing-signature", level: 8,
    title: "The Missing Signature",
    blurb: "Leila's landlord won't return her deposit. The answer is hidden in her old photos.",
    topics: ["shopping", "work", "feelings"],
    body: `When Leila moved out of the flat on Carlton Road, she left it cleaner than she had found it. She washed the windows, scrubbed the oven and repainted a small mark on the bedroom wall where her bookcase had been. She took photographs of every room. Then she handed back the keys and waited for her deposit of twelve hundred pounds.

It did not arrive.

After three weeks, she emailed her landlord, Mr Rourke. He replied two days later with a list of complaints. The carpet in the living room was "damaged beyond repair." There was "evidence of a pet." The kitchen cupboard doors were scratched. He would be keeping the entire deposit to cover the cost of new carpets and a new kitchen.

Leila read the email three times. She had never owned a pet. The carpet had been old and worn when she moved in, with a large brown stain near the window that she had covered with a rug for two years. The cupboard doors had been scratched since the beginning. She had pointed this out on her first day.

The question was whether she could prove it.

In her country, landlords were supposed to protect a tenant's deposit in an official scheme, and both sides were supposed to sign an inventory at the start of the tenancy, a detailed list describing the condition of every room. If there was a disagreement at the end, the inventory was the most important piece of evidence.

Leila remembered the inventory clearly. Mr Rourke's assistant had walked around the flat with her on the first day, writing notes on a clipboard. She remembered pointing at the stain on the carpet. She remembered the assistant writing it down. She remembered signing at the bottom of the last page.

What she did not remember was where she had put her copy.

She searched her new flat. She emptied boxes she had not opened since the move. She found her old school certificates, a broken watch, eleven phone chargers and a birthday card from her grandmother that made her cry for ten minutes. She did not find the inventory.

She called the deposit scheme. A tired woman explained the dispute process. "You'll need evidence of the property's condition at the start," she said. "Do you have the signed inventory?"

"The landlord should have a copy," said Leila.

"He says he can't find it," said the woman. "That's quite common, unfortunately."

Leila sat at her kitchen table that night with a cup of tea and a growing sense of injustice. Twelve hundred pounds was not a small amount of money to her. It was two months of savings. It was the trip to visit her sister in Glasgow that she had been planning for a year.

It was her flatmate, Ruth, who asked the obvious question. "Did you take any photos when you moved in? Not when you moved out. When you moved in."

Leila stared at her. Then she picked up her phone and began scrolling back. Two years of photographs went past: meals, sunsets, friends, a surprising number of pictures of a neighbour's cat. She scrolled to the month she had moved in and stopped.

There it was. A photograph of the living room on her first day, taken to send to her mother. The brown stain was clearly visible beside the window. In the next photo, the kitchen, the scratched cupboard doors were in the background. And in the third photograph, taken on the kitchen counter, was a document on a clipboard. The image was a little blurry, but when she zoomed in, she could read the words Inventory and Schedule of Condition at the top, and near the bottom, on the second page, a line that said: Living room carpet: worn, large stain by window.

She had photographed the inventory without thinking about it, because she had wanted to show her mother how professional her new landlord seemed.

Leila sent the photographs to the deposit scheme that night. She also sent them to Mr Rourke, with a short polite message saying that she looked forward to receiving her deposit in full.

He did not reply. But eight days later, twelve hundred pounds appeared in her bank account. There was no explanation and no apology. The payment reference said only: Deposit.

Leila booked her train to Glasgow the same evening. She also bought a cheap folder, labelled it Important Papers, and put it in the drawer beside her bed. Inside, she placed a printed copy of the photograph of the inventory. Ruth asked why she needed a paper copy of a photograph that was already on her phone.

"Because," said Leila, "I am never going through that again."`
  },
  {
    id: "en-l8-when-noon-became-an-agreement", level: 8,
    title: "Twelve O'Clock Sharp",
    blurb: "Ana's new job has colleagues in three time zones. Her calendar app has its own ideas.",
    topics: ["work", "science", "humor"],
    body: `Ana's new job came with a laptop, a headset and colleagues in three different time zones. She worked from her apartment in Toronto. Her manager, Felix, was in Berlin. The two developers she worked with most closely were in Manila. Their main client was in Sydney, which, as far as Ana could tell, existed permanently in tomorrow.

For the first week, she was excited. It felt modern and international to say good morning to people who were finishing their dinner. By the second week, she had missed two meetings, joined one an hour early and once said "good night" to the entire Sydney team at what was, for them, half past nine in the morning.

The problem was partly her calendar app. It was supposed to convert every meeting into local time automatically. Most of the time it did. But whenever anyone sent an invitation from a different app, or when someone typed the time into the description instead of the official field, things went wrong. A meeting listed as "Thursday at noon" might mean noon in Berlin, noon in Manila or noon in a city Ana had never visited.

The other part of the problem was daylight saving time. Ana had grown up with the idea that the clocks went forward in spring and back in autumn. She had never considered that other countries changed their clocks on different dates, or that some countries did not change them at all. For three weeks every year, it turned out, the gap between Toronto and Berlin was five hours instead of six. Nobody had told her this. Nobody had told her calendar either.

The real disaster came in her fifth week. The company was presenting a new design to the Sydney client, a large sports company, and Ana had prepared most of the slides. It was the most important meeting of her career so far. Felix sent the invitation on Monday: Wednesday, 12:00 sharp. Don't be late!

Ana set three alarms for twelve o'clock on Wednesday. On Tuesday evening, at a quarter to nine, she was sitting in the dentist's chair with her mouth wide open when her phone began to buzz in her pocket. It buzzed again, and again. The dentist, a patient man named Dr Ferreira, paused. "Do you need to get that?"

Ana looked at the screen. There were four missed calls from Felix and one message: Where are you??? Client is here. We're starting.

Sydney's Wednesday at noon was Toronto's Tuesday at nine in the evening.

"I'm so sorry," Ana said, or tried to say, because her mouth was numb. "I have to take a meeting."

Dr Ferreira looked at her, then at the tray of instruments, then at his assistant. "We were nearly finished," he said. "Give us four minutes."

Four minutes later, Ana was sitting in the dentist's waiting room with her laptop on her knees, her headset on and half of her face completely frozen. She joined the video call just as Felix was apologising to the client for "a small technical problem."

"Ana!" he said, with obvious relief. "Wonderful. Ana designed most of what you're about to see."

The client's marketing director, a woman with a sharp Australian accent, peered at the screen. "Are you all right? You look like you've been in a fight."

"Dentist," said Ana, as clearly as she could. It came out as "Dendith."

There was a pause. Then the marketing director laughed. "Mate, that's commitment," she said. "Go on, then. Show us."

Ana presented the slides with half a mouth. She could not pronounce the letter s, which was unfortunate in a presentation about "sustainable sports shoes." But the designs were good, and the client asked intelligent questions, and by the end of the call they had agreed to the project. Afterwards, Felix sent her a message with six exclamation marks and a picture of a tooth.

The next day, Ana made two changes. First, she added a second clock to her laptop screen, set permanently to Sydney time. Second, she asked her team to write every meeting time in a single standard time, with the city included. Within a month, the whole company had adopted the system. Felix called it "the Ana Rule."

Dr Ferreira, meanwhile, now asks every patient a new question before he starts work: "Do you have any meetings in Australia this evening?"`
  },
  {
    id: "en-l8-the-sentence-between-them", level: 8,
    title: "The Sentence Between Them",
    blurb: "At a factory negotiation, an interpreter is asked to make disagreement sound polite.",
    topics: ["work", "culture", "literature"],
    body: `By the second hour of the negotiation, Nina could predict which sentences would cause trouble before their speakers had finished them. The factory director softened every refusal with a long account of his company's difficulties. The visiting buyer responded with cheerful statements that sounded like compliments until Nina reached the condition attached at the end. Between them sat a sample jacket, folded so precisely that nobody dared touch it.

She had been hired by the buyer for two days, with the possibility of regular work if the visit succeeded. Her fee was modest; the possibility was not. Since leaving her agency, she had learned to treat expressions of future interest as both encouragement and a danger. People could ask a great deal of someone they had not quite promised to employ.

The dispute concerned a delivery date. The buyer wanted the first shipment before a holiday sales period. The director said his production line was already committed. Nina interpreted both positions in the first person, as she had been trained to do, watching each speaker rather than the disappointed assistant who kept refreshing a spreadsheet on her laptop.

During a break, the buyer drew Nina aside. "You understand what I'm trying to achieve," he said. "Make it sound a little less final when he says no. These things are always negotiable."

Nina said she could preserve the director's tone but could not change his answer. The buyer smiled as if she had made an unnecessary distinction. He was not asking her to change anything, he explained, only to help the conversation move forward. Across the room, the director was pouring tea into paper cups, giving each one the same amount.

When the meeting resumed, he offered a smaller shipment by the requested date and the remainder three weeks later. The buyer asked whether the factory could increase overtime. The director's reply was brief: his workers had already been promised days off. Nina interpreted it without adding an apology. She felt the buyer's attention shift toward her, although he continued looking at the director.

Then the assistant spoke. Until that moment, she had contributed only figures. She explained that the buyer's warehouse would actually close for part of the holiday period. A full shipment arriving on the original date would have to sit outside the normal receiving schedule. A partial shipment might be easier to handle, provided the product mix matched the stores' needs.

The buyer interrupted her. Nina began interpreting the interruption, then stopped because the director was speaking too. All three waited for her. It was the first silence that afternoon in which nobody seemed to know whose words belonged next. She asked them to speak one at a time, beginning with the assistant, whose explanation had not yet been completed.

The eventual agreement was narrower than either opening proposal. There would be a limited first shipment, with written confirmation of which jacket sizes it would contain. Nina read the terms back in both languages. The director unfolded the sample jacket and pointed out a stitching detail near the pocket. Everyone examined it with relief, grateful for a subject that could be settled by looking.

Afterwards, the buyer told Nina she was very accurate. He made accuracy sound like a personality defect. There was no further mention of regular work. She sent her invoice that evening and spent too long checking whether its wording appeared unfriendly. At home, a friend said she should be proud of having stood her ground. Nina wished pride would pay the rent.

Three weeks later, the assistant emailed to ask if Nina was available for another assignment. She now worked for a different importer. Nina was pleased, then irritated by her own relief, as if the earlier decision required a reward to justify it. She replied with her availability and a higher fee. Before sending, she removed a sentence offering to negotiate the rate. There would be time for that conversation if the client wanted one.`
  },
  {
    id: "en-l8-the-useful-distortions-of-a-map", level: 8,
    title: "The Shortcut",
    blurb: "Dad trusts the paper map. His daughter trusts the app. The wedding starts at two.",
    topics: ["travel", "family", "humor"],
    body: `The wedding was at two o'clock in a small church in the hills of Wales, and the Morgan family left home at eight, which should have been plenty of time.

Gareth Morgan was driving. He had driven to this part of Wales many times as a child and believed he knew it well. He had also brought a paper road map, which was older than both of his children and had been folded so many times that some of the smaller roads had disappeared into the creases.

His daughter Ffion, who was sixteen, sat in the passenger seat with her phone. "The app says we should take the motorway, then the A-road, then turn left at a village called Llan-something."

"They're all called Llan-something," said Gareth. "The app doesn't know these roads. There's a shortcut over the mountain. It saves at least twenty minutes."

In the back seat, his wife Sian closed her eyes. She had heard about the shortcut before. She had experienced the shortcut before, in 2009. They had not spoken about it since.

For the first two hours, everything went well. The motorway was quiet. The sun was shining. Ffion's younger brother, Owen, fell asleep with his mouth open and his tie around his forehead. At a petrol station near the border, they bought coffee and bad sandwiches, and Gareth announced, "Now for the shortcut."

"The app says go straight on," said Ffion.

"The app," said Gareth, turning right, "has never been to Wales."

The road became narrower. Then it became much narrower. Grass began to grow in the middle of it. Stone walls appeared on both sides, close enough to touch. A sheep stood in the road and looked at them with total indifference until Gareth turned off the engine and waited.

"We've lost signal," said Ffion, holding her phone up to the window as though the mountain might change its mind.

"We don't need signal," said Gareth. "We have a map."

He unfolded the map across the steering wheel. The road they were on was not on it. Or it might have been, inside one of the creases. They continued uphill. The clouds came down. Within ten minutes, they could see nothing but grey fog and occasionally the eyes of another sheep.

At half past twelve, they reached a gate across the road. On the other side of the gate was a farm, a barking dog and a very surprised farmer.

"Where are you going?" he asked through the window.

Gareth explained. The farmer listened, and then laughed for some time.

"You're on my land," he said eventually. "That road on your map closed in 1974. Your phone's right. You need to go back down and take the main road."

"How long will that take?"

"An hour," said the farmer. "Maybe more, if the sheep are feeling difficult."

Sian looked at her watch. "It starts in ninety minutes."

The farmer looked at the family, at the boy with the tie on his head and at the girl holding up her useless phone. Then he sighed. "There's a track across my top field that comes out near the church. It's not a road. It's a track. But my tractor uses it, and I've seen a car do it once."

"What happened to the car?" asked Ffion.

"It survived," said the farmer. "Mostly."

He climbed onto his quad bike and led them across the field. The car bounced and slid through the mud. Owen woke up and asked if they had crashed. Twice, they had to stop while the farmer moved cows out of the way. At one point, Gareth's coffee flew out of its holder and landed in Sian's lap. She said nothing. Her silence was louder than any words.

At five minutes to two, they came out of a gate onto a lane, and there, at the bottom of the hill, was the church, with guests in colourful hats standing outside.

They parked behind the church. The car was brown with mud up to its windows. Sian's dress had a large coffee stain. Owen's tie was still on his forehead. Gareth's shoes had disappeared somewhere in the farmer's top field.

They walked into the church just as the music started. The bride's mother turned around, looked at them and whispered, "Did you take the shortcut, Gareth?"

At the reception, the farmer turned up as well. It turned out he was the bride's uncle. He told the story of the shortcut in his speech, and the whole room laughed. Gareth laughed too, eventually.

On the drive home, Ffion navigated. Gareth did not argue once. The paper map stayed in the glove box, where it remains to this day, as a historical document.`
  },
  {
    id: "en-l8-the-last-climb", level: 8,
    title: "The Last Climb",
    blurb: "A cyclist returns to her old club expecting to recognize her place in the team.",
    topics: ["sports", "feelings", "literature"],
    body: `The first person to drop behind on the hill was the man who had spent breakfast describing his training plan. Helen noticed this with an uncharitable satisfaction that lasted until the gradient increased and she had to concentrate on breathing. Ahead, the younger riders climbed without apparent effort, their bright jackets moving between the hedges. She remembered being one of the people who waited at the top.

She had rejoined the cycling club after four years away. During that absence she had cared for her father, changed jobs, and acquired a bicycle that spent most of its life leaning against a bedroom wall. On the club's website, the Sunday route was described as a social ride. Helen had taken this to mean that her old fitness would be sufficient. Nobody had promised that it would remain hers indefinitely.

At the top, everyone was waiting. A young woman named Tess offered her a piece of flapjack without saying anything encouraging. Helen appreciated the silence. Breathless reassurance would have made the situation unbearable. She drank, looked across the valley, and asked how many climbs remained. Tess held up two fingers, then hesitated and added a third. The website, it seemed, had simplified the geography.

Their leader, Rob, asked whether the pace was comfortable. Helen said yes before she had considered the question. He had led the club when she first joined, and she disliked the idea of becoming someone he needed to manage. As they set off, she moved closer to the front, where she could prove that the opening climb had been an exception rather than a warning.

For twenty minutes she managed it. Then the road turned into the wind. Helen took a turn at the front for too long, determined not to appear protected by the others. By the time she moved aside, her legs felt heavy and oddly distant. The rider behind asked if she was all right. She nodded, saving the breath a spoken answer would cost.

The second climb separated her from the group almost immediately. She could still see their jackets when the man from breakfast drew level. His name was Martin. He said he had misunderstood "social" too. They rode together for a while, exchanging occasional complaints in the gaps between breaths. When he suggested telling Rob they needed a slower pace, she said she preferred not to hold everyone up.

"They're already waiting," Martin said. "They just don't know for how long."

At the junction, Helen finally admitted she was struggling. Rob looked more relieved than concerned. He had been trying to decide whether she wanted space or assistance. There was a shorter road to the cafe, he explained, without the final climb. Two other riders chose it immediately. One had an afternoon shift; the other had been hoping someone would suggest it since breakfast.

Tess joined them. Helen assumed she was being kind until the younger woman said she disliked the descent on the longer route. She was a strong climber but still nervous on steep downhill roads. Helen had been admiring a complete athlete who did not exist. In return, Tess had mistaken Helen's silence for the concentration of someone comfortably managing her effort.

They reached the cafe before the faster group. Martin ordered two cakes and said that next week he intended to train specifically for sitting down. Helen laughed so hard she spilled coffee into the saucer. When Rob arrived, she asked whether the club still ran the shorter Saturday rides. He said they had never stopped, although the website made them surprisingly difficult to find.

At home she entered the ride in her old training notebook. The distance looked disappointingly small beside entries from four years earlier. She considered adding an explanation, as if the notebook might accuse her of laziness. Instead, she wrote the names of the people she had ridden with and the time of next Saturday's meeting. Her legs were already stiffening. She moved the bicycle away from the bedroom wall and left it near the front door.`
  },
  {
    id: "en-l8-the-darkness-between-the-stars", level: 8,
    title: "Lights Out",
    blurb: "On a school camping trip, the phones die, two friends stop speaking, and the sky gets big.",
    topics: ["nature", "feelings", "adventure"],
    body: `The school camping trip was supposed to be the highlight of Year Ten. For three days, forty students would sleep in tents in a national park, cook their own food and, according to the information letter, "reconnect with nature." Most of them were more interested in reconnecting with the campsite's electricity point, which turned out not to exist.

Jaya and Mia had been best friends since they were six. They had planned to share a tent, sit together on the bus and spend the whole trip laughing about their geography teacher, Mr Ellis, who had packed a pair of binoculars, a guide to birds and a large flask of tea, and who seemed genuinely excited about all three.

The problem began on the bus. Mia spent most of the journey talking to a girl called Sophie, who had joined the school in September and who had, Jaya thought, a very annoying laugh. Jaya put her headphones on and pretended to be asleep. When they arrived, Mia asked if Sophie could share their tent, because Sophie's partner had been ill and stayed at home. Jaya said "fine" in a voice that clearly meant it was not.

By the second evening, the two best friends had stopped speaking to each other. Nobody could say exactly why. Mia thought Jaya was being jealous and childish. Jaya thought Mia had replaced her in less than a week. Sophie, who was not stupid, knew she was in the middle of something and spent as much time as possible helping Mr Ellis identify birds.

By the second evening, too, every phone in the group was dead. Without electricity, there was nothing to charge them with. Some students had brought power banks, but those were empty by lunchtime. There was a lot of complaining. Somebody said it was a breach of human rights.

That night, Mr Ellis gathered everyone in a field away from the tents. "Turn off your torches," he said. "All of them. Trust me."

There was grumbling, but one by one the torches went off. For a few seconds, the darkness was total. Then, slowly, as their eyes adjusted, the sky began to appear.

It was not the sky they knew from home, where you could see the moon and maybe a dozen stars over the supermarket car park. This sky was crowded. There were thousands of stars, then tens of thousands, some bright and sharp, others so faint you could only see them if you looked slightly to one side. Across the middle ran a pale, cloudy band.

"That's the Milky Way," said Mr Ellis quietly. "Our own galaxy, seen from the inside. Most people in this country have never seen it."

Nobody complained about their phones after that. They lay on the cold grass and stared upwards. Mr Ellis pointed out a satellite moving slowly across the sky and explained that some of the light they were seeing had left its star before any human being had existed. Someone asked if there were aliens. Mr Ellis said it was very likely, but that they were probably not interested in Year Ten.

Jaya found herself lying a little apart from the others. After a while, someone lay down next to her. It was Mia.

For a long time, neither of them said anything. Then Mia said, "I'm sorry I invited Sophie without asking you."

"I'm sorry I've been horrible," said Jaya. "I just thought..." She stopped. It was easier to say difficult things in the dark. "I thought you'd found someone better."

Mia was quiet. "She doesn't know anyone here," she said. "Her parents got divorced and she moved in the middle of the year. She told me on the bus. I just wanted her to have someone."

Jaya felt her face go hot, though nobody could see it. "I didn't know."

"You didn't ask," said Mia, but gently.

Above them, a shooting star crossed the sky, a short bright line that was gone almost before they could point at it. Several people shouted. Somebody asked if it counted as a wish if you saw it by accident.

When they walked back to the tents, Jaya caught up with Sophie. "Hey," she said. "Do you want to sit with us on the bus tomorrow? You can have the window."

Sophie looked surprised and then pleased. "Really?"

"Really," said Jaya. "But you have to tell us which one was the satellite. I wasn't listening."

On the last morning, the bus arrived at seven. As soon as they reached the motorway service station, forty phones were plugged into every socket available. But for the first hour of the journey, at least, most of the students stared out of the windows. Mr Ellis drank his tea and said nothing, but he looked very satisfied.`
  },
  {
    id: "en-l8-the-auction-lot", level: 8,
    title: "The Auction Lot",
    blurb: "Two siblings bid for their mother's dining table, but neither has measured a doorway.",
    topics: ["family", "humor", "daily-life"],
    body: `Lot forty-two was described as an oak dining table with minor surface damage. My brother objected to the description. The damage, he said, consisted of a burn from my chemistry set and a long scratch made when he attempted to sharpen an ice skate. Neither defect was minor in our mother's opinion. She had mentioned both regularly for thirty years.

The auctioneer turned a page. We were holding up the viewing queue, so I moved aside and let a woman in a green coat inspect the legs. She crouched with an expertise I found threatening. Our table was being examined like a potential employee, and I wanted to tell her it had already worked hard enough.

Our mother was moving to an apartment near the sea. She had chosen the apartment, arranged the sale, and refused our offers to store everything she could no longer use. "I am moving," she said, "not establishing a museum." The auction included furniture from several houses. She intended to skip the auction and have lunch with a friend, leaving us strict instructions not to buy anything on her behalf.

I had no intention of obeying. My brother apparently felt the same, although we did not discover this until the bidding began. I raised my card at the opening price. Across the aisle, he raised his. We looked at each other with the furious surprise of people who have arrived independently at the same foolish plan.

The woman in green joined in. My brother bid again. I put my card on my lap and tried to calculate how much the table would cost after the additional charges. The auctioneer's voice made calculation difficult. Every pause sounded like an accusation of insufficient affection. When the woman shook her head, my brother secured the table for a sum that would have bought him a perfectly adequate new one.

Outside, he looked pleased until I asked how he intended to transport it. He had a small car. I had arrived by train. The auction house could arrange delivery, but the first available day was Thursday, when he would be attending a conference in another city. He asked whether the table could come to my flat temporarily. I reminded him that he had outbid me for it.

We ate sandwiches in his car and called our mother. She listened, asked the price, and laughed for longer than either of us considered necessary. Then she asked whether we had measured my stairs. I knew the stairs were wide enough because I had carried a mattress up them. My brother pointed out that mattresses bend. The table, he added unnecessarily, was oak.

The next hour involved tape measures, photographs, and increasingly technical descriptions of a turn on my second-floor landing. The auction house confirmed that the legs could be removed. This solved the stairs but not the problem that neither of us had room for a large dining table. My brother's kitchen already contained one. Mine contained the washing machine where a dining table might otherwise have gone.

It was my brother who called the woman in green. She had left her number with the auctioneer in case the successful bidder withdrew. She ran a small evening cooking class and wanted a table where students could eat together. We offered it at her final bid, accepting the difference as the price of our morning's entertainment. She arranged collection without asking either of us to attend.

Our mother visited the class a month later, at the woman's invitation. Afterwards she sent us a photograph of six people eating noodles around the familiar scratches. My brother complained that strangers were getting more use from the table than we ever had. Mother replied that this had been her intention in selling it. Then she asked whether we wanted the ice skates. She had discovered them in a cupboard, and neither blade had ever been sharpened properly.`
  },
  {
    id: "en-l8-why-a-river-bends", level: 8,
    title: "The Flood on Mill Lane",
    blurb: "Two neighbours have fought over a parking space for years. Then the river floods the road.",
    topics: ["weather", "news", "feelings"],
    body: `For four years, Keith Barlow and Dorothy Ames had been at war over a parking space.

The space was outside number twelve and number fourteen Mill Lane, exactly between the two houses. It did not belong to either of them. Legally, it belonged to the council, and anybody could use it. In practice, Keith believed it was his, because he had lived on the street longer, and Dorothy believed it was hers, because her late husband had planted the flowers beside it.

The war was fought with small weapons. Keith left his car there for days without moving it. Dorothy put plant pots in the space whenever he drove away. Keith complained to the council about the plant pots. Dorothy complained to the council about Keith's complaints. Once, after Keith parked a few centimetres across her driveway, she left a note on his windscreen that said simply, Shame. He kept it. He told people it was evidence.

Mill Lane ran down a gentle hill towards the river. In summer the river was shallow and slow, full of ducks and children with fishing nets. Nobody on the street thought much about it.

Then, in November, it rained for nine days.

On the ninth evening, the radio warned that the river might flood. Keith went to bed anyway. He had lived on Mill Lane for twenty-two years and the river had never come further than the bottom of the park. At two in the morning he was woken by a strange sound, a soft rushing, like a bath being filled in another room. He looked out of the window. The street had disappeared. Brown water was flowing past his front gate, carrying leaves, a plastic chair and, to his horror, one of Dorothy's plant pots.

He put on his boots and went downstairs. Water was already coming under the front door. He had perhaps an hour before it reached the living room.

Then he thought of Dorothy. She was eighty-one. She lived alone. Her bedroom, he remembered, was on the ground floor, because of her knees.

Keith did not stop to think about the parking space. He waded through the water, which came above his knees and was shockingly cold, and banged on her door. For a long moment there was no answer. Then a light came on, and Dorothy's face appeared at the window, pale and confused.

"The river's in the street," he shouted. "You need to get upstairs. Or come to mine."

She opened the door. Water rushed into her hall. She stared at it as if it were a burglar.

"My photographs," she said. "They're all in the cabinet. Down here."

So, at half past two in the morning, the two enemies carried Dorothy's life upstairs. They carried the photograph albums, her husband's medals, a box of letters, a clock that had belonged to her grandmother and a very angry cat. Keith carried the heavy things. Dorothy told him where everything went, in the same tone she had used for four years to tell him where not to park.

When the water was too high to continue, they sat on the landing at the top of her stairs, wet and exhausted, and watched it fill the hall below. Dorothy made tea on a small camping stove that her husband had kept for emergencies.

"Your house," she said suddenly. "What about your things?"

Keith shrugged. "Mostly furniture. I'll get the insurance."

She looked at him for a long time. "That was a kind thing you did."

"It was nothing."

"It was not nothing." She handed him a cup. "I'm sorry about the note. The one that said Shame."

Keith laughed. "I've still got it."

"I know," she said. "Mrs Patel told me. She said you showed it to everyone at the post office."

The water went down two days later. Both houses were badly damaged, and both of them had to stay with relatives for several months while the floors dried and the walls were repaired. The council sent a team to clean the street. The parking space was covered in mud.

When they finally moved back in, in spring, Keith found a new plant pot in the space. It had yellow flowers in it and a small card. The card said: For both of us. You can park here on weekdays. D.

He parked there on weekdays. At weekends, Dorothy's daughter used it when she came to visit. Keith carried the plant pot to the side when he needed to and put it back afterwards. Neither of them ever complained to the council again.`
  },
  {
    id: "en-l8-the-storm-in-scene-three", level: 8,
    title: "The Storm in Scene Three",
    blurb: "A theater's missing thunder threatens to expose a very unconvincing murder.",
    topics: ["arts", "humor", "work"],
    body: `The murder was supposed to happen during a thunderstorm. Without thunder, the audience would hear the study door open and realize that the apparently innocent doctor had returned. This was the only part of our production that depended on perfect timing. Unfortunately, it depended on me, a borrowed laptop, and a cable that had been repaired with tape.

At the afternoon rehearsal, everything worked. The doctor slipped through the door, thunder rolled around the little theater, and the victim fell onto the carpet with the graceful economy of a man who had injured his shoulder doing it badly the previous week. Our director, Sandra, asked us to repeat the sequence. The second time, the thunder sounded like a distant saucepan. The third time, nothing happened.

By six, the technician had identified a fault in the sound unit rather than the laptop. He could obtain a replacement the following morning. Our first audience, however, was due at seven thirty. Sandra stared at the silent equipment as though disappointment might repair it. Then she asked whether anyone could make thunder without electricity.

Several people demonstrated noises that were more appropriate to a sick animal. Our stage manager found a large sheet of thin metal behind the scenery. It belonged to a previous production, in which someone had used it to suggest a collapsing bridge. When shaken, it produced a promising rumble. Sandra assigned me to operate it behind the study wall. We rehearsed once before the doors opened.

The first two scenes passed without incident, apart from a detective losing his glasses while still wearing them. I stood in the narrow space behind the wall with the metal sheet against my knees. Through a gap, I could see the doctor's shoes waiting beside the door. His entrance depended on the victim finishing a sentence about changing his will.

The victim reached the sentence. I raised the sheet. At that moment, a loose edge caught the curtain cord, which pulled a small curtain halfway across the study window. I freed the metal with a jerk. The thunder arrived too early and far too loudly. The victim stopped speaking. The doctor, obeying the sound rather than the words, opened the door before the victim had turned away.

For a dreadful second, the two men stared at each other. The doctor was holding the theatrical dagger in plain view. Then the victim said, "You might at least knock before examining me." Someone in the audience laughed. The doctor looked down at the dagger and replied that he had come to open a letter. There was no letter on the stage.

The victim searched his desk with impressive irritation. He found the envelope containing the will, which was supposed to appear in the final scene, and handed it over. The doctor cut it open. Both men were now reading information their characters should not yet possess. Behind the wall, I lowered the metal sheet and waited for Sandra to end my theatrical career.

Instead, she gestured for more thunder. I shook the sheet gently. The victim went to close the window, turning his back at last. The doctor folded the will into his pocket, followed him, and completed the murder. This time the thunder covered the door, the falling body, and a small involuntary cry from me. The lights faded on schedule.

During the interval, Sandra rewrote three lines so the detective could discover the missing will in the doctor's coat rather than in the desk. The actor playing the doctor asked whether his invention about the letter had been clever. Sandra said they would discuss cleverness after he had learned where to put the envelope. I used a strip of cloth to secure the curtain cord well away from my equipment.

The next morning, the repaired sound system arrived. Sandra tested the recorded storm twice, then asked me to keep the metal sheet ready as a backup. The local review praised the production's comic timing, particularly the unexpected exchange before the murder. We kept those lines for the remaining performances. The victim insisted on receiving credit for them, although the doctor argued that a man carrying a dagger had done most of the difficult work.`
  },
  {
    id: "en-l8-the-price-of-a-free-ticket", level: 8,
    title: "The Price of a Free Ticket",
    blurb: "Maya wins two free tickets to see her favourite band. By midnight, they've cost a fortune.",
    topics: ["shopping", "arts", "humor"],
    body: `Maya had entered competitions all her life and had never won anything except a box of cereal and, once, a voucher for a car wash, although she did not own a car. So when her phone rang on a Tuesday afternoon and a cheerful voice said, "Congratulations! You've won two free tickets to see Static Hearts at the Arena this Saturday!", she assumed it was a scam and hung up.

The radio station called back. They were very patient. Maya had entered by text the previous week, they explained, while listening in the car on the way to work. The tickets were real. They were even in the third row.

Static Hearts were Maya's favourite band. She had loved them since she was fifteen. She had never seen them live because the tickets always sold out in minutes and cost more than her weekly shopping. She screamed so loudly that her manager came out of his office to check that nobody had been hurt.

Her first problem was deciding who to take. Her best friend, Leanne, was the obvious choice. But Leanne had recently started dating a man called Dominic, and the two of them were never apart. Maya imagined Dominic sitting at home, looking sad, and Leanne looking at her phone all evening. Instead, she asked her younger brother, Josh, who liked Static Hearts almost as much as she did and who was, at nineteen, permanently available and permanently broke.

The free tickets began to cost money almost immediately.

The concert was in the city, an hour and a half away by train. The return tickets for two cost sixty-eight pounds, because Saturday evening was a busy time and Maya had booked late. She considered driving, which would have meant borrowing her mother's car, but the parking near the Arena cost thirty pounds and her mother said she would want a full tank of petrol back.

Then there was the question of what to wear. Maya could not possibly be seen in the third row in her old jeans. She bought a new top for thirty-five pounds and a pair of boots that were on sale for fifty. Josh borrowed one of her old band T-shirts, which was free, though he spilled coffee on it before they left the house.

They arrived in the city early and were hungry, so they had dinner at a restaurant near the Arena. The restaurant knew exactly what night it was. Every dish had been renamed after a Static Hearts song, and the prices had been raised to match. Two burgers and two drinks came to fifty-two pounds.

Inside the Arena, the merchandise stall was selling T-shirts for forty pounds each. Maya told herself she would not buy one. Then the lights went down and the band walked onto the stage and the lead singer looked, she was almost certain, directly at her, and afterwards she bought two, one for herself and one for Josh, because he had looked so happy during the encore.

The concert was perfect. It was better than perfect. They sang along to every song, lost their voices completely and were covered in silver paper when a cannon fired confetti over the crowd. For two hours, Maya did not think about money at all.

On the train home, at midnight, she looked at her banking app and did some calculations. With the train, the clothes, the dinner, the T-shirts, two overpriced drinks at the bar and a taxi from the station because the last bus had gone, the free tickets had cost her two hundred and ninety-one pounds.

She showed the number to Josh. He looked at it seriously.

"So," he said, "how much were the tickets if you'd bought them?"

Maya checked. The cheapest tickets on the resale websites had been a hundred and twenty pounds each.

"Two hundred and forty for the pair," she said.

"So winning them saved you two hundred and forty pounds," said Josh. "And you only spent two hundred and ninety-one. That means you basically went for fifty-one pounds. That's a bargain."

Maya opened her mouth to explain why this was wrong, then closed it again. Her ears were still ringing. Her new T-shirt smelled of confetti and other people's sweat. She was, she realised, extremely happy.

"You're terrible at maths," she said.

"I know," said Josh, and fell asleep on her shoulder.

The following week, the radio station called again to ask if she had enjoyed the concert. They wanted to interview her on air. Maya told them it had been the best night of her life. When the presenter asked whether she would enter their next competition, she laughed and said yes, but only if they could make the prize a train ticket.`
  },
  {
    id: "en-l7-five-a-side", level: 7,
    title: "Five-a-Side",
    blurb: "A Sunday football team of tired dads has lost every game. Their new player is sixty-three.",
    topics: ["sports", "humor", "feelings"],
    body: `The Riverside Rovers were the worst team in the Sunday five-a-side league, and they were not ashamed of it. They had lost every single game of the season, usually by more than ten goals. Their record defeat, against a team of university students called Lightning, had been nineteen to one. The one goal had been an accident.

The team was made up of five fathers whose children went to the same primary school. They had started playing together in September, after a parents' evening where somebody said, "We should do something healthy." Since then, they had played every Sunday morning at the sports centre, and afterwards they had a large breakfast at the café across the road, which rather defeated the purpose.

Their captain was Martin, a quiet man who worked in insurance and took the whole thing more seriously than anyone else. He made a spreadsheet of their results. It was a very sad spreadsheet.

In February, their goalkeeper, Phil, hurt his back lifting a sofa. The league rules said that a team needed five players or it would lose automatically. Martin sent desperate messages to everyone he knew. Nobody wanted to join the worst team in the league.

On Saturday evening, his phone rang. It was his mother-in-law, Brenda.

"I hear you need a goalkeeper," she said.

Martin was confused. "Who told you that?"

"Your daughter. She also told me you lost nineteen to one." Brenda paused. "I played in goal for the county women's team for eleven years. I still have my gloves."

Martin did not know what to say. Brenda was sixty-three. She grew roses and did crosswords and had once complained to the council about a noisy pigeon. He had never imagined her as a goalkeeper.

"It's quite physical," he said carefully.

"So is gardening," said Brenda. "I'll see you at nine."

The next morning, she arrived at the sports centre in a tracksuit from 1987, a pair of enormous green gloves and an expression of complete calm. The other team, a group of confident young men from a gym called The Iron Club, looked at her and laughed.

"Is that your secret weapon?" one of them asked.

"Yes," said Brenda, and walked into the goal.

For the first ten minutes, the Iron Club attacked constantly. They took shot after shot. Brenda stopped every single one. She dived to her left. She dived to her right. She caught a powerful shot against her chest without even blinking. When one of the young men tried to lift the ball over her head, she jumped and pushed it over the bar with one hand.

The Rovers were so astonished that they forgot to play. Martin stood in the middle of the pitch with his mouth open.

"Stop watching me," Brenda shouted. "Run!"

They ran. At half-time, the score was nil-nil, which was already the best result in the team's history. In the second half, the Iron Club became frustrated and started arguing among themselves. With two minutes left, Brenda caught a shot, looked up and threw the ball the whole length of the pitch. It landed at the feet of Raj, the team's slowest player, who was so surprised that he kicked it immediately. It bounced twice, hit the post and rolled into the net.

One-nil. The Rovers had won.

What happened next was not dignified. Five middle-aged men ran around the pitch screaming. Raj lay on the ground and cried. Martin hugged his mother-in-law, who patted him on the back and said, "Yes, yes, that's enough."

The Iron Club shook hands politely. Their captain asked Brenda where she had learned to throw like that. "In 1979," she said, "from a very annoying coach. I'll give you his number, but he's dead."

At the café afterwards, the Rovers bought Brenda the largest breakfast on the menu. Martin added the result to his spreadsheet and coloured the cell green.

Phil's back recovered in March. He asked when he could have his position back. The team held a vote. It was four votes to one, and the one was Phil. He now plays on the left side, where he is equally bad but less essential.

The Rovers finished the season in second-to-last place. It was, Martin said, the greatest achievement of his life.`,
  },
  {
    id: "en-l8-snow-day", level: 8,
    title: "Snow Day",
    blurb: "A blizzard closes the motorway, and nine strangers spend the night in a roadside diner.",
    topics: ["weather", "travel", "feelings"],
    body: `The snow started at four in the afternoon, gently at first, in large soft flakes that looked like something from a Christmas card. By six, it was falling so heavily that Gina could barely see the lorry in front of her. By seven, the motorway had stopped moving altogether.

The radio said that the road was closed in both directions because of an accident further north. Drivers were advised to stay in their vehicles. Gina, who was driving home from a work conference with a quarter of a tank of petrol and half a packet of biscuits, did not like that advice at all.

Through the falling snow, she could see the lights of a diner at the top of the next exit. She was not the only one who had noticed. When she finally pushed open its door, shaking snow from her hair, there were already eight people inside.

There was a lorry driver called Stan, a large quiet man with a grey beard. There was a young couple, Liam and Grace, on their way to tell Grace's parents that they were engaged. There was a businessman in an expensive coat who was shouting into his phone about a meeting in the morning. There was a teenage boy, Tyler, travelling home from university, and an elderly woman named Mrs Lindqvist with a small dog in a knitted jumper. And behind the counter were the owner, Carol, and her son Danny, who was about to finish his shift when the first customers came in.

"Well," said Carol, looking out of the window at the white world outside. "Nobody's going anywhere tonight. I'll put the kettle on."

At first, everybody stayed apart, the way strangers do. The businessman, whose name was Adrian, took a table in the corner and continued to make angry phone calls until his battery ran out. The young couple held hands and whispered. Tyler put his headphones on. Mrs Lindqvist fed her dog pieces of toast.

Then, at about nine o'clock, the power went off.

The diner went completely dark except for the faint grey light of the snow outside. The fridges stopped humming. The heaters clicked off. Somebody screamed, and then laughed in embarrassment. Carol's voice came out of the darkness, calm and practical. "There are candles in the back. Danny, get the camping stove. Nobody panic. We've got plenty of food, and it'll all go off if we don't eat it."

What followed was, several of them later agreed, one of the strangest and best nights of their lives.

Stan turned out to have a huge box of emergency supplies in his lorry, including blankets, a battery lamp and a radio. Danny cooked bacon and eggs on the camping stove. Mrs Lindqvist, who had been a primary school teacher for forty years, organised everybody into teams. One team collected blankets. Another team moved the tables together near the fireplace, which Carol had not used in years but which still worked. Adrian, who had stopped being angry once he had no phone to be angry into, discovered that he was very good at building fires.

They ate together at one long table by candlelight. Grace and Liam told everyone about their engagement, and Carol found a bottle of sparkling wine she had been saving for New Year. They toasted the couple with paper cups. Tyler, who had been studying music, found an old guitar on the wall behind the counter, tuned it and played songs that everyone pretended to know.

At some point, people began to tell stories. Stan described the worst snowstorm he had ever driven through, in 1991, when he had spent two days in his cab with nothing but a tin of beans. Mrs Lindqvist told them how she had met her husband during a power cut at a cinema. Adrian admitted that the meeting he was missing was a job interview, and that he did not even want the job. "I think I've just realised that," he said, looking surprised.

"Then don't go," said Carol.

"I can't not go," he said, and then he laughed, because he was not going anyway.

They slept in the diner, on the benches and on the floor, wrapped in blankets beside the fire. Mrs Lindqvist's dog moved from person to person during the night, sleeping on whoever was warmest.

In the morning, the snow had stopped and the sky was a brilliant, freezing blue. The radio said the motorway would reopen by midday. A snowplough came up the road at ten, and the drivers began digging out their cars. It was strange how sad everybody seemed to be leaving.

Before they left, Grace collected everyone's phone numbers on a paper napkin. "You all have to come to the wedding," she said. "I mean it."

Eight months later, they did. Stan drove his lorry. Mrs Lindqvist brought her dog, wearing a small bow tie. Adrian, who had changed careers and now worked for a charity, gave a speech. Tyler played the guitar. Carol and Danny did the catering.

When the photographer asked how the bride and groom knew such an unusual group of guests, Grace smiled. "We got snowed in together," she said. "It's a long story."`,
  },
];

export const EN_ADVANCED_TEXTS: LibraryText[] = READINGS.map(({ topics: _topics, ...text }, index) => ({
  ...text,
  lang: "en",
  kind: "sample",
  category: "graded",
  featured: false,
  createdAt: 270_000 + index,
  readAt: null,
  bookmark: null,
  source: "Original (Duki) · AI-drafted",
}));

export const EN_ADVANCED_TOPICS: Record<string, string[]> = Object.fromEntries(
  READINGS.map(({ id, topics }) => [id, topics]),
);
