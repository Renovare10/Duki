import type { LibraryText } from "../types";

const DEFAULTS = {
  lang: "en", kind: "sample", category: "graded", featured: false,
  readAt: null, bookmark: null, source: "Original (Duki) · AI-drafted",
} as const;

const INTERMEDIATE_DRAFTS: (LibraryText & { topics: string[] })[] = [
  {
    ...DEFAULTS,
    id: "en-l5-the-coat-in-the-window", level: 5, createdAt: 260_000,
    title: "The Coat in the Window",
    blurb: "A secondhand coat comes with a problem in its pocket.",
    topics: ["shopping", "daily-life"],
    body: `The blue coat had been in the shop window for three weeks. Every evening, Eva passed it on her way home. The price was too high for a secondhand coat, even a beautiful one. On Friday, however, a new sign appeared: Half price. Eva went inside before she could change her mind.

At home, she put her hands into the pockets. There was a bus ticket in one and a small envelope in the other. Inside the envelope were two fifty-pound notes. Across the front, someone had written, "For the roof."

Eva laid the money on her kitchen table. The coat had cost thirty pounds. She could certainly use another hundred. Her own roof was fine, but her washing machine had stopped working that morning. For a few minutes, she imagined paying someone to repair it.

Then she called the shop. The assistant said they bought clothes from several different people each week. She would ask her manager about the coat and call back. Eva gave her number, put the money away, and washed her work shirts in the bathroom sink.

Nobody called on Saturday. By Sunday evening, Eva was annoyed. She had expected to feel good about returning the money. Instead, she had a wet floor, sore hands, and a hundred pounds she did not feel free to spend.

On Monday, the manager finally called. An elderly man had brought in the coat after his wife died. The manager still had his telephone number. "Could you leave the envelope with us?" she asked.

Eva hesitated. She wanted to know that the money reached the right person. In the end, the manager arranged for them both to visit the shop on Tuesday.

The man arrived carrying a shopping bag full of old photographs. He showed Eva a picture of his wife wearing the coat beside a seaside hotel. Then he looked at the envelope and laughed, although his eyes were wet.

"She hated that leaking roof," he said. "I told her we couldn't afford the repairs. I suppose she started saving without telling me."

He offered Eva twenty pounds for her trouble. She refused at first, but he pushed it across the counter. "Please. Otherwise I'll have to carry this home as well."

Eva accepted. It paid for a week at the laundry, not a washing machine repair. When she collected her clean shirts, she was still wearing the blue coat. It fitted well, although she now checked both pockets before leaving the house.`,
  },
  {
    ...DEFAULTS,
    id: "en-l5-before-you-take-my-room", level: 5, createdAt: 260_001,
    title: "Before You Take My Room",
    blurb: "Maya leaves her cousin a letter about their shared flat.",
    topics: ["letters", "family", "daily-life"],
    body: `Dear Leo,

Mum says you've decided to take my room when I leave for college. She also says you think living with my two flatmates will be easy because you already know them. You know them at birthday parties. That's different from knowing them at seven in the morning when somebody has used the last of the milk.

First, the room itself. The window sticks when the weather is wet. Don't pull the handle hard. Push the bottom corner of the frame, then try again. The desk looks small, but there's another section underneath that you can pull out. I didn't discover it until I'd lived here for six months.

You can keep the curtains and the bookcase. I'm taking the lamp because it was a present from Dad. Please don't agree to keep anything else until I've packed. Last time you visited, you offered my green chair to your friend, and I was actually sitting in it.

Ben works early shifts at the hospital. He's usually asleep by ten, so use headphones if you're watching anything late. He won't complain about noise. He'll just look tired and say he's fine until you feel terrible. Ask him directly whether he can hear your music through the wall.

Rosa is different. If she has a problem, you'll know immediately. Don't mistake that for anger. We argued about cleaning during our first week together. I thought she disliked me. She thought I hadn't noticed the dirty kitchen. Once we agreed on a cleaning day, we got along much better.

The money needs a proper conversation before you move in. Check the rent, bills, and deposit with everyone. My share has changed since last winter, so don't use the number I mentioned at Grandma's. Get the arrangement in writing. It feels formal when you're friends, but forgetting who paid a bill feels worse.

There's one thing I hope you'll keep doing. On Sundays, we sometimes cook a big meal together. Nobody has to join, and the food isn't always good. Ben once forgot the rice and served us curry with toast. We still stayed at the table for two hours.

I sound as if I'm leaving you instructions for a difficult job. Most days, it's just home. You'll find your own ways of doing things. I only wanted to warn you about the window before you broke it.

I'll be back next Thursday for the last boxes. Please leave the green chair where it is until then.

Love,
Maya`,
  },
  {
    ...DEFAULTS,
    id: "en-l5-your-first-repair-cafe", level: 5, createdAt: 260_002,
    title: "The Toaster That Would Not Die",
    blurb: "Marco wants a smart new toaster. First he has to prove the old one is dead.",
    topics: ["shopping", "family", "humor"],
    body: `Marco had already chosen the new toaster. It was silver, it connected to your phone, and it could toast four slices at once while playing music. It was also on sale until Sunday.

The only problem was his grandmother. She had owned the same yellow toaster since 1989, and she refused to throw it away.

"It's broken, Nonna," Marco said. "It burns one side and leaves the other side white."

"Then I turn the bread over," she said. "Problem solved."

On Saturday, Marco saw a poster at the library: Repair Cafe, 10 a.m. to 1 p.m. Bring your broken things. Free coffee. He had a plan. He would take the toaster to the experts. The experts would say it was hopeless. Then Nonna would have to accept the new one.

The repair cafe was in a church hall. There were long tables covered with lamps, bicycles, radios and a very sad vacuum cleaner. A volunteer called Bev, who looked about seventy, waved him over.

"What have we got?" she asked.

"A dead toaster," Marco said. "It's really old. I think it's time to say goodbye."

Bev turned it over in her hands like a doctor with a patient. She opened the bottom with a small screwdriver. A cloud of crumbs fell onto the table.

"Oh, this is a good one," she said. "They don't make them like this anymore."

"That's what I was worried about," Marco said quietly.

Bev found the problem in four minutes. One small wire was loose, and the crumbs were blocking a spring. She cleaned it, fixed the wire and closed it up. Then she plugged it in and put in two slices of bread from her own lunch bag. Two minutes later, the toast jumped out. It was golden on both sides.

People at the next table clapped. Marco did not clap.

"That will last another thirty years," Bev said proudly.

When Marco got home, Nonna was waiting at the kitchen door. He put the toaster on the counter and made her a perfect piece of toast. She ate it slowly and smiled.

"So," she said. "What was the name of that silver toaster you wanted?"

Marco looked at her. "Why?"

"Because my friend Rita needs a new one. Hers is broken." She picked up her phone. "You can show me how to order it. And then you can take Rita's old one to your repair lady."

Marco sighed and took out his phone. At least somebody was getting the music toaster.`,
  },
  {
    ...DEFAULTS,
    id: "en-l5-the-recipe-with-no-numbers", level: 5, createdAt: 260_003,
    title: "The Recipe with No Numbers",
    blurb: "A family recipe becomes harder to write down than to cook.",
    topics: ["food", "family", "culture"],
    body: `My mother's recipe for tomato soup begins with "Take some tomatoes." It continues with "Add enough water" and ends with "Cook until it's ready." When I moved away, she wrote these instructions on a card. I thanked her, packed it carefully, and discovered a week later that I couldn't use it.

I called to ask how many tomatoes I needed. "How many people are eating?" she asked. I said two. "Then enough for two people." We were both trying to be helpful, but we weren't having the same conversation. I wanted a number. She wanted me to picture a pot of soup.

When I visited her next, I brought a notebook and a small kitchen scale. She thought this was very funny. While she cooked, I weighed the tomatoes and measured the water. I wrote down the size of the pot and the time she started. At last, I would have a recipe that meant something outside our kitchen.

Then she tasted the soup and added more water. A few minutes later, she added another tomato. I crossed out my numbers. The first tomatoes had been sweeter than she expected, she explained, and there wasn't quite enough soup. She was following the food, while I was following the notebook.

That afternoon, I understood why her card was so short. It wasn't a complete set of instructions. It was a reminder for somebody who already knew what the soup should look and taste like. The missing information was in her hands and her memory. I had eaten the soup for years without paying attention to either.

We tried again the following day. This time, I cooked and she watched. She told me to notice how thick the soup was when I lifted the spoon. I wrote that down beside the amount of water. We also measured the extra water I added, so I could understand how much the soup had changed.

I still use numbers when I cook it at home. They help me begin, and they help me explain the recipe to friends. However, my card now includes other details: the pot I use, the number of bowls it makes, and what to do if it looks too thick. There are food safety instructions in the kitchen books too; family memory isn't a substitute for those.

My mother has a copy of my longer recipe. She keeps it in a drawer and has never cooked from it. Once, I caught her showing it to a neighbour. "All this," she said, turning over the page, "for one pot of soup."`,
  },
  {
    ...DEFAULTS,
    id: "en-l5-six-minutes-at-the-piano", level: 5, createdAt: 260_004,
    title: "Six Minutes at the Piano",
    blurb: "Waiting for a train, Daniel finds an audience he did not ask for.",
    topics: ["arts", "travel", "feelings"],
    body: `Daniel had forty minutes before his train. He bought a coffee, checked the departure board, and noticed a piano near the station cafe. A card above the keys said anyone could play. He had seen public pianos before, but there was usually somebody better sitting at them.

That morning, the seat was empty. Daniel put his bag under it and opened the keyboard cover. He hadn't played regularly since leaving school. Still, he remembered one piece well enough to start without thinking. His left hand found the first few notes, and his right hand followed.

Halfway through, he forgot what came next. He stopped, tried the last part again, and stopped a second time. Someone behind him said, "Take your time." That made him more nervous. He hadn't realised anyone was listening.

He turned and saw a woman with a yellow suitcase. She was holding her phone towards him. "My sister plays," she said. "I thought she'd enjoy this."

"Are you recording me?" Daniel asked.

"Just a little bit."

He took his hands off the keys. The woman lowered the phone, surprised. She explained that she only planned to send the video to her sister. Daniel understood that she meant to be friendly, but he didn't want a recording of his mistakes travelling to someone he had never met.

"I'd rather you didn't," he said. His voice came out sharper than he intended.

The woman looked embarrassed. She deleted the video while he watched, then walked towards the cafe. Daniel closed the keyboard cover. Now he felt embarrassed too. He had wanted ten quiet minutes with a piano, and somehow he had made a stranger feel bad.

An announcement told passengers that his train was delayed. He still had time to sit somewhere else. Instead, he went to the cafe and found the woman waiting for tea. He thanked her for deleting the recording. "I wasn't angry with you," he added. "I just get nervous."

She nodded. "I should have asked first. My sister always says that when I film her. Apparently I don't listen."

When Daniel returned to the piano, he chose a shorter piece. The woman sat nearby with her tea, her phone inside her coat pocket. He made two mistakes but reached the end. This time he didn't turn around until the final note had faded.

She clapped softly, then checked the board. They were taking the same train. On the platform, she asked how long he had studied music. He asked about her sister. There was no video to remember the morning by, but he could still hear the last few notes as the train pulled out.`,
  },
  {
    ...DEFAULTS,
    id: "en-l5-a-room-above-the-kitchen", level: 5, createdAt: 260_005,
    title: "Room Twelve",
    blurb: "Alice books a quiet hotel weekend. At five a.m., someone downstairs starts singing.",
    topics: ["travel", "food", "humor"],
    body: `Alice had chosen the Willow Hotel for one reason. The website promised "a peaceful escape." After a month of long days at the office, peace was all she wanted.

Her room was small but pretty, with a soft bed and a view of the garden. She went to sleep at ten o'clock with a smile on her face.

At five o'clock in the morning, someone began to sing.

It was a man's voice, loud and happy, and it came straight up through the floor. He was singing an old love song, and he did not know all the words, so he filled the gaps with "la la la." There was also the sound of metal trays and a machine that made a long, low hum.

Alice put her pillow over her head. The singing continued. At six, she gave up, got dressed and went down to the front desk.

"Good morning," the receptionist said brightly. "Did you sleep well?"

"Until five," Alice said. "What is directly under room twelve?"

The receptionist's smile became a little smaller. "The kitchen. That's our baker, Luis. I'm so sorry. We usually don't give that room to guests. We can move you tonight, of course, and take twenty percent off the bill."

Alice was about to say yes when the smell reached her. It was warm, sweet and buttery. It was coming from the door behind the desk.

"Is that bread?" she asked.

"Croissants," the receptionist said. "And cinnamon rolls on Saturdays."

A short man in a white apron put his head through the door. He was holding a tray. "Is this the lady from twelve?" he asked. "Maria told me. I'm sorry about the singing. My wife says I sound like a cow with a cold."

Alice laughed for the first time in a month. "You need to learn the words," she said.

"I know the words in Spanish," he said. "In English, they're hard."

He gave her a cinnamon roll, still hot. It was the best thing she had eaten all year.

That night, the hotel offered her a quiet room on the top floor. Alice thought about it and said no, thank you. At five the next morning, when the singing started, she was already awake, with a printed copy of the song's English words in her hand.

By seven, she had learned to fold croissants, and Luis had learned the second verse.`,
  },
  {
    ...DEFAULTS,
    id: "en-l5-recording-a-family-interview", level: 5, createdAt: 260_006,
    title: "Grandpa the Rock Star",
    blurb: "A school project, a phone recording, and a story nobody in the family believes.",
    topics: ["school", "family", "humor"],
    body: `For her history project, Zoe had to interview someone over the age of seventy. She chose her grandfather because he lived nearby and always had cookies.

She put her phone on the kitchen table and pressed the red button. "Okay, Grandpa. Question one. What was your first job?"

Grandpa leaned back in his chair. "I was in a rock band."

Zoe laughed. "No, seriously."

"Seriously. The summer of 1971. We played in clubs all over the north of England. We even had a song on the radio once. Only once, but still."

Zoe looked at him. Her grandfather wore brown sweaters, listened to the news every hour and went to bed at nine. "What instrument did you play?"

"Well," he said, and he took a cookie. "That's a more complicated question."

At dinner, Zoe told the family. Her mother almost dropped the potatoes. "Dad, you worked in a bank for forty years."

"After the band," he said calmly.

"You never told us about any band!"

"You never asked."

Zoe's brother searched online for the band's name, The Wet Tuesdays. At first he found nothing. Then, on a website for old music fans, he found a photo. Four young men with long hair stood in front of a van. The one at the end, holding a box of cables, had Grandpa's nose.

"You're not holding a guitar," Zoe said.

"No," Grandpa admitted. "I drove the van and carried the equipment. I set up the drums every night. I was what they called a roadie."

"So you weren't in the band."

"I was in the band for one night." He smiled. "In Leeds, the guitar player ate some bad fish and couldn't stand up. I knew all the songs because I'd heard them a hundred times. So I played. Badly. But I played."

"Is that the night the song was on the radio?" Zoe asked.

"No," he said. "That's the night they asked me to go back to driving the van."

Everyone laughed, including Grandpa. Then Zoe's mother asked the question everyone was thinking. "Do you still remember the songs?"

Grandpa closed his eyes and began to sing, very quietly, tapping the rhythm on the table with a spoon. It was not a good voice, but he knew every single word.

Zoe got the highest mark in the class. Her teacher wrote, "Excellent interview. Wonderful details." The next week, Grandpa bought a cheap guitar. He still plays badly, but now he plays every Sunday, and the whole family has to listen.`,
  },
  {
    ...DEFAULTS,
    id: "en-l5-the-last-runner", level: 5, createdAt: 260_007,
    title: "The Last Runner",
    blurb: "Nina finishes her first race and has to explain why she is disappointed.",
    topics: ["sports", "feelings"],
    body: `By the final turn, Nina could no longer see another runner. The road behind her was open, and the road ahead ended at a banner that two volunteers were beginning to untie. She lifted one hand. A volunteer saw her and quickly tied his end back to the fence.

Nina crossed the line to a loud cheer from her brother, Mark. He took a photograph, handed her a bottle of water, and said she had done brilliantly. She bent forward with her hands on her knees. It was her first five-kilometre race, and she had come last.

"You finished," Mark said. "That's all that matters."

Nina knew he was trying to help. She also knew she had wanted to finish in under forty minutes. Her watch showed forty-four. She had trained for two months and told nearly everyone in her office about the race. Finishing was not all that had mattered to her that morning.

At a nearby cafe, Mark ordered two breakfasts and started choosing photographs to send to their parents. "Don't send that one," Nina said. In the picture, the banner was hanging loose at one end. She didn't want to explain it every time someone looked at her phone.

Mark put his own phone away. "Do you want to talk about it?"

She told him about the number on her watch. She had started too fast because she was afraid of falling behind. After the first hill, she had needed to walk. Seeing everyone pass her had made her panic, and she had run too fast again.

"That sounds awful," Mark said.

It was the first thing he had said that made her laugh. They ate for a while without discussing the race. Then Nina asked whether he still had the video from her first practice run. He found it. In that video, she was walking after less than a minute and arguing that his chosen route was too steep.

She watched it twice. She had improved. She had also run a poor race. Both things could be true, although she preferred one of them.

On the way home, they passed a poster for another race in six weeks. Mark waited while she read it. He didn't suggest entering, which made it easier for her to think about. She took a picture of the date and asked him to help her practise a slower start.

That evening, Nina sent her parents a photograph from the cafe. In the message, she wrote her time and said she was disappointed. Her mother replied that she wanted to hear about it on Sunday. Nina was glad she hadn't written that everything was wonderful.`,
  },
  {
    ...DEFAULTS,
    id: "en-l5-the-city-under-the-map", level: 5, createdAt: 260_008,
    title: "Two Percent Battery",
    blurb: "On holiday in Lisbon, Sam's phone dies, and Priya has to ask real people for directions.",
    topics: ["travel", "science", "humor"],
    body: `Sam and Priya had planned their trip to Lisbon carefully. Or rather, Sam's phone had planned it. It had the hotel booking, the train tickets, the restaurant reservation and a map with every street they needed.

On their second evening, at the top of a steep hill, the screen went black.

"It's okay," Sam said. "It said two percent. Two percent is still something."

"Two percent was twenty minutes ago," Priya said. "Where's the restaurant?"

Sam looked around at the narrow streets, which all seemed to go up or down. "Somewhere near a church," he said. "With a yellow door."

"Every church here has a yellow door."

Their table was booked for eight o'clock. It was seven forty. Priya's phone was at the hotel, charging, because Sam had said, "We only need one phone."

"Okay," Priya said. "We'll do it the old way. We'll ask someone."

Sam looked nervous. He did not like asking strangers for help. He preferred apps, which never sighed or looked at their watches.

Priya walked up to an old man sitting outside a shop with a small dog. "Excuse me, do you speak English?"

"A little," he said. "My dog speaks better."

She explained: a restaurant, a church, a yellow door, something with "sardine" in the name. The man thought about it, then called inside the shop. A woman came out, then a teenager, then a man carrying a box of oranges. Soon five people were arguing in Portuguese and pointing in three different directions.

Finally the teenager said in perfect English, "You mean Casa da Sardinha. It's my uncle's place. I'll walk you there."

The walk took eight minutes and went down two hundred steps. On the way, the teenager, whose name was Tiago, told them which bakery had the best custard tarts and which viewpoint was full of tourists. "Go to this one instead," he said, and drew a map on the back of Priya's receipt.

At the restaurant, Tiago's uncle gave them the table by the window and a free bottle of wine. "Any friend of Tiago," he said, although they had known Tiago for eight minutes.

The next day, Sam charged his phone, but he left it in his pocket. They followed the map on the receipt instead. They found the bakery, which was down a narrow street with washing hanging between the windows, and the custard tarts were still warm. The viewpoint was empty except for a cat and an old couple sharing a newspaper. The map was not to scale, and one street on it did not exist. It was still the best day of the trip.`,
  },
  {
    ...DEFAULTS,
    id: "en-l5-the-wrong-dragon", level: 5, createdAt: 260_009,
    title: "The Wrong Dragon",
    blurb: "A theatre assistant collects a costume without asking one useful question.",
    topics: ["humor", "arts", "work"],
    body: `The costume shop had three green dragons ready for collection. Oliver didn't know that. His director had sent him a message saying, "Collect the dragon before four," and he had arrived at the shop at three fifty with a small car and very little patience.

"The green dragon?" the assistant asked.

"That's right," Oliver said. He was already looking at the traffic on his phone. The assistant brought out a large bag, checked the theatre company's name, and gave him a receipt. There were two orders under that name, but Oliver pointed at the first one before she finished explaining.

At the theatre, the actor playing the dragon was waiting on stage. Oliver opened the bag and pulled out a bright green head with friendly eyes. Next came a round body, short wings, and enormous soft feet. The actor stared at them.

"Am I supposed to frighten the village," he asked, "or invite it to my birthday party?"

Their play needed a terrible dragon that lived in a mountain cave. This dragon had a yellow bow tie. When Oliver pressed one of its paws by accident, it made a cheerful squeaking sound.

The director closed her eyes. Oliver checked his receipt. The costume belonged to the same company's children's show, which was opening the following week. He had collected the right animal for the wrong production.

By then, the shop was closed. Their final rehearsal was due to start in ten minutes. The director said they would have to rehearse in the friendly costume and exchange it the next morning. She told Oliver to stop apologising and help with the feet.

The first scene went badly. The dragon could not enter the narrow cave door without turning sideways. Its soft tail knocked over a wooden tree. When the hero raised his sword, the dragon tried to step back and squeaked. Nobody on stage could speak for nearly a minute.

Then the actor changed his voice. Instead of roaring, he asked the hero politely to stop waving the sword near his nose. The hero replied that he had spent three days climbing the mountain and expected at least a small fight. The director started writing in her notebook.

They still exchanged the costume. Their new dragon had long teeth and proper wings, and it fitted through the door. However, the actor kept the polite voice for one short scene. The unexpected request made the hero seem less certain of himself, which the director liked.

On opening night, Oliver stood backstage holding the spare sword. Before every scene, he checked exactly who needed it. His colleagues found this very funny. Oliver let them laugh. Asking twice took less time than driving back to a costume shop.`,
  },
  {
    ...DEFAULTS,
    id: "en-l6-the-bridge-on-page-nine", level: 6, createdAt: 260_010,
    title: "The Bridge on Page Nine",
    blurb: "A walking guide goes to print just as its most useful route disappears.",
    topics: ["work", "travel", "nature"],
    body: `The first boxes of walking guides arrived on a Wednesday, six months after Ruth had started drawing the maps. She cut one open and turned straight to page nine. Her favourite route followed a stream through the woods, crossed a narrow footbridge, and returned through an orchard. In the photograph, the bridge looked new.

On Thursday, a storm brought a tree down across it. By Friday morning, the park office had closed the crossing. Ruth read the notice on her phone while standing beside three hundred copies of a guide that now directed people towards a bridge they could not use.

The publisher, Martin, suggested putting an update on their website. "We have a corrections page for exactly this kind of thing," he said. "The books aren't wrong about everything else."

Ruth agreed about the other routes. She was less convinced that someone holding a printed guide in the woods would check a website first. The cover described all twelve walks as suitable for families. She asked Martin to delay sending the boxes to shops.

He reminded her what storage cost and asked how long the bridge would be closed. She didn't know. The park office had no repair date, and inventing one would not improve the book. When she asked whether he would take his daughter on that route tomorrow, he said this was becoming personal.

They ended the call without an agreement. Ruth sat at her desk, angry with Martin and increasingly annoyed with herself. She had argued about responsibility without offering a practical way to handle three hundred books.

That afternoon, she spoke to the park officer. There was an alternative route along a public lane, but it was longer and had a steep section. It could not simply replace the family walk. Ruth asked permission to quote the closure notice and confirmed where readers could obtain current information.

She drafted a short warning for page nine: the route was closed at the bridge, readers should not attempt the crossing, and reopening information was available from the park office. She also proposed a clearly visible notice inside the front cover. Martin could approve the wording, and she would help add the notices before any copies left the store room.

This time, their conversation lasted fifteen minutes. Martin disliked the extra work, but agreed that the notices were better than hoping everyone visited the corrections page. They cancelled the route's place in an upcoming advertisement too.

For two days, Ruth and a student assistant opened books and fixed notices into place. It was slow, dull work. In the final box, she found a copy with a small tear across page nine and put it aside for herself.

The bridge reopened months later. Ruth updated the website, but left the warning in her own copy. Whenever someone praised the photograph, she opened the book far enough to show them the rest of the page.`,
  },
  {
    ...DEFAULTS,
    id: "en-l6-the-letters-in-the-biscuit-tin", level: 6, createdAt: 260_011,
    title: "The Letters in the Biscuit Tin",
    blurb: "Two sisters disagree about giving their grandmother's letters to an archive.",
    topics: ["letters", "family", "history"],
    body: `Dear Ellen,

I've been thinking about our argument on Sunday. I should not have called you secretive. You have spent months sorting Grandma's papers while I've mostly sent messages asking how it was going. I understand why my sudden enthusiasm for donating the letters sounded like another job for you.

I still think the local archive might be interested. Grandma's descriptions of her factory work include things I never heard her discuss: the changing shifts, the women who shared the bus, the jokes about the supervisor. Those details could matter to someone studying working life. A biscuit tin in my spare room is not an especially reliable plan for keeping them.

However, you're right that the letters contain much more than factory memories. They name people whose families still live here. Some describe arguments, debts, and relationships that were never meant to become public. We cannot assume that because Grandma is gone, everyone mentioned in her letters has lost an interest in their privacy.

I called the archive yesterday, but I did not offer the papers or send photographs. I only asked about their general process. The archivist said they would first need to assess the material and discuss any proposed conditions. They could not promise to accept it, or promise particular restrictions without reviewing what those restrictions would involve.

That seems a more useful starting point than our argument about keeping everything private or publishing everything online. Those are not the only possible choices. We need to ask what the archive can actually do, and then decide whether that arrangement is one we can accept. We should also confirm who has authority to make the decision rather than assuming it belongs to whichever sister currently has the tin.

Would you be willing to make a basic list with me next month? We could record dates and broad subjects without copying private passages into a shared document. If a letter raises a concern, we can note that concern separately. I will do the typing and bring lunch. You have done enough unpaid organising already.

I would also like us to read a few letters without turning the afternoon into a project. I keep thinking about the one where Grandma complains that the seaside was full of sand. I'd forgotten how funny she could be when she wasn't trying to entertain children.

Please don't feel you have to decide before I visit. If you would rather wait, say so. I wanted to explain what I learned and apologise for the way I spoke. We can disagree about the archive without making the letters into a new family quarrel.

Love,
Helen`,
  },
  {
    ...DEFAULTS,
    id: "en-l6-a-fair-test-for-paper-towels", level: 6, createdAt: 260_012,
    title: "The Paper Towel War",
    blurb: "Four flatmates, one shared shopping app, and a fight about who really pays for what.",
    topics: ["shopping", "humor", "feelings"],
    body: `It started with paper towels, as these things often do.

There were four people in the flat on Granger Road: Kofi, who was studying medicine; Hannah, who worked at a bank; Jess, a nurse who did night shifts; and Theo, who said he was "between projects." To keep things fair, they used an app to split the cost of shared shopping. Whoever bought something added it to the app, and the app calculated who owed what.

The system worked well for six months. Then Hannah noticed something.

"Theo," she said one evening, holding her phone like evidence in a courtroom, "you've added paper towels to the app eleven times this month."

Theo looked up from the sofa. "We use a lot of paper towels."

"Nobody uses eleven packs of paper towels in a month. That's forty-four rolls."

Kofi did the maths quickly. "That's more than a roll a day."

Theo shrugged. "Have you seen how Jess cleans the kitchen?"

Jess, who had just come home after twelve hours on a hospital ward, did not find this funny. "I clean it because nobody else does."

The argument went on for an hour. Hannah made a spreadsheet. Kofi suggested a vote. Jess went to bed. Theo said he felt "attacked by data" and went for a walk.

The next morning, Hannah got up early and checked the cupboard under the sink. There were two rolls of paper towels. Not forty-four. Two.

That evening, she sat Theo down at the kitchen table. "Where are the paper towels?"

Theo was quiet for a long time. Then he took a deep breath. "There aren't any," he said. "I mean, there were never eleven packs. I added them to the app, but I didn't buy them."

Kofi stared at him. "So you've been stealing from us?"

"Not exactly." Theo looked embarrassed. "I lost my job in September. I didn't want to tell you. I couldn't pay my share of the rent, so I used the app to make the numbers work. I was going to pay it all back."

Nobody said anything for a moment.

Then Jess, who had come into the kitchen in her pyjamas, sat down next to him. "You idiot," she said kindly. "Why didn't you just tell us?"

They worked out a plan. Theo would pay back the money slowly, and until he found a job, he would do all the cleaning. All of it.

Two weeks later, Theo got a job at a café. On his first day, he came home with a present for everyone: a single, very large pack of paper towels.

Hannah added it to the app. Then she deleted it, and wrote "on the house."`,
  },
  {
    ...DEFAULTS,
    id: "en-l6-the-joke-that-needed-a-note", level: 6, createdAt: 260_013,
    title: "The Joke That Needed a Note",
    blurb: "Kenji's first joke at his new London office falls flat. His second one is better.",
    topics: ["work", "humor", "feelings"],
    body: `Kenji had been working at the design agency in London for three weeks when he decided it was time to tell a joke.

He had noticed that his colleagues joked all the time. They joked in meetings, in the kitchen and in the group chat, where people posted pictures of cats wearing tiny hats. Kenji understood most of the jokes, but he never made any. He was afraid his English would let him down. He worried that people thought he was too serious.

So, on Monday morning, he prepared. He found a joke he liked, practised it twice in the bathroom mirror and waited for the right moment.

The moment came during the weekly team meeting. Their manager, Fiona, was talking about a client who kept changing his mind about the colour of his logo.

"First he wanted blue," she said. "Then green. Now he says he wants 'blue, but happier.'"

Everyone laughed. Kenji saw his chance.

"Maybe," he said, "he is feeling a little blue."

There was a silence. It was not a long silence, perhaps two seconds, but it felt like a whole afternoon. Somebody coughed. Fiona smiled politely and went on to the next point.

Kenji's face went hot. He spent the rest of the meeting looking at his notebook.

Afterwards, in the kitchen, his colleague Dev found him making tea. "Hey," Dev said. "That was a good joke."

"Nobody laughed."

"That's because Fiona said 'blue' and nobody was expecting you to speak. We were still laughing at the client. Your timing was off, not your joke." Dev grinned. "Also, it's a very old joke. My dad tells that joke."

"Is that bad?"

"It's terrible," said Dev. "That's what makes it good."

Kenji thought about this all week. On Friday, he made a decision. He printed a small card and stuck it on his computer screen. It said: Kenji's Joke Timetable. Monday: no jokes. Tuesday: one joke, before lunch. Wednesday: emergency jokes only.

Within an hour, three people had stopped by his desk to read it. Someone added a line at the bottom: Thursday: Dev's dad's jokes. By the afternoon, the card had appeared in the group chat, next to the cats in hats.

The next Monday, Fiona started the meeting by looking at Kenji. "Before we begin," she said, "is this an approved joke day?"

"No," said Kenji seriously. "Jokes are on Tuesday."

Everyone laughed. This time, he had got the timing exactly right.`,
  },
  {
    ...DEFAULTS,
    id: "en-l6-the-woman-outside-the-frame", level: 6, createdAt: 260_014,
    title: "The Woman Outside the Frame",
    blurb: "A familiar photograph unsettles a small museum's account of a local photographer.",
    topics: ["history", "arts", "family"],
    body: `At the centre of the exhibition was a photograph of Market Street under snow. A horse stood outside the bakery, and a woman leaned from an upstairs window. The label credited Arthur Bell, a local photographer whose grandson had donated a box of glass negatives to the museum.

Jo had written that label herself. She was pleased with its short account of Bell's career until a visitor in a purple coat asked why the museum was certain he had taken the picture.

"It was in his collection," Jo explained.

"That doesn't mean he was behind the camera," the visitor said. She introduced herself as Bell's great-granddaughter, Frances. According to Frances's mother, Bell's sister Rose had worked in the studio for years. The family called her an assistant, although nobody seemed able to explain what she assisted with.

Jo had twenty minutes before a school group arrived. She suggested that Frances leave an email address. Frances did, but her expression made the suggestion feel like a polite way of ending the conversation.

That evening, Jo checked the donation records. They described the negatives as coming from Bell's studio, not as photographs taken personally by Bell. Jo had turned one statement into the other while shortening the label. She had no evidence that Rose took the street photograph. She also had less evidence for Arthur than she had assumed.

Frances sent copies of two family letters. One mentioned Rose taking pictures while her brother was away. Neither identified the snowy street. A newspaper advertisement listed only Arthur's name, but that proved who advertised the business, not who operated the camera on every occasion.

Jo told the museum director they needed to change the label. The director agreed to correct the unsupported claim, but questioned Jo's first replacement: "Photograph by Arthur or Rose Bell." What about another employee? What about a negative bought from elsewhere? Naming two possibilities could make them sound like the only ones.

They settled on "Market Street under snow. From the Bell studio collection; individual photographer unknown." A longer note explained the evidence about Rose's work without claiming this particular image as hers.

Frances was disappointed. She had hoped to see her great-great-aunt's name directly beneath the photograph. Jo understood the wish, but explained why uncertainty could not be repaired with a more appealing guess. She invited Frances to help examine the remaining family papers, if she wanted to.

A month later, Frances returned with a small notebook and a very large envelope. They booked a table in the study room. Before sitting down, she stopped beside the photograph and read the new label.

"At least," she said, "you've made room for the question."

Jo fetched two pencils. They still had several hundred photographs to look through, and the handwriting on the envelopes was difficult.`,
  },
  {
    ...DEFAULTS,
    id: "en-l6-after-my-last-night-shift", level: 6, createdAt: 260_015,
    title: "After My Last Night Shift",
    blurb: "A bakery worker writes to the colleague who will miss her least convenient habits.",
    topics: ["letters", "work", "food"],
    body: `Dear Sal,

I woke at two this morning and reached for my work trousers before remembering that I don't need them anymore. After twelve years of night shifts, my body hasn't read the retirement card. The trousers are still on the chair, and I suspect they'll stay there for a while.

Thank you for the party. I know you were responsible for the cake because nobody else would put "Enjoy your lie-ins" across something shaped like an alarm clock. I took the clock face home. My grandson ate the number seven and then asked why a bakery worker needed a cake from another bakery. I told him I deserved a night off.

What I remember most about our shifts is the hour before the delivery drivers arrive. Outside, the streets are quiet, but inside we're trying to finish everything at once. You always say you like that hour. I used to think you were pretending. Then I noticed you humming whenever the first trays went out, and realised you probably meant it.

I'll miss the journeys home more than the journeys in. At six, the city seems to belong to people who are about to do something. Shop shutters go up, buses fill, and the newspaper seller has an opinion about the weather before anyone asks. I'd be passing through all of it with a whole working day already behind me.

I won't miss explaining that an afternoon phone call can wake someone who has worked all night. My sister never quite accepted this. She used to say, "But it's three o'clock!" as if I had forgotten to look outside. Now I'll have to find another reason for not answering her calls immediately.

There are a few things I meant to tell you before leaving. The notebook of customer requests is in the office drawer, not the cupboard where we used to keep it. I moved it last week and forgot to update the note. Also, the radio behind the flour shelf is mine. You can keep it if you want it. It only receives one station clearly, which has saved us years of arguments.

Please don't agree to cover every extra shift just because I'm gone. The manager needs a proper replacement, and you need the days off you've already booked. I enjoyed working with you, but I don't want my retirement to mean you never get to see your garden.

Come for lunch next month when your rota allows it. Bring no bread. I intend to buy some from a shop, complain about the price, and eat it without checking the shape of every loaf.

Love,
Jean`,
  },
  {
    ...DEFAULTS,
    id: "en-l6-a-meeting-with-an-ending", level: 6, createdAt: 260_016,
    title: "A Meeting with an Ending",
    blurb: "The neighbours have argued about the garden for months. A nine-year-old has had enough.",
    topics: ["news", "humor", "nature"],
    body: `The residents' meeting at Elm Court had been going on for an hour and forty minutes, and nobody had agreed on anything.

The question was simple. There was a small piece of grass behind the building, and the landlord had given the residents three hundred pounds to improve it. What should they do with it?

Mr Patel from number four wanted vegetable beds. "We could grow our own tomatoes," he said, for the sixth time.

Mrs Gordon from number one wanted benches. "Some of us are eighty-two and would like to sit down," she said, also for the sixth time.

The young couple from number seven wanted a barbecue area. The man from number nine, who had arrived late, wanted to know why nobody had fixed the front door. He was told that this was not on the agenda. He said that it should be. Somebody else said that the agenda was the problem.

In the corner, Amara Okafor, aged nine, was sitting on the floor with her colouring book. Her mother had brought her because there was nobody at home to watch her. Amara had finished colouring three dragons and a castle. Now she was listening.

"What if," said Mr Patel, "we had vegetable beds with a bench next to them?"

"Then there's no room for the barbecue," said the young couple.

"Barbecues attract rats," said Mrs Gordon.

"Tomatoes attract rats," said the man from number nine, who was still annoyed about the door.

Amara stood up. "Excuse me," she said loudly.

Everyone turned around. Her mother looked worried.

"At school," Amara said, "when we can't decide, we each get one vote and you can't talk while people are voting. Then you do what most people want. And if you lose, you're not allowed to be sad for more than one day."

The room was silent. Then Mrs Gordon laughed. "Well," she said. "That's more organised than this meeting."

They voted with pieces of paper in a biscuit tin. Amara counted them. Benches won by one vote, but Amara pointed out that three hundred pounds could buy two benches and one vegetable bed, if Mr Patel didn't mind a small one. Mr Patel said he didn't mind at all. The young couple said they could bring a portable barbecue to the benches in summer.

"And the door?" asked the man from number nine.

"Next meeting," said Amara. "I'll be the chair."

The meeting ended after one hour and fifty-two minutes. It was the shortest one in the building's history.`,
  },
  {
    ...DEFAULTS,
    id: "en-l6-why-the-street-stays-warm", level: 6, createdAt: 260_017,
    title: "The Hottest Day of the Year",
    blurb: "In a heat wave, Omar keeps checking on his neighbour. She keeps telling him to go away.",
    topics: ["weather", "health", "daily-life"],
    body: `On the hottest day of the year, the news said it was thirty-eight degrees, and Omar's small flat felt even hotter. He had a fan, but it only moved the hot air from one side of the room to the other.

At lunchtime, he thought about Mrs Kowalski.

She lived alone across the hall, in a flat that faced the sun all afternoon. She was eighty-six and very independent. When Omar had once offered to carry her shopping, she had told him she had carried her own shopping since 1958 and did not plan to stop now.

He knocked on her door anyway.

"What?" she called.

"It's Omar. I just wanted to check that you're okay. It's really hot today."

The door opened. Mrs Kowalski was wearing a thick cardigan. Behind her, every window was closed.

"I am fine," she said. "I have lived through hotter summers than this."

"Could you maybe open a window?"

"Then the heat comes in," she said, and closed the door.

Omar went back to his flat and worried. He searched online for advice. Older people, it said, often do not feel thirsty, and they may not notice when they are getting too hot. It said to check on them often.

At three o'clock, he knocked again. This time he brought a bottle of cold water.

"You again," said Mrs Kowalski. Her face was red, and she was holding on to the door frame.

"I brought you some water. It's from the fridge."

She looked at the bottle for a long moment. "Perhaps," she said, "one glass."

He waited while she drank it. Then she drank another one. Then she sat down suddenly in the chair by the door.

"I feel a little strange," she admitted.

Omar did not argue. He helped her take off the cardigan, wet a towel with cold water and put it on her neck. He closed her curtains against the sun and moved his fan into her living room. Then he called the doctor's number on her fridge. The nurse said to keep her cool, keep her drinking and call an ambulance if she became confused.

She did not become confused. She became annoyed, which Omar decided was a good sign.

"You are very bossy for a young man," she said at six o'clock, after her fourth glass of water.

"You are very stubborn for an old lady," he replied.

She laughed for the first time. "My husband used to say that."

The heat wave lasted five more days. Every afternoon, Omar knocked on her door, and every afternoon she said, "You again." But by the third day, the windows were open, the curtains were closed, and there were two glasses waiting on the table.`,
  },
  {
    ...DEFAULTS,
    id: "en-l6-the-away-supporter", level: 6, createdAt: 260_018,
    title: "The Away Supporter",
    blurb: "A football fan recognises the voice complaining beside her in the stands.",
    topics: ["sports", "family", "humor"],
    body: `Leah had promised not to talk about work on Saturday. She put her office phone in a drawer, found her blue scarf, and took the early train to watch Riverside play North Town. It was the first match she had attended alone, and she intended to shout as much as she liked.

Her seat was beside an older man who had folded a red scarf into his coat pocket. North Town's colour. When she glanced at it, he put a finger to his lips. "My daughter's idea," he said. "She bought the tickets before asking which end I wanted."

Leah smiled politely and opened her programme. Then the man complained about the small print, and she recognised his voice. He was Mr Harris, the customer who had spent forty minutes on the phone with her on Friday disputing a delivery charge. She worked for the company that supplied his restaurant.

He hadn't recognised her. To him, she was simply a stranger in a blue scarf. Leah considered telling him, but the teams were coming onto the pitch and she had promised herself a day without work. She folded the programme and faced the field.

For twenty minutes, they discussed the game without difficulty. Harris knew the players on both sides and remembered matches from before Leah was born. He said Riverside's young goalkeeper looked nervous. Leah defended him, then watched him drop a simple ball. Harris was kind enough not to comment.

At half-time, a woman arrived carrying tea and two pies. "Dad, did you get the delivery sorted?" she asked. "You've been talking about nothing else all week."

Leah stared at the far end of the pitch. Harris said somebody at the office had finally agreed to investigate. "Probably a computer error," he added. "The woman was quite patient, actually. I wasn't in a pleasant mood."

"That was me," Leah said before she could decide whether it was wise.

For a moment, neither of them moved. His daughter looked from one face to the other, then held out a pie. "I think you've earned his."

Harris apologised for interrupting her afternoon. Leah said she couldn't give him an update at a football match, especially with her phone at home. He looked relieved. He didn't want another update; he wanted to know whether he had been rude. She said he had been frustrated, and left it there.

In the second half, North Town scored twice. Harris made an obvious effort not to celebrate too loudly, which irritated Leah more than cheering would have. She told him so. He laughed and stopped pretending.

On Monday, Leah found the delivery problem: their company had entered the wrong order size. She called to explain the refund. Harris thanked her, then asked whether she thought the goalkeeper would recover his confidence. She said she hoped so, but declined to investigate that as well.`,
  },
  {
    ...DEFAULTS,
    id: "en-l6-what-the-free-chair-cost", level: 6, createdAt: 260_019,
    title: "What the Free Chair Cost",
    blurb: "A free piece of furniture prompts an argument about money, time, and value.",
    topics: ["shopping", "daily-life", "feelings"],
    body: `The chair in my living room was free. I mention this whenever somebody admires it, although my brother says the claim needs a footnote. I borrowed his van to collect it, bought him lunch, and spent a Saturday cleaning it. According to him, a free chair that requires a van and a Saturday is simply a chair with a confusing price.

He has a point. The number on a label tells us how much money changes hands for an object. It doesn't describe every cost involved in obtaining and using it. A cheap table may need expensive transport. A printer may be affordable until it needs more ink. A free cupboard can become a problem if there is nowhere to put it.

Time matters too, although it is harder to compare with money. Collecting the chair meant giving up a walk I had planned with a friend. That doesn't mean I should multiply every hour by my working wage. I wasn't choosing between collecting furniture and earning extra pay. I was choosing between two ways of spending a day, and one of them involved carrying something heavy downstairs.

My brother's calculation also leaves out what I enjoyed. I liked meeting the woman who gave away the chair. She was moving into a smaller flat and wanted it to be used. I enjoyed cleaning the wooden arms and finding that the marks came off more easily than expected. Those hours were work, but they weren't all a loss.

The awkward part is separating pleasure from the desire to defend a decision. Once I had carried the chair home, I wanted it to have been a sensible choice. I became unusually interested in the price of similar chairs in shops. A high price made me feel clever, even though I had no intention of buying another one.

There is a practical way to think about the next free offer before accepting it. I can ask where it will go, how it will get there, what condition it is in, and whether I would want it without the word free attached. These questions do not produce a perfect answer. They do make an overflowing hallway less likely.

I still like the chair. It fits beside the window, and I sit there most evenings. My brother has stopped correcting me when I describe it as free, partly because I now tell the rest of the story without being asked.

Last week, he sent me a photograph of a free dining table advertised nearby. I asked whether he wanted to borrow anything. "Just your opinion," he replied. We discussed the staircase before discussing the table.`,
  },
  {
    ...DEFAULTS,
    id: "en-l5-the-turkey-plan", level: 5, createdAt: 260_020,
    title: "The Turkey Plan",
    blurb: "Rachel is hosting Thanksgiving for the first time. The turkey is still frozen solid.",
    topics: ["culture", "food", "family"],
    body: `Rachel had never cooked a turkey before, but she had made a plan. The plan was on her fridge, written in three colours, and it began on Monday.

Monday: buy turkey. Tuesday: buy everything else. Wednesday: make the pies. Thursday: Thanksgiving dinner for eleven people, including her mother-in-law, who had cooked the family turkey for thirty-five years and was not sure about this new arrangement.

The plan had one small mistake. Rachel had forgotten that a frozen turkey needs several days to defrost in the fridge. She remembered this on Thursday morning at seven o'clock, when she took the bird out and knocked on it. It sounded like a door.

"Okay," she said to herself. "Don't panic."

She panicked. Then she called her sister.

"Put it in cold water," her sister said. "Change the water every thirty minutes. That's what I did one year."

"How long does that take?"

"For a bird that size? About ten hours."

Dinner was at four. Rachel looked at the clock and did the maths. It did not work.

At eight o'clock, there was a knock on the door. It was her neighbour, Mr Delgado, holding a newspaper. He looked at her face and then at the turkey in the sink. "Ah," he said. "A frozen bird."

"Is it that obvious?"

"I have seen this face before. On my own wife, in 1994." He thought for a moment. "How about this? You cut it into pieces. Pieces defrost faster and cook faster. My brother has a very good knife."

By nine o'clock, Mr Delgado's brother had arrived with the knife. By ten, the turkey was in eight pieces in eight bowls of cold water. By one o'clock, the pieces were in the oven. The kitchen smelled wonderful.

At four, the family arrived. Her mother-in-law walked straight into the kitchen and looked at the trays. "Where's the turkey?" she asked.

"This is the turkey," Rachel said. "It's a modern turkey."

Her mother-in-law tasted a piece. She was quiet for a long time. Then she said, "It's juicier than mine."

It was the best thing Rachel had ever heard.

There were thirteen people at the table that evening, not eleven, because Rachel invited Mr Delgado and his brother. When everyone said what they were thankful for, Rachel said, "Neighbours with knives." Everyone laughed except her mother-in-law, who asked Mr Delgado for his phone number, in case of emergencies next year.`,
  },
  {
    ...DEFAULTS,
    id: "en-l6-the-brave-patient", level: 6, createdAt: 260_021,
    title: "The Brave Patient",
    blurb: "Ben hasn't been to the dentist in nine years. His seven-year-old daughter decides to help.",
    topics: ["health", "family", "humor"],
    body: `Ben Carter was thirty-nine years old, two metres tall and a firefighter. He had carried people out of burning buildings. He had once rescued a horse from a frozen lake. He had not been to the dentist in nine years.

"It's not that I'm scared," he told his wife, Lauren. "I'm just busy."

"You've been busy for nine years?"

"It's a very busy job."

Then, one evening, he bit into an apple and a sharp pain went through his whole face. He made a noise that frightened the dog.

Lauren made the appointment that night. "Thursday at four," she said. "I'll be at work, so you're taking Poppy with you. She has to go to the dentist anyway. It's just a check-up."

Poppy was seven. She loved the dentist. She liked the chair that went up and down, the stickers at the end and the fish tank in the waiting room. When she heard that her father was coming too, she was delighted.

"I'll show you everything," she said. "You'll love it."

On Thursday, Ben sat in the waiting room with his knee going up and down. Poppy held his hand. "First," she explained, "they call your name. Then you sit in the chair. It's very comfortable. Then they look in your mouth with a little mirror. It doesn't hurt. You just have to keep your mouth open, even if you want to talk."

"What if I want to leave?"

"You raise your hand," said Poppy. "But nobody does that, because it's not scary."

Poppy went first. She came out four minutes later with a perfect report and a sticker of a smiling tooth. Then it was Ben's turn.

"I'm coming too," Poppy announced, and nobody stopped her.

The dentist, a calm woman called Dr Shah, looked at Ben's teeth for a long time. "Well," she said, "there's a small problem with one tooth. We can fix it today if you like. It'll take about twenty minutes."

Ben's face went white. Poppy squeezed his hand. "You can do it, Daddy," she said. "You rescue horses."

He did it. Poppy stood next to the chair the whole time and gave him a running report. "She's using the little machine now. It's noisy but it's fine. You're doing so well. Keep your mouth open. Don't talk."

When it was over, Dr Shah gave Ben a sticker. It said I Was Brave Today. He tried to say no, but Poppy put it on his shirt herself.

That evening, Lauren came home and found her husband asleep on the sofa with the sticker still on his chest. "How did it go?" she asked Poppy.

"He was very brave," said Poppy seriously. "But next time, I think he should come every six months, like a normal person."`,
  },
];

export const EN_INTERMEDIATE_TEXTS: LibraryText[] = INTERMEDIATE_DRAFTS.map(({ topics: _topics, ...text }) => text);
export const EN_INTERMEDIATE_TOPICS: Record<string, string[]> = Object.fromEntries(
  INTERMEDIATE_DRAFTS.map((text) => [text.id, text.topics]),
);
