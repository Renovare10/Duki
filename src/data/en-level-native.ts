import type { LibraryText } from "../types";

/** Original adult fiction and essays; English levels are editorial targets. */
export const EN_NATIVE_TOPICS: Record<string, string[]> = {
  "en-l9-the-estimate": ["literature", "work", "family"],
  "en-l9-in-praise-of-the-spare-room": ["family", "humor", "daily-life"],
  "en-l9-the-away-supporters": ["sports", "literature", "family"],
  "en-l9-the-quiet-carriage": ["travel", "literature", "humor"],
  "en-l9-against-the-perfect-recipe": ["food", "science", "humor"],
  "en-l9-the-last-slide": ["work", "literature", "science"],
  "en-l9-a-garden-without-an-audience": ["health", "science", "humor"],
  "en-l9-leila-goes-on": ["arts", "literature", "feelings"],
  "en-l10-the-minutes": ["literature", "news", "nature"],
  "en-l10-the-right-to-be-unremarkable": ["science", "humor", "health"],
  "en-l10-a-small-correction": ["literature", "history", "family"],
  "en-l10-what-the-translation-leaves-open": ["family", "culture", "feelings"],
  "en-l10-the-viewing": ["literature", "arts", "work"],
  "en-l10-the-price-of-an-empty-chair": ["work", "family", "feelings"],
  "en-l10-in-the-interests-of-clarity": ["literature", "letters", "humor"],
  "en-l10-the-group-chat": ["family", "culture", "humor"],
  "en-l9-the-side-hustle": ["shopping", "work", "science"],
};

export const EN_NATIVE_TEXTS: LibraryText[] = [
  {
    id: "en-l9-the-estimate", lang: "en", level: 9,
    title: "The Estimate",
    blurb: "A builder prices a repair for the teacher who once wrote him off.",
    kind: "sample", category: "graded", featured: false,
    createdAt: 280_000, readAt: null, bookmark: null,
    source: "Original (Duki) · AI-drafted",
    body: `The first thing Daniel noticed was that Mr Vale had painted over the hinges. They were brass, or had been, and now wore so many coats of white that the cupboard door could open only halfway. The old man stood behind him in the kitchen, explaining that the trouble had started with the rain. People generally blamed the rain. Daniel had learned to wait until he could see the pipe.

"You were at St Martin's," Mr Vale said.

Daniel put his tool bag on a newspaper. "For a while."

"I thought I recognised you. Your brother was the runner."

His brother had been the runner, the scholarship boy, the one whose name teachers remembered without consulting a register. Daniel had spent much of his school life being introduced as a relation. He knelt and shone a torch into the cupboard. Water had darkened the back panel and raised the edges of the cheap floor covering. Behind it, a slow drop gathered on a joint.

Mr Vale had taught him English when he was fourteen. Daniel remembered the room's high windows and the smell of wet blazers steaming on radiators. He remembered, more distinctly, an essay returned with a remark in green ink: You have mistaken an anecdote for an argument. The essay had been about his father losing his job. At fourteen, Daniel had assumed that anything sufficiently painful must also be persuasive.

He had carried that sentence around for years. Eventually it became useful. Customers told him stories about previous builders, and he asked for photographs. His own son protested that everyone else was allowed a phone in bed, and Daniel asked which people, exactly. Still, usefulness was not the same as gratitude.

"Can it be saved?" Mr Vale asked.

"The cupboard? Probably. I'll need to take the back out."

"My daughter says I should replace the whole kitchen."

Daniel glanced at the worktop, the chipped handles, the little square of cork on which a kettle stood. Replacing the kitchen would cost more than his van. He could have said so. Instead he asked where the stopcock was, and Mr Vale led him into the hall with the anxious hospitality of someone who had already apologised for the house twice.

The old man walked slowly, one hand hovering near the wall. On the hall table lay a stack of library books and an envelope addressed in a large, determined hand. There were no photographs of a wife. Daniel caught himself looking for them and disliked the small investigation he had begun without permission.

After shutting off the water, he returned to the kitchen. The panel came away in soft pieces. The pipe behind it had been fitted badly, though not recently; somebody had made a short length reach a little farther than it should. He photographed the joint before touching it. When he turned, Mr Vale was examining the scraps on the floor.

"I suppose this is what happens when you leave things."

"Sometimes it happens when somebody does a bad job."

The reply came out sharper than Daniel intended. Mr Vale nodded as though accepting a correction in class.

Over tea, Daniel wrote the estimate. He could repair the pipe that afternoon, but the cupboard needed time to dry before a new back went in. He priced two visits, materials, and the awkward cutting required around the existing fittings. Then he sat looking at the labour charge. It was reasonable. He knew it was reasonable because he had calculated it rather than guessed.

"Still writing?" Mr Vale asked.

Daniel covered the figure with his hand, a ridiculous reflex. "An estimate takes a minute."

"No, I meant stories. You used to write them."

He looked up. Mr Vale stirred his tea although he had put nothing in it.

"I don't remember doing that."

"There was one about a boy collecting lost golf balls. Very funny. The headmaster objected to the language. I told him the language was the point."

Daniel remembered the golf balls now. He had sold them back to the club until a groundsman caught him. In the story, he had made the groundsman fall into a pond. He had forgotten the story's existence while preserving, in perfect green, the sentence about his father.

Mr Vale smiled. "You had an ear."

Daniel wanted to mention the essay. He could have repeated the comment exactly, supplied the date, described the bus ride home. For a moment he saw how easily the afternoon might become an opportunity to present evidence against a man who could no longer crouch to inspect his own plumbing. The evidence was real. So was the eagerness with which he had assembled it.

"Mostly I write invoices," he said.

"They can be difficult to follow too."

Daniel laughed before he could decide whether to.

He uncovered the estimate and slid it across the table. Mr Vale reached for his glasses. Daniel explained each item, including why he would not enclose damp timber behind a fresh panel. He did not offer a discount, although part of him wanted the generosity to be noticed. Mr Vale did not ask for one.

When the pipe was fixed, they stood together while Daniel turned the water back on. The joint stayed dry. He left the cupboard open and wrote the date of his return on the back of a business card. In the van, he called his son, who was waiting outside football practice.

"Five minutes," Daniel said. "And remind me to look at that thing you've been writing."

"It's not finished."

"I know. I can look at something that isn't finished."

He put the phone down, then took the estimate from the passenger seat and checked that he had included the second visit. He had. He filed his copy, started the engine, and pulled out carefully past Mr Vale's narrow gate.`,
  },
  {
    id: "en-l9-in-praise-of-the-spare-room", lang: "en", level: 9,
    title: "The Spare Room",
    blurb: "Tom wants a home gym. Priya wants an office. Then her mother says she's coming to stay.",
    kind: "sample", category: "graded", featured: false,
    createdAt: 280_001, readAt: null, bookmark: null,
    source: "Original (Duki) · AI-drafted",
    body: `When Tom and Priya bought their first house, the estate agent described the third bedroom as "a flexible space." It was two and a half metres by three, with a sloping ceiling and a window that looked directly into the neighbour's bathroom. It was, by any honest standard, a cupboard with ambitions. Within a week of moving in, it had also become the most contested territory in their marriage.

Tom wanted a home gym. He had been talking about it for years, in the vague, aspirational way that some people talk about learning Italian. Now that he finally had the space, he could see it clearly: a rowing machine, a rack of weights, perhaps a mirror on the wall, although he admitted the mirror was negotiable. He showed Priya videos of men in garages lifting heavy objects with expressions of profound inner peace.

Priya wanted an office. She had worked from home three days a week since the pandemic, first at the kitchen table, then on the sofa and, for one difficult month in their old flat, sitting on the edge of the bath with her laptop on the closed toilet seat because it was the only room with a door that locked. She wanted a desk, a proper chair, a shelf for her files and, above all, a door she could close on the rest of the world.

They discussed it calmly. Then they discussed it less calmly. Tom pointed out that a gym would improve their health, which was an investment in their future. Priya pointed out that her job paid most of the mortgage, which was an investment in their present. Tom suggested that she could work in the gym. Priya suggested that he could exercise in the garden, which was nine square metres of mud and a broken trampoline left by the previous owners.

For three months, the room remained empty except for some unpacked boxes, a broken lamp and an exercise bike that Tom had bought online "as a first step" and that Priya used, increasingly, to hang her washing.

Then, on a Sunday evening in March, Priya's mother called.

Mrs Sharma lived alone in Leicester, a two-hour drive away. She was seventy-four, fiercely independent and recently retired from her job as the head of a large primary school, where she had been, according to local legend, the only person the inspectors were afraid of. She was calling, she explained, because the builders were finally replacing her kitchen and bathroom, and the work would take six weeks.

"Six weeks?" said Priya, putting the phone on speaker.

"Perhaps seven," said Mrs Sharma. "You know what builders are like. I'll be no trouble. I just need a small room."

Tom and Priya looked at each other across the kitchen. For the first time in three months, they were in complete agreement.

The next weekend, they emptied the spare room together. Tom took the exercise bike to the garage. Priya moved the boxes into the loft. They bought a small single bed, a bedside table and a lamp, and Tom spent an entire Saturday painting the walls a colour called Gentle Morning, which was the colour of weak tea. Priya put a vase of daffodils on the windowsill and hung a curtain over the window that looked into the neighbour's bathroom.

Mrs Sharma arrived with two suitcases, a box of cooking pots and a laminated timetable.

Within three days, she had reorganised the kitchen cupboards. Within a week, she had introduced a system for recycling that involved four colour-coded bags and a chart on the fridge. She woke at half past five every morning, did yoga in the living room and had breakfast ready by seven. She cooked dinner every evening, whether or not anyone was hungry. Tom, who had previously lived mainly on toast, gained two kilograms and a deep respect for lentils.

She also, it turned out, had opinions about the spare room.

"It's a lovely room," she said on her second Sunday, over a lunch large enough for eight people. "But it's wasted as a bedroom. You're not going to have guests very often. You should make it into an office for Priya."

Priya looked at Tom with an expression of pure triumph.

"And Tom," continued Mrs Sharma, without pausing, "should stop talking about a gym. Exercise is free. You walk to the station. You take the stairs. When I was your age, we didn't need a machine to tell us we were tired."

Tom opened his mouth to argue and then closed it again. One did not argue with Mrs Sharma. Generations of nine-year-olds had learned this.

Mrs Sharma's kitchen took eight weeks in the end, not six. By the time she left, the house was cleaner and more organised than it had ever been, and both Tom and Priya had to admit, a little reluctantly, that they would miss her. She had taught Tom to make three kinds of curry and taught Priya, at thirty-six, to fold a fitted sheet.

On the day she left, she hugged them both and handed Priya an envelope. Inside was a cheque and a note in her neat, headteacher's handwriting. It said: For a desk and a good chair. A woman needs a door she can close. Tom gets the garage.

Priya's office is now finished. It has a desk, a proper chair, a shelf for her files and, above all, a door. Tom has a rowing machine in the garage, next to the exercise bike, which he uses three times a week. Mrs Sharma has made it clear that she intends to visit every Christmas, and that she expects the single bed to remain in the corner of the office for that purpose.

It does. Priya says it is useful for thinking. Tom says it is a reminder that a flexible space, in the end, belongs to whoever is most organised.`,
  },
  {
    id: "en-l9-the-away-supporters", lang: "en", level: 9,
    title: "The Away Supporters",
    blurb: "A father and daughter travel to a match neither expects to enjoy.",
    kind: "sample", category: "graded", featured: false,
    createdAt: 280_002, readAt: null, bookmark: null,
    source: "Original (Duki) · AI-drafted",
    body: `Her father had bought the tickets before the operation. He told Nina this twice, as though the date of purchase established that he had not deliberately arranged a test of her loyalty. They were away to Westbridge, three hours by train, and the forecast was rain. Nina hadn't watched a match in seven years. She had been very happy with that arrangement.

At the station he wore his old blue scarf over a coat she had never seen. The coat was too large. Either he had bought it in the wrong size or he had become smaller since the last time she had paid attention. When she offered to carry his bag, he said it contained nothing heavy, which was not quite the answer to her question.

They found their seats opposite a boy eating crisps with the concentration of someone handling dangerous chemicals. Her father consulted the team sheet on his phone. He enlarged it, shrank it, enlarged it again.

"They'll play Reeves on the left," he said.

"Is that bad?"

He looked at her with pleasure. Here was a question on which he could be fully authoritative. By the time they reached the first stop, she knew about Reeves's knee, his contract, and the inexplicable optimism of the manager. She had missed this, she realised, though she had not missed football. In recent months her father had spoken chiefly about medication, and she about whether he was taking it.

When her parents separated, Nina had stopped going to matches. She was seventeen and suspected every invitation of concealing an appeal to take sides. Her father had wanted their Saturday routine to survive unchanged. Her mother had said it was entirely up to her, in a voice which made freedom sound like a trap. Nina chose a Saturday job at a bakery and acquired a defensible reason to disappoint everyone.

Now she worked in an office where people said they had no bandwidth when they meant they were tired. She had taken Friday off and was carrying a folder of papers she intended to read on the journey back. Her father noticed the folder but said nothing. She noticed him noticing it.

At Westbridge they walked with the visiting supporters towards the ground. The streets narrowed, and the crowd moved in uneven bursts. Her father stopped outside a hardware shop and pretended to inspect a display of padlocks. Nina stood beside him. A little farther on, a steward directed them to a quieter entrance, where nobody made a ceremony of the extra time he needed.

Their seats were high enough to command an excellent view of the wind. Nina had forgotten the peculiar discomfort of watching winter sport: the cold feet, the hot face, the impossibility of choosing the right moment to remove a glove. Beside her, a woman in a knitted hat was arguing with a radio held to one ear. Everyone seemed to know something the manager did not.

The home side scored after eleven minutes. Her father delivered a detailed account of the defensive error, then fell silent. Nina looked at him. He was leaning forward, elbows on his knees, watching with such attention that she couldn't tell whether he was miserable or perfectly content.

At half-time she went for tea. When she returned, the woman with the radio had moved one seat closer and was showing him a photograph. Nina paused at the end of the row, balancing the cups.

"Her granddaughter," he explained. "Goalkeeper."

"Terrible position," the woman said proudly. "Everyone remembers your mistakes."

They conceded again. The rain arrived sideways, reaching them despite the roof, and a man behind Nina began a lengthy comparison between the current squad and a collection of household appliances. She laughed. Her father turned, surprised, and then laughed too, an abrupt wheeze that frightened her until he waved away her concern.

With fifteen minutes left, their striker missed an open goal. Nina stood involuntarily and made a noise she would later deny making. Her father put a hand on her sleeve to steady her as people rose around them. For the rest of the match she stayed forward in her seat. She could see the pass before it was made now; she remembered how to wait for a player to arrive in the space.

They lost two-nil. On the way out, the woman with the radio said, "See you next time," with the calm certainty of someone who had survived worse Saturdays. Nina's father answered that she probably would. He didn't glance towards Nina to include her in the promise.

Their train home was delayed. In the station café he admitted that the walk had been harder than he expected. She moved his tea within reach and asked whether he wanted her to find a taxi for the other end. He said yes. Neither of them apologised.

"You can read your papers," he said, once they were on the train.

"I know."

For a while they watched the black window reflecting the carriage. Then he asked about her work, and she told him about a colleague who kept replying to messages meant for someone else. It was a long, inconsequential story. He asked enough questions to make it longer.

At their stop she took his bag before he could object. He let her. Outside, while they waited for the taxi, he folded the blue scarf and put it carefully in his pocket. She could smell hot bread from the station bakery.`,
  },
  {
    id: "en-l9-the-quiet-carriage", lang: "en", level: 9,
    title: "The Quiet Carriage",
    blurb: "A passenger appoints himself guardian of the train's silence.",
    kind: "sample", category: "graded", featured: false,
    createdAt: 280_003, readAt: null, bookmark: null,
    source: "Original (Duki) · AI-drafted",
    body: `I had chosen the quiet carriage because I needed to rehearse a difficult conversation in my head. My partner called this worrying. I called it preparation, although I concede that preparation usually ends when the event begins, whereas I have been known to revise an argument several years after losing it.

The conversation concerned my retirement. My department wanted a date. I had offered a season, which my manager said was not sufficiently precise for payroll. Now I was on my way to see my daughter, who had opinions on the subject, and who would ask whether I had brought the papers she had emailed. I had brought them. They were underneath my newspaper, where I could avoid seeing them without technically having forgotten them.

At the first stop, a young man sat across the aisle. He had a laptop, two phones, and the alarming confidence of someone who expects a table socket to work. Before we had left the platform he was on a call, explaining that he was literally on the train. This was undeniable, but I resented being made part of the evidence.

I waited until he said, "Can you hear me?" for the third time. Then I pointed to the sign above the window.

"Quiet carriage," I said.

He glanced up, covered the phone, and apologised. Then he went into the vestibule. I felt a brief, clean satisfaction. A rule had been broken, a rule had been enforced, and nobody had needed a committee.

A woman two rows ahead opened a packet of something crisp. Each item required an excavation of the wrapper. I looked towards her, but there were limits to my jurisdiction. Across from her, a child drew on a tablet whose pen made a tiny click against the screen. A pair of headphones leaked a rhythm like a distant machine developing a fault. Silence, once you begin defending it, turns out to have a great many enemies.

The young man returned and worked without speaking. I attempted my retirement papers. They used the word flexibility several times, usually to describe an obligation on my part. After a paragraph about optional transitions, I found myself reading the same line for the fourth time. The train entered a tunnel. My own phone rang.

It was my daughter. I silenced it at once, fumbling so badly that the device fell between my seat and the wall. The young man pretended not to notice. By the time I had retrieved it, she had called again. There was also a message: Please answer. Nothing awful. Need to change plans.

I got up and went into the vestibule, carrying my phone in front of me like a permit. The automatic door refused to close until I moved my heel. Behind it, the carriage was bright and orderly. Out here there was a draught and a smell of warm metal.

"The plumber's here," my daughter said. "He was meant to come yesterday. Can you stay on to the next station? I'll meet you there."

I explained that I had a ticket to her station, not the next one. She said I could buy another. I explained that the train might not stop. She said she had checked. I heard, with some irritation, the tone I used myself when offering a solution to somebody determined to preserve a problem.

"Dad, are you still there?"

The signal broke. I moved towards the door and said, rather loudly, "Can you hear me?"

Through the glass I saw the young man look up. His expression did not change, which was worse than a smile.

When I returned, he pointed at the papers protruding from my newspaper. "Sorry, I think that's your name on the floor."

A page had slipped under the table. He reached it before I could. It contained an estimate of my income after work, printed in large type at my daughter's insistence. I took it from him with the embarrassment of having had a private number spoken aloud, although he hadn't said a word.

"Forms," he said sympathetically.

"Retirement."

"My mum's just done hers."

We spoke quietly, leaning across the aisle. His mother had worked in a dental surgery for thirty-two years and had immediately taken another job, part-time, at a garden centre. She liked knowing where she had to be on Tuesdays. I said that I understood this. He said he was a sound engineer travelling to a job interview, which explained the two phones but made his original offence seem professionally inexcusable.

The child ahead of us looked around. A finger went to her lips. We both stopped talking.

At the next station I helped the young man free his bag from a strap caught under the seat. He wished me luck with the forms. I wished him luck with the interview. He left, and for the remainder of the journey his empty seat seemed to make more room than it occupied.

My daughter was waiting on the platform beyond her usual stop, wearing slippers inside her boots. I showed her the additional ticket before she asked. Then, because I wanted to say it before we reached the car, I told her I was thinking of leaving work in April.

"This April?"

"Yes. A date in April. I'll work out which one."

She took my bag, and we went to find somewhere to have lunch while the plumber finished. I left the papers folded in my coat.`,
  },
  {
    id: "en-l9-against-the-perfect-recipe", lang: "en", level: 9,
    title: "The Recipe Video",
    blurb: "Kai's tiny cooking channel finally goes viral, but not because of his cooking.",
    kind: "sample", category: "graded", featured: false,
    createdAt: 280_004, readAt: null, bookmark: null,
    source: "Original (Duki) · AI-drafted",
    body: `Kai Nakamura had been posting cooking videos for two years, and in that time he had acquired three hundred and twelve followers, roughly half of whom he suspected were his relatives. His mother watched every video and left the same comment underneath: Very nice. Eat more vegetables. His uncle in Osaka left long, detailed criticisms of his knife technique. A man in Ohio, whom Kai had never met, left a thumbs-up on every single post within four minutes of its release, which Kai found both touching and slightly alarming.

The videos were good. Kai knew they were good. He was a trained chef who had worked in two respectable restaurants before deciding that he preferred cooking at home to being shouted at in a kitchen. He filmed in his small flat with natural light from the window, explained each step clearly and never used music that was louder than the sizzling of the pan. His recipes were reliable. People who followed them ended up with exactly the food he had promised.

None of this seemed to matter. The cooking videos that attracted millions of viewers were not the careful ones. They were the ones in which glamorous people poured cheese from enormous heights, smashed things with hammers or made pasta from ingredients nobody could buy. Kai's friend Jade, who worked in social media marketing, watched his latest video and sighed.

"It's lovely," she said. "But nothing happens. You need a hook. A surprise. Something people will share."

"The surprise is that it tastes good," said Kai.

"That is not a surprise anyone films," said Jade.

So, with some reluctance, Kai decided to try something more ambitious. He would make a whole roast fish, Japanese style, salt-grilled and served with grated radish and a sharp citrus sauce. It was a beautiful dish, simple and dramatic, and he would film it in a single continuous shot, from raw fish to finished plate, without cuts. It would show skill. It would be honest. It would, he hoped, be impressive enough for Jade.

He spent a whole Saturday preparing. He bought a fine sea bream from the market. He cleaned the kitchen until it shone. He set up the camera on its tripod, adjusted the lighting three times and practised his introduction until he could say it without stumbling.

There was one thing he did not take into account, and that was Mochi.

Mochi was Kai's cat. She was large, orange and deeply uninterested in Kai's career. She spent most of her day asleep on the radiator, and Kai had assumed, on the basis of two years' experience, that she would remain there during filming.

The video began perfectly. Kai introduced the dish, explained the importance of salting the fish in advance and demonstrated how to score the skin so that it would not curl in the heat. He placed the fish on a wire rack on the counter, turned to the stove to heat the grill and said to the camera, "Now, while that's warming up, let's make the sauce."

Behind him, unseen, an orange shape rose slowly from the radiator.

For the next ninety seconds, while Kai chopped, squeezed and explained the balance of sour and salty flavours in a citrus dressing, the camera recorded something else entirely. Mochi crept along the counter with the concentration of a professional burglar. She paused when Kai paused. She froze when he turned his head slightly. She advanced when he resumed talking. At one point, Kai said, "The key here is patience," and Mochi, who was perhaps fifteen centimetres from the fish, appeared to look directly into the camera.

Then Kai said, "And now, the most important part," and turned around.

The rack was empty. On the floor, by the door, Mochi was dragging an entire sea bream, nearly as long as she was, towards the hallway. She looked back over her shoulder with an expression that could only be described as defiant.

What Kai said next was not suitable for a cooking channel. The camera recorded all of it, and the chase that followed, which went through the living room, over the sofa and under the bed, where Mochi remained, growling and holding the fish, for twenty minutes.

Kai did not intend to post the video. He sent it to Jade because he needed someone to share his suffering. Jade watched it four times, laughing so much she had to lie down, and then called him.

"You have to post this," she said.

"It's a disaster."

"It's a masterpiece," said Jade. "Post it exactly as it is. Don't cut anything."

He posted it at eleven that night, with the title Salt-Grilled Sea Bream (Attempt 1). By the morning, it had been viewed two hundred thousand times. By the end of the week, it had been seen by eleven million people. Newspapers wrote articles about it. A famous actor shared it with the comment, This cat is all of us. Thousands of people left comments, many of them asking for the recipe, which Kai thought was ironic, since nobody had seen the end of it.

His followers rose from three hundred and twelve to four hundred thousand in ten days. His mother commented, Very funny. Cat also needs vegetables. The man from Ohio left his usual thumbs-up, four minutes after release.

The following week, Kai posted Salt-Grilled Sea Bream (Attempt 2). This time, he cooked the dish from beginning to end, carefully and beautifully, while Mochi sat in the corner of the frame, on a chair, attached to it by a lead and wearing a small chef's hat. It was viewed three million times. Many people said it was the best fish they had ever cooked.

Kai still makes careful, honest videos. He still explains every step. But now, in every one, there is an orange cat somewhere in the background, and somewhere in the comments, thousands of viewers are watching her instead of the food.`,
  },
  {
    id: "en-l9-the-last-slide", lang: "en", level: 9,
    title: "The Last Slide",
    blurb: "A researcher finds a missing qualification in a presentation she helped prepare.",
    kind: "sample", category: "graded", featured: false,
    createdAt: 280_005, readAt: null, bookmark: null,
    source: "Original (Duki) · AI-drafted",
    body: `By nine that morning, the sentence had become a headline. At seven it had said that the new scheduling tool might reduce missed appointments under certain conditions. At eight it had said that it could reduce them. Now, on the screen behind the lectern, it said: Fewer Missed Appointments. Better Care. Priya stood at the back of the conference room holding a paper cup that had begun to soften along its seam.

She was not the person giving the presentation. That was Oliver, whose jacket fitted so well that even his haste looked planned. He had asked her to check the numbers on slide twelve. She had done so, late the previous evening, and sent back two corrections. The numbers were now correct. Their meaning had become less certain.

The study involved four clinics. Patients in two had received reminders using the new system; patients in the others had received the existing reminders. Attendance had improved more in the first pair, but those clinics had also extended their evening hours during the trial. Priya's report explained the difficulty of separating the effects. The presentation mentioned the evening hours in a small note. The headline didn't.

"You look worried," Oliver said, appearing beside her.

"The final claim is stronger than the report."

He looked at the screen. "It's a title, Priya. The explanation's in the talk."

"Is it?"

"It was when we practised."

She had missed the rehearsal because her daughter had a fever. He hadn't said this unkindly, but she heard it anyway. Around them, staff were arranging chairs into straighter lines. A tray of pastries went past, releasing a warm, buttery smell into the room's refrigerated air.

The audience would include the clinic managers and the foundation considering another year's funding. Nobody had asked Priya to lie. That was part of the trouble. She had encountered no moment at which she could point to a request and refuse it. The title had simply become shorter with every revision, losing qualifications as a suitcase loses spare clothing when someone discovers the baggage allowance.

She opened the slide deck on her laptop. Beneath the last chart she typed: Attendance improved; this trial cannot establish how much of the improvement came from the software. The sentence looked heavy beneath the clean blue columns. She could almost hear the audience losing interest.

Oliver watched her. "Can we not make it sound like the whole trial was pointless?"

"It wasn't pointless. It tells us what to test next."

"We need the money to test anything next."

There it was, said without menace or cynicism. Priya was paid from the same grant. The junior analyst she supervised had signed a lease on the assumption that the project would continue. An honest sentence did not suspend those facts. She hated the ease with which her private version of this argument had made her the only adult in the room.

"Put the evening-hours point back in the spoken part," she said. "And I'll take the questions about the design."

Oliver rubbed the bridge of his nose. "Fine. But don't tell them we learned nothing."

At ten, he began. He was good at this. He described the practical frustration of patients missing visits they had waited months to obtain. He showed how the tool allowed staff to move reminders without entering the same information twice. Priya recognised the interviews she had conducted, reduced to quotations that were fair, if unusually tidy. Then came the chart.

Oliver explained the comparison and mentioned the extended hours. He gave the qualification a full sentence. Priya felt relief, followed by an uncomfortable awareness that she had wanted him to fail to say it, so that her suspicion of him could remain uncomplicated.

The first question concerned cost. The next concerned whether the software could work with an older booking system. Then a clinic manager near the front raised her hand.

"At ours," she said, "people started answering because the messages finally had a number they could call back. Was that the same in the other clinics?"

Priya looked at her notes. It hadn't been. The callback number had changed in one of the trial clinics after a receptionist complained. Priya had logged the change but treated it as an implementation detail. Now it was suddenly a plausible explanation rather than an administrative footnote.

She went to the microphone. "We didn't keep that consistent. We should have. It means we have another difference to account for."

The manager nodded. She didn't look disappointed. "I'd like to know whether we need the whole system or just somebody who answers the phone."

There was a little laughter, including Oliver's. Priya answered that she would like to know too. She explained how they could compare those possibilities in a follow-up, while admitting that they couldn't retrieve the answer from the existing data simply by asking it more forcefully.

Afterwards the funding officer requested a revised proposal. There was no promise attached. Oliver shut his laptop and helped stack the chairs, his jacket folded over a table. Priya carried the discarded cups to a bin.

"The callback number," he said. "Was that in your report?"

"In the appendix. I didn't think it mattered enough."

He looked at her, then nodded. They stood for a moment among the chair stacks, both spared the burden of having been entirely right.

At her desk, Priya opened a new document. Before describing the next study, she wrote down who they needed to ask. The receptionist's name went first.`,
  },
  {
    id: "en-l9-a-garden-without-an-audience", lang: "en", level: 9,
    title: "Ten Thousand Steps",
    blurb: "Dev's doctor gives him a fitness watch and a target. Dev finds a creative way to cheat.",
    kind: "sample", category: "graded", featured: false,
    createdAt: 280_006, readAt: null, bookmark: null,
    source: "Original (Duki) · AI-drafted",
    body: `Dev Malhotra was forty-four years old when his doctor looked at his test results, took off her glasses and said, in the gentle voice that doctors use for bad news, "We need to talk about your lifestyle."

His blood pressure was high. His cholesterol was high. His weight had been creeping upwards for a decade, approximately a kilogram for every year he had spent behind a desk at the insurance company where he worked as an analyst. He drove to work, sat for nine hours, drove home and sat for four more. On a good day, according to the doctor's estimate, he walked perhaps two thousand steps, most of them between the car park and the coffee machine.

"I want you to aim for ten thousand steps a day," she said. "Every day. Start slowly if you need to, but build up." She handed him a leaflet with a photograph of a smiling elderly couple walking along a beach. "Come back in three months and we'll check again."

That evening, his teenage daughter, Anika, gave him a present: a black fitness watch. "It counts your steps," she explained, fastening it around his wrist. "It sends the numbers to an app. And I've connected it to my phone, so I can see your progress." She smiled sweetly. "Mum's connected too."

For the first week, Dev made a genuine effort. He parked at the far end of the car park. He took the stairs to the fourth floor, arriving breathless and sweating at his desk. He went for a walk at lunchtime, although it rained on four days out of five. He reached six thousand steps on Monday, seven thousand on Wednesday and, after an exhausting trip to a furniture shop on Saturday, nearly nine thousand. His family sent him messages full of hearts and encouraging emojis.

The second week was harder. There was a big project at work, and Dev had no time for lunchtime walks. It was dark when he left the office. On Tuesday, he managed four thousand steps. On Wednesday, three. That night, his wife looked at her phone during dinner and said, without looking up, "Three thousand one hundred and six. Interesting."

It was at this point that Dev made a decision that he would later describe as "a moment of weakness" and his daughter would describe as "fraud."

The family had a dog, a young spaniel called Biscuit, who had more energy than the rest of the household combined. Biscuit ran around the garden for hours every day. She chased pigeons, chased her own tail and chased the postman, on one occasion right into his van. On Thursday morning, before he left for work, Dev took off the fitness watch, wrapped it carefully around Biscuit's collar and went to the office.

The results were spectacular. By lunchtime, according to the app, he had walked fourteen thousand steps. By the evening, he had reached twenty-three thousand. His wife sent a message that said simply, Wow! Anika sent three exclamation marks and a picture of a trophy. Dev felt guilty for about four minutes, then less guilty, and then, when his manager praised his hard work on the project, almost entirely fine.

He did the same thing on Friday. And on Monday. By the end of the second week of his new method, the app told him he was in the top one percent of users of his age in the country. It awarded him a digital badge called Mountain Goat. It suggested that he consider entering a marathon.

The plan fell apart on the following Wednesday.

Biscuit had been unusually tired for a few days. She slept a great deal and was not interested in chasing pigeons. Anika, who was worried, took her to the vet after school. The vet, a cheerful young man, examined her carefully and found nothing wrong.

"Has she been doing a lot of exercise recently?" he asked.

Anika thought about it. "No more than usual. Why?"

The vet pointed at Biscuit's collar. "Because she's wearing a fitness watch," he said, "and it says she's walked thirty-one thousand steps today."

When Dev came home that evening, his wife and daughter were sitting at the kitchen table, waiting for him. Biscuit lay between them on the floor, wearing the watch like evidence in a criminal trial. Nobody said anything. They did not need to.

"I can explain," said Dev.

"Please do," said his wife.

He could not explain. He apologised instead, at length, to his wife, to his daughter and, at Anika's insistence, to the dog.

His punishment was decided by family vote. For the next three months, Dev would walk Biscuit himself, every morning before work and every evening after dinner, with the watch on his own wrist and Anika checking the app. On weekends, the whole family would walk together.

It was miserable for the first two weeks. Then, gradually, it was not. He began to notice things on the morning walks that he had never seen from the car: a heron that stood every day in the same spot by the canal, an old man who fed the ducks at exactly seven o'clock, the way the light changed over the park in late spring. He lost three kilograms, then six. He started sleeping better. Biscuit, who now had a reliable walking partner, became less tired and considerably happier.

When he returned to the doctor, his blood pressure had fallen and his cholesterol had improved. "Excellent," she said, looking at his results. "Whatever you're doing, keep doing it."

"I will," said Dev. He did not mention the dog.`,
  },
  {
    id: "en-l9-leila-goes-on", lang: "en", level: 9,
    title: "Leila Goes On",
    blurb: "An actor gets her chance, but the performance refuses to become a triumph.",
    kind: "sample", category: "graded", featured: false,
    createdAt: 280_007, readAt: null, bookmark: null,
    source: "Original (Duki) · AI-drafted",
    body: `At six seventeen, Leila was promoted from person holding a sandwich to person holding up the production. The stage manager found her in the loading bay and said that Frances had lost her voice. Not a sore throat, not nerves, but an actual absence of sound. Leila put the sandwich back in its wrapper. She had imagined this announcement so often that its arrival seemed badly acted.

She knew the role. She knew it standing at her kitchen sink and sitting on the last bus home. She had performed it to a washing machine that interrupted every second speech with a spin cycle. Yet as she followed the stage manager upstairs, she couldn't recall the first line. All she could remember was that Frances's shoes were half a size smaller than hers.

The play concerned a family deciding what to do with a house. In the rehearsal room, people had called it a study of inheritance. Leila thought it was mostly about who got to finish a sentence. Her character, the eldest daughter, spoke for long stretches while other people handled glasses, opened drawers, and waited to contradict her. The pauses were difficult. Alone in her flat she could make them feel charged. Onstage she feared they would feel like forgetting.

Frances sat in the dressing room with a scarf around her neck and a notebook on her lap. She wrote good luck, underlined it, and showed it to Leila. Her expression was generous and furious. Leila understood both feelings and wished she didn't. A dresser appeared with the costume. Nobody mentioned the shoes until Leila stood and winced.

"Use your own," the dresser said. "They'll be looking at your face."

Leila had spent years hoping this was true. It sounded suddenly like a threat.

At seven twenty-five, the company gathered behind the curtain. The actor playing her brother squeezed her shoulder. "I'll keep an eye on you," he said, which was kind and also exactly what she didn't want. She wanted him to behave as though this happened every day. She wanted five contradictory forms of kindness, none of which she could explain before the lights went down.

Her first entrance went well. The door opened cleanly, and the first line returned as soon as she saw the table. There were faces beyond the light, more distinct than she expected. Someone in the second row was taking off a coat with painful deliberation. She looked at the actor playing her mother and began the scene.

For twelve minutes she was competent. She could feel this without enjoying it. She placed the glass in the right place, waited for the laugh, and resisted rushing the speech about the roof. Then her brother entered with a letter, and she took it with her right hand instead of her left. This blocked the gesture that should have followed. A small error, invisible to most of the audience, but she began watching herself correct it.

The next cue went past. Her brother repeated the last few words of his line. She knew he was helping. She also heard him helping, and for a second the whole theatre seemed to hear it with her. The line came back. She said it too loudly. Somebody coughed. The scene continued without requiring her permission to survive.

By the interval she wanted two things: to be told she was wonderful and to be left completely alone. The stage manager offered water and a note about the letter. Leila nodded. On her phone was a message from her sister: They've announced you're on! Should I come? Leila wrote No, then deleted it. She wrote Too late for tonight. Tomorrow if I'm still doing it.

The second half was better in places and worse in others. She discovered that one joke needed less effort than she had been giving it. She also stepped on another actor's final line, and the look he gave her belonged to neither the play nor their friendship. Near the end, during the speech she had practised most, she heard somebody unwrapping a sweet. The ordinary rudeness steadied her. People could be bored while she did the most important thing of her year. She had to continue anyway.

There was applause. It was neither thunderous nor reluctant. At the curtain call she bowed too early, rose, and bowed again with everyone else. Backstage, people said well done in voices softened by fatigue. Her brother said she had saved the evening. The actor whose line she'd interrupted said nothing until she apologised. Then he said, "Tomorrow, just listen for the end."

Frances had gone home. On the dressing table she'd left a note about the costume's loose fastening, which could come undone if pulled too quickly. Leila had spent the evening assuming the problem was her own clumsiness. She folded the note and put it beside her phone.

Outside, rain had gathered in the loading bay. Leila found her sandwich where she had left it and threw it away. She was hungry enough to resent the waste. The stage manager called after her that Frances would see a doctor in the morning, and they would let her know about tomorrow.

On the bus, Leila opened the script. A man across the aisle asked if she'd been in something he might have seen. She said probably not. Then she marked the letter scene in pencil and tried to hear the other actor's line all the way to its end.`,
  },
  {
    id: "en-l10-the-minutes", lang: "en", level: 10,
    title: "The Minutes",
    blurb: "A council clerk must record an agreement that nobody remembers making.",
    kind: "sample", category: "graded", featured: false,
    createdAt: 280_008, readAt: null, bookmark: null,
    source: "Original (Duki) · AI-drafted",
    body: `In the draft minutes, the pond had already been saved. Mara knew this because she had written the sentence herself: Members agreed that the existing water feature should be retained wherever practicable. It was an excellent sentence, sufficiently reassuring to survive circulation and sufficiently qualified to accommodate almost anything that might subsequently be done with a bulldozer.

She had worked for the council for nineteen years. She did not consider herself dishonest. Minutes were a record of decisions, not a transcript of everything people had managed to say before the chair regained control. If she included every repetition, interruption, and question addressed to the wrong officer, no decision would ever emerge from the paperwork. Part of her job was to make an evening's confusion available for use on a weekday morning.

The phrase water feature belonged to the consultant. Residents called it the pond, though in August it was often a shallow basin of mud, shopping trolleys, and a single indignant heron. Mara had no sentimental attachment to it. Her son had once fallen in, necessitating a tetanus discussion and the disposal of his shoes. She remembered this each time somebody described the site as an untouched haven.

The regeneration plan proposed flats, shops, and a path around a smaller area of water. Whether this counted as retaining the pond had occupied forty minutes of the meeting. The drawings showed a blue oval surrounded by trees whose mature crowns would not fit the space allotted to their roots. A resident had asked where the heron would go. The consultant had said that biodiversity would be considered at the appropriate stage.

At home that night, Mara typed until the words lost their argumentative edges. She removed an allegation about a developer's cousin because no evidence had been offered. She retained the request for a drainage assessment because it had been repeated by the chair. She recorded the vote on commissioning further work: six in favour, three against. Then she wrote the sentence about the water feature, under the heading Discussion.

The following afternoon, a woman called Mrs Dyer left a message. She had attended the meeting. She wanted to know why the minutes said everyone agreed when she had spent her allotted three minutes explaining that she did not. Mara returned the call and explained that members meant councillors, not members of the public. Mrs Dyer asked whether the councillors had agreed.

"The discussion indicated broad support," Mara said.

"Broad enough to include the people who said no?"

Mara disliked the question's shape. It had been made for someone to repeat to an ally afterwards. She explained that the minutes were a draft and would be considered at the next meeting. Mrs Dyer thanked her with excessive politeness and hung up.

Mara opened the recording. She listened through the fire-exit announcement, the apologies, the declaration of an interest. At one point her own voice could be heard asking a speaker to move closer to the microphone. It sounded patient in a manner she did not remember feeling.

The chair had indeed said, "I think we're all agreed we want to keep the pond." A councillor had replied, "Subject to the engineers." Another had said, "If we can afford it." Somebody else had said, "That's not what this vote is about." There was a scrape of chairs, then the formal motion. Mara listened again. The sentence she had written described the intention the chair had announced. It did not describe an agreement anyone had tested.

She could delete it. That would leave the recorded decision perfectly clear: commission more work. It would also remove the only apparent assurance given to the residents. By correcting an overstatement, she might make the record less useful to the people who had challenged it. She found this irritating. A mistake ought not to acquire moral protection merely because somebody might benefit from it.

She sent a revised paragraph to her manager. The chair expressed a preference for retention of the pond; members raised qualifications concerning feasibility and cost. Her manager replied that this was more precise, though perhaps unnecessarily detailed. Could they keep the existing wording? It was only a discussion note, and the chair had already approved the draft for circulation.

Mara stared at the message. Through the office window she could see a maintenance worker trying to disentangle a strip of plastic from a tree. He had a long pole with a hook, and the plastic repeatedly surrendered one end while tightening the other. She watched for longer than was reasonable.

She replied with the recording's timestamp. Then she went to make tea. She was aware of the little drama she had created for herself: a lone clerk defending accuracy against the institution. It omitted the nineteen years in which the institution had trusted her to decide what accuracy required. It omitted the fact that her manager was trying to finish a budget submission with two staff absent. None of that made the sentence correct.

At the next meeting, the chair proposed approving the minutes. Mara asked to note a correction to the discussion paragraph. Her voice came out dry; she took a sip of water. The chair read the replacement, looked up, and said, "Yes, that is what we meant." Nobody objected. The correction took less than a minute.

Afterwards Mrs Dyer waited by the door. She was carrying a plastic folder swollen with papers.

"So they can still drain it," she said.

"They haven't decided that."

"But this doesn't stop them."

"No. It doesn't."

Mrs Dyer looked past Mara into the chamber, where an officer was folding away the projector screen. "I preferred your first version," she said. Then she tucked the folder under her arm and went down the corridor.

Mara returned to her desk. In the new minutes she recorded the correction without describing the conversation at the door. Later she opened the next meeting's agenda and added the drainage assessment to her list of papers still outstanding.`,
  },
  {
    id: "en-l10-the-right-to-be-unremarkable", lang: "en", level: 10,
    title: "The Smart Fridge",
    blurb: "Gerald's new fridge can track everything he eats. It also has strong opinions about it.",
    kind: "sample", category: "graded", featured: false,
    createdAt: 280_009, readAt: null, bookmark: null,
    source: "Original (Duki) · AI-drafted",
    body: `The fridge arrived on a Thursday, delivered by two men who handled it with the reverence usually reserved for church organs. It was enormous, silver and very quiet, and on its front door was a touchscreen the size of a small television. Gerald's son, Oliver, had ordered it for his father's seventieth birthday, after the old fridge, which Gerald had owned since 1993, finally stopped working with a sound like a dying walrus.

"It's smart, Dad," Oliver explained over a video call, as Gerald stood in the kitchen staring at the screen, which had greeted him by name. "It keeps track of what's inside, so it can tell you when you're running out of milk. It suggests recipes. It can even order your shopping automatically."

"I don't need a fridge to tell me when I'm out of milk," said Gerald. "I open the door and look."

"Just try it," said Oliver. "It also has a health mode. I've set it up for you. After what the doctor said about your heart."

Gerald did not respond to this. He had been a civil engineer for forty years and had designed bridges that were still standing. He was entirely capable of managing his own heart, which was, in his opinion, his business and nobody else's.

For the first few days, the fridge was merely annoying. It said good morning every time he walked past, in a bright, friendly voice that he found impossible to switch off. It displayed the weather forecast, which he could see perfectly well through the window. It informed him, unprompted, that his yogurt would expire in three days and offered him a recipe for something called overnight oats. He ignored it.

Then the health mode began to take effect.

On Saturday evening, Gerald opened the fridge to take out a slice of the excellent pork pie he had bought at the market. The fridge made a small, sad sound, like a sigh.

"Gerald," it said, "this item is high in saturated fat. Would you like to choose a healthier option? I have carrot sticks and low-fat hummus."

Gerald did not have low-fat hummus. He looked closer and realised that Oliver must have ordered it, along with the carrot sticks, a bag of spinach and something called a protein yogurt. They had arrived that afternoon in a delivery he had assumed was for the neighbours.

He took the pork pie. The fridge recorded this. The next morning, Oliver sent him a message: The fridge says you had pork pie at 9:47 pm. Remember what the doctor said!

Gerald was outraged. He had lived alone since his wife died six years earlier, and for six years, nobody had commented on what he ate at 9:47 in the evening. He called Oliver immediately.

"The fridge is reporting on me," he said.

"It's not reporting on you," said Oliver patiently. "It just shares a weekly summary with me. I'm worried about you, Dad. That's all."

"It's a fridge," said Gerald. "It's supposed to keep things cold. It is not supposed to be a member of the secret police."

The conflict escalated quickly. Gerald began buying food that the fridge could not detect, such as cheese wrapped in plain paper from the deli, and storing it in a cool box in the garage. The fridge noticed that he had stopped eating anything at all after six o'clock and sent Oliver an alert about a possible loss of appetite. Oliver called, deeply concerned. Gerald, who was at that moment eating cheese in the garage, assured him he was fine.

It was Gerald's neighbour, Margaret, who finally brought the war to an end. Margaret was seventy-five, a retired computer programmer and, as far as Gerald could tell, the only person on the street who understood technology better than his son. She came round one afternoon to borrow some sugar and found him in the garage, standing beside the cool box, eating a sausage roll with an expression of profound guilt.

"Gerald," she said. "What on earth are you doing?"

He explained. Margaret listened with growing amusement. Then she went into his kitchen, looked at the fridge for a few minutes and tapped several times on the screen.

"There," she said. "I've turned off health mode. And the weekly summary. And that awful voice."

"You can do that?"

"Of course you can do that. It's your fridge." She looked at him. "Although, if I were you, I'd call your son and tell him the truth. He's not trying to control you. He's frightened. You had a heart attack eighteen months ago, and he lives three hundred miles away."

Gerald was silent. He had not thought of it like that.

That evening, he called Oliver. It was not an easy conversation. He told him about the garage, the cool box and the cheese. Oliver was quiet for a long time and then laughed so much he had to put the phone down. When he picked it up again, his voice was different.

"I just want you around for a long time, Dad," he said.

"I know," said Gerald. "And I'd like to be around. But I need to do it myself. Not with a fridge watching me."

They reached an agreement. Gerald would eat more vegetables, though not hummus, which he considered a crime against chickpeas. He would walk to the market twice a week rather than drive. He would call Oliver every Sunday and tell him honestly how he was. And the fridge would go back to being a fridge.

It still says good morning sometimes, when Gerald forgets that Margaret switched off the voice and accidentally touches the screen. He has learned to say good morning back. The pork pie remains, but in moderation. And on Sundays, after the phone call with his son, Gerald and Margaret have lunch together in the kitchen, with the cool box, now empty, serving as a footrest.`,
  },
  {
    id: "en-l10-a-small-correction", lang: "en", level: 10,
    title: "A Small Correction",
    blurb: "An archive volunteer finds her mother's handwriting in an inconvenient place.",
    kind: "sample", category: "graded", featured: false,
    createdAt: 280_010, readAt: null, bookmark: null,
    source: "Original (Duki) · AI-drafted",
    body: `The photograph was labelled Women outside the North Mill, approximately 1948. Ellen had catalogued it herself, eleven years earlier, using information supplied by her mother. Now a researcher in a red waterproof jacket had placed it on the reading-room table and was asking why the date differed from the one on the reverse.

"The reverse?" Ellen said.

He turned it over. In her mother's handwriting, small and unexpectedly jaunty, were the words: First day, September 1951. Underneath, someone had added three names. The middle one was her mother's maiden name. Ellen recognised the capital R, with its extravagant downward stroke. Her mother had taught her to write it that way and then complained that her writing looked old-fashioned.

"We can change the date," Ellen said. "That happens quite often."

The researcher, whose name was Sami, leaned back to give her room to take the photograph. He was studying women who had arrived in the town to work after the war. The archive's catalogue had led him to this picture. He wanted to know whether there were employment records or letters from any of the women shown. Ellen said she would look.

Her mother had said she came to the town in 1947. Ellen knew the year as she knew the year of her own birth. There had been a suitcase, a missed connection, and an aunt who met the wrong train. The story was repeated whenever someone complained about the inconvenience of travel. Its details had acquired the smoothness of something handled often. Ellen had never thought to ask why no photograph accompanied it.

She took the picture into the office. Three women stood outside a brick wall, their faces narrowed against the sun. Her mother was in the middle, holding a handbag with both hands. She looked older than she should have looked in 1948 and exactly as old as she would have been in 1951. Ellen disliked herself for conducting this absurd inspection. Faces were not calendars. A person could look tired.

The archive's back room smelled of cardboard and instant coffee. Ellen had begun volunteering there after her mother died, first one morning a week, then three. She liked the particularity of the work: a box belonged on a numbered shelf, a name could be checked against a directory. Unlike clearing her mother's house, cataloguing did not require her to decide which memories she could bear to discard.

She found the old donation form. Her mother had signed it, granting the archive the photographs and some mill newsletters. In the space for additional information, Ellen had written down what her mother told her. Arrived 1947. Started at North Mill shortly afterwards. The date 1948 on the catalogue was Ellen's own approximation. Somewhere between a conversation and a database entry, an approximation had hardened into a fact.

She phoned her brother. He was in a supermarket and asked her to repeat the question over an announcement about fresh bread.

"Does it matter?" he said.

"It's wrong in the catalogue."

"Then change the catalogue."

"I mean the story. The one she told us."

He was silent for a moment. Then he said, "Maybe she came twice."

The suggestion was so simple that Ellen resented him for offering it. She had already begun constructing alternatives with the private energy of a detective: a job omitted, a relationship concealed, a first attempt at independence that had failed. Her mother might merely have returned home for a while. Or remembered badly. Or written first day to mean the first day after a holiday. The photograph could not adjudicate among these possibilities.

When Ellen returned, Sami was reading a newsletter through a sheet of clear protective material. She explained that the inscription contradicted the estimated date and that they would amend the record.

"Can I see the original note?" he asked.

She showed him the donation form. He read it twice, without the expression of discovery she had feared.

"It's possible she arrived before she started there," he said. "But I shouldn't assume. Do you have anything from those years?"

At home she had a tin containing tickets, receipts, and birthday cards that had not yet found an agreed destination. There might be something in it. She said she would check, and heard herself make the promise more confidently than the contents justified.

That evening she spread the tin's contents over the dining table. A receipt for a coat, dated 1950, placed her mother in another town. It explained nothing about how long she had been there or why. A postcard showed a seaside promenade and carried only a message about the weather. Ellen turned it in the light, trying to make ordinary words surrender an extraordinary account.

At the bottom was a photograph of her mother much later, sitting on a wall with a paper bag of chips. Ellen remembered taking it. They had argued that morning about something she could no longer retrieve. Her mother was looking away from the camera, smiling at someone outside the frame. For once Ellen wanted to know who had been standing there rather than what the smile meant.

She brought the receipt to the archive. Sami asked permission to make a copy. He did not call it proof. Together they read the date and the shop's address, establishing the few things it could establish without help from either of them.

The amended catalogue entry read: Women outside the North Mill. Inscription on reverse dated September 1951; previous catalogue estimate 1948. She retained the earlier entry in the change history. In the biographical note she wrote that the date of arrival remained uncertain.

Before saving, she put the cursor after uncertain. She wanted to add a sentence explaining that her mother had been accurate about many things, that she had kept every rent receipt, that she had never knowingly short-changed anyone. The box was intended for information about the photograph. Ellen saved the entry as it was and returned the picture to its sleeve.`,
  },
  {
    id: "en-l10-what-the-translation-leaves-open", lang: "en", level: 10,
    title: "Meet the Parents",
    blurb: "Mei takes her English boyfriend home to Chengdu and translates very selectively.",
    kind: "sample", category: "graded", featured: false,
    createdAt: 280_011, readAt: null, bookmark: null,
    source: "Original (Duki) · AI-drafted",
    body: `Mei had been dating Tom for two years before she found the courage to take him home to Chengdu to meet her parents. It was not that she was ashamed of him. Tom was kind, funny and patient, he worked as a primary school teacher in Manchester and he had learned to cook her favourite dish, twice-cooked pork, from a video, with results that were almost edible. The problem was that her parents had always assumed she would marry someone Chinese, preferably a doctor, ideally from Chengdu, and possibly the son of her mother's best friend, who was, in fact, a doctor and lived three streets away.

The other problem was language. Tom's Mandarin consisted of about forty words, most of them related to food. Her parents' English was limited to "hello," "thank you" and, in her father's case, "Manchester United," which he said with great enthusiasm whenever England was mentioned. Mei would have to translate everything. She was not sure this was entirely a disadvantage.

The first dinner took place in her parents' small apartment on the ninth floor, at a round table covered with more dishes than four people could possibly eat. Her mother had been cooking since six in the morning. Her father, a retired engineer, sat at the head of the table in a freshly ironed shirt and examined Tom with polite, unblinking attention.

"Your father asks what you do for a living," Mei said.

"Tell him I'm a teacher," said Tom. "I teach seven-year-olds."

Mei translated, adding that Tom had recently been promoted and was greatly respected by the headteacher. This was technically true, if one counted being made responsible for the school's vegetable garden as a promotion.

Her father nodded slowly and said something. Mei paused.

"What did he say?" asked Tom.

"He says teaching is an honourable profession," said Mei. Her father had actually said that teachers in England were probably not paid very much, but she did not see the value in translating this.

The dinner continued in this way. Her mother asked whether Tom's parents were still married. They were, happily, which Mei translated accurately. Her mother asked whether Tom could cook. Mei said he cooked very well, which was generous. Her mother asked whether he could use chopsticks, which was a question that could be answered by observation: he was managing quite well, although a piece of tofu had recently escaped across the tablecloth.

Then Tom, wanting to make a good impression, put down his chopsticks and said, "Please tell your mother that this is the best meal I've ever eaten. And that her daughter is the most wonderful person I've ever met."

Mei translated the first part. She found herself unable, for reasons she could not have explained, to translate the second.

Her mother smiled with pleasure and put more pork into Tom's bowl. Her father looked at Mei for a moment with an odd expression and said nothing.

Over the next four days, Mei's translations became more and more creative. When Tom said that he hoped to visit China every year, she translated it as a firm commitment. When her mother asked whether they planned to have children, Mei told Tom that her mother had asked whether he liked spicy food. When her father announced, after a long walk in the park, that Tom seemed "a bit soft," she told Tom that her father thought he was "gentle," which was not wrong, exactly, but not quite right either.

She felt guilty about it, but she told herself she was protecting everyone. Her parents did not need to know every detail of Tom's opinions. Tom did not need to know every detail of theirs. Translation, she reasoned, was not just about words. It was about keeping the peace.

On the last evening, her father asked Tom to go with him for a walk. Mei moved to follow them, but her father held up his hand. "Just the two of us," he said in Mandarin.

"But he doesn't speak Chinese," said Mei.

"We will manage," said her father.

They were gone for an hour and a half. Mei sat at the kitchen table with her mother, too anxious to eat the fruit that was put in front of her. When they finally returned, Tom looked slightly dazed, and her father looked unusually cheerful.

"What happened?" she asked Tom as soon as they were alone.

"It was amazing," said Tom. "We went to a tea house. Your dad's English is actually pretty good. He studied engineering with some British people in the eighties."

Mei stared at him. "What?"

"He understood everything," said Tom. "The whole trip. He said you were the worst translator he had ever heard." He paused. "He also said that you translated the important thing I said at dinner on the first night with your face, even though you didn't say it with your mouth."

Mei felt her cheeks go red.

"He asked whether I was serious about you," Tom went on. "I said yes. He said that was good, because you have been stubborn since you were three, and you need someone patient. Then he paid for the tea and asked me about Manchester United for forty minutes."

The next morning, at the airport, her father hugged her for longer than usual. Then he turned to Tom and said, in careful, slightly old-fashioned English, "Next time, you come for Spring Festival. And next time, I translate."

Tom laughed. Mei, for once in her life, could not think of anything to say in either language.`,
  },
  {
    id: "en-l10-the-viewing", lang: "en", level: 10,
    title: "The Viewing",
    blurb: "A buyer discovers meanings in a photographer's portrait of her mother.",
    kind: "sample", category: "graded", featured: false,
    createdAt: 280_012, readAt: null, bookmark: null,
    source: "Original (Duki) · AI-drafted",
    body: `The buyer wanted to know whether the woman at the window had known she was being photographed. Ruth looked at the print, although she could have described every visible object without turning round: the washing-up liquid, the small radio, the woman's right hand resting on the sink. Beyond the glass, a factory chimney divided the sky into two unequal portions. The factory had since become flats. This was mentioned in the catalogue, as though the photograph had predicted it.

"She knew I was there," Ruth said.

"But she wasn't posing."

"No."

The buyer nodded with satisfaction. He had a way of standing back from the picture that made the rest of the room appear to belong to it. They were in his flat, where Ruth's dealer had arranged a private viewing. A woman had admitted them, taken their coats, and disappeared into a room from which the sound of a vacuum cleaner now rose. Ruth wondered whether they should wait until she had finished. The buyer showed no sign of hearing it.

"My wife finds it rather melancholy," he said. "I don't. There's dignity in it."

Ruth's dealer, Celia, glanced towards her. It was the smallest glance, almost a courtesy. Ruth had been known to obstruct a sale by answering a question too completely.

The woman in the photograph was her mother. The catalogue called the series Domestic Interiors, which was accurate, and dated it to the year Ruth had returned to live at home after her marriage ended. Also accurate, though not included. She had come back with a camera, a car whose insurance she could barely afford, and an ability to make her mother feel that being observed was a contribution to a promising career.

Her mother had agreed to the photographs. She had enjoyed some of them. For one she wore earrings she ordinarily saved for weddings; in another, she held a cup of tea and complained until Ruth let her drink it. But she hadn't liked this one. When Ruth showed her the contact sheet, she tapped the frame and said, "I look as though I'm waiting for someone who's never coming."

"You were listening to the weather."

"I know what I was doing. I said what I look like."

Ruth had put the photograph into her first exhibition. Her mother came with a neighbour, drank a glass of wine, and told everyone she was very proud. Later, in the car, she asked whether anybody had bought the one with the earrings. Nobody had. Ruth remembered replying too briskly that people didn't necessarily want the flattering ones.

Now the buyer asked how many prints there were. Celia explained the edition. He wanted to know about the paper, then whether the image could be made a little larger. Celia said that the dimensions were part of the work. Ruth was grateful to her for this, although she had chosen the dimensions years ago because they matched the largest tray in a borrowed darkroom.

The vacuum cleaner stopped. The woman who had admitted them came down the hall carrying it by the handle. At the doorway she shifted her grip, pressing one palm against her lower back. It was her mother's pose in the photograph: one hand braced, shoulders slightly twisted. Ruth had always read it as a turn towards the light. Now she could see the weight being taken off one hip.

The buyer turned. "All finished?"

"Except this room."

"We won't be long."

She waited a moment, then wheeled the cleaner away. He returned to the picture. Ruth looked towards the open door, irritated by the convenience with which the woman had appeared to furnish her with a revelation. She knew nothing about her. She had made a gesture, not submitted a statement on the photograph.

"Your mother, isn't it?" the buyer asked.

Celia had told him. Ruth said yes.

"You must be pleased to have captured her like this."

Her mother was still alive, living in a ground-floor flat near Ruth's sister. Captured was a word she would have enjoyed objecting to. Ruth almost said this. Instead she explained that her mother had been tired after an early shift and that the radio was on.

"Yes," he said. "That's what I mean. The ordinary life behind the image."

He was trying to say something appreciative. Ruth could hear herself preparing to punish him for not knowing the particular woman she had made available as a picture. It was a strange complaint to bring to a sales appointment. She asked whether he would like to see another print from the series. Celia opened the portfolio on the dining table.

They looked at the earrings photograph. Her mother faced the camera with an expression of unembarrassed readiness. One earring had caught the flash. The buyer considered it politely, then returned to the window.

"The first one has more mystery."

"It does," Ruth said.

He bought it. Celia handled the paperwork while Ruth packed the other prints between their protective sheets. Nothing had been prevented or exposed. The price would pay the outstanding bill for her studio heating and leave enough to replace a damaged lens. She felt relief, then annoyance at having expected the afternoon to produce a feeling less dependent on the invoice.

In the hall, the woman brought their coats. Ruth thanked her and stepped aside to let her through with the vacuum cleaner. Celia was already calling the lift.

On the way home Ruth phoned her mother, who answered over the television. She had a programme about houses on and wanted to know whether the call was urgent.

"I've sold another photograph."

"Good. Which one?"

Ruth told her.

"That miserable one. Well, there's no accounting for people."

"I was going to bring you the one with the earrings. If you've got room."

Her mother said there was a hook above the sideboard, provided it wasn't too big. Then she asked Ruth to hold on because somebody on the television was about to reveal what they had paid for a bungalow. Ruth stayed on the line.`,
  },
  {
    id: "en-l10-the-price-of-an-empty-chair", lang: "en", level: 10,
    title: "The Job Offer",
    blurb: "Rosa gets her dream job in another city, just as her father starts to need her.",
    kind: "sample", category: "graded", featured: false,
    createdAt: 280_013, readAt: null, bookmark: null,
    source: "Original (Duki) · AI-drafted",
    body: `The email arrived at eleven minutes past nine on a Monday morning, and Rosa read it standing in the queue at the coffee shop near her office, so that by the time she reached the counter she had forgotten what she wanted to order.

The offer was from Atlas, a design studio in Edinburgh whose work she had admired since university. They had interviewed her twice in the previous month, once by video and once in person, in a bright converted warehouse full of plants and people who seemed to genuinely enjoy their jobs. She had left the second interview certain that she had talked too much and asked the wrong questions. Apparently not. They were offering her the position of senior designer, with a salary nearly forty percent higher than her current one, and they wanted her to start in eight weeks.

It was the job she had been working towards for twelve years. It was also four hundred miles from Bristol, where she lived, and where, three weeks earlier, her father had fallen in his kitchen and broken his hip.

Her father, Manuel, was seventy-eight. He had been a mechanic all his working life and had retired only reluctantly, at seventy, after his hands became too stiff to hold small tools. Since her mother's death, he had lived alone in the terraced house where Rosa had grown up, half an hour's drive from her own flat. He was independent, proud and stubborn in the specific way of men who had spent their lives fixing things that other people had broken. The fall had shaken him more than he would admit. The doctors said he would recover, but slowly, and that for several months he would need help with shopping, cooking and getting to appointments.

Rosa's brother, Daniel, lived in Australia. He called every Sunday and sent money when it was needed, but he could not drive their father to the hospital or check that he had eaten. That was Rosa's job. It had always been, somehow, Rosa's job.

She did not tell anyone about the offer for two days. She went to work, came home, drove to her father's house, made his dinner, washed his dishes and drove home again. She lay awake and made lists in her head. On one side were the reasons to accept: the money, the work, the career she had built, the fact that Atlas would not ask twice. On the other side was a single reason, which was heavier than all the others combined.

On Wednesday evening, her father noticed.

"You're very quiet," he said, watching her chop onions in his kitchen. "And you've cut those onions three times."

She had not intended to tell him. But he was looking at her with the same expression he had used when she was fifteen and had scratched his car, and she found herself explaining everything. The email. The studio. Edinburgh.

Manuel listened without interrupting. When she had finished, he was quiet for a long time.

"So you've said no," he said finally.

"I haven't said anything yet."

"But you're going to say no. Because of this." He tapped the walking frame beside his chair with some contempt.

"Papa, you can't even get up the stairs on your own."

"Not yet," he said. "In three months, I will. The doctor says so." He leaned forward. "Rosa, when your mother and I came to this country, we had nothing. We had one suitcase and a phone number for my cousin, who it turned out had moved to Leeds. We worked so that you and Daniel could do whatever you wanted. You want this job. I can see it in your face. If you say no because of me, then what did we do all that for?"

"It's not that simple," said Rosa.

"It's exactly that simple," said her father. "You're the one who's making it complicated."

She did not sleep that night either. But in the morning, instead of making another list, she did something she had never done before in her career. She called Atlas and told them the truth.

She explained that she wanted the job very much. She explained about her father, about the fall and about the three months of recovery. She asked whether there was any possibility of starting remotely, working from Bristol for the first few months and travelling to Edinburgh once a week, and moving permanently in the spring.

She expected them to withdraw the offer. Instead, the studio's director, a calm woman called Fiona, listened carefully and said, "Let me talk to the team."

She called back the next afternoon. Atlas would agree to a remote start for four months, with Rosa travelling to the studio every Tuesday. They would review the arrangement in March. "Honestly," Fiona said, "half of us have parents who've needed us at some point. We'd rather have you a bit late than not at all."

Rosa accepted the job that evening. Then she made some other phone calls. She called Daniel and asked him, for the first time, to pay for a carer to visit their father on the days she was in Edinburgh. He agreed immediately and sounded almost relieved to have been asked. She called her father's neighbour, a retired nurse, who promised to check on him every morning. She called her own friends and asked for help, which she found more difficult than any part of the job interview.

The next four months were exhausting. She caught the six o'clock train every Tuesday and came back late at night. She worked from her father's kitchen table on Thursdays so that she could take him to physiotherapy. Some weeks, she felt as though she were doing two jobs badly instead of one job well.

But her father improved. By January, he was walking with a stick instead of a frame. By February, he was going to the shops on his own. In March, he climbed the stairs to his bedroom without help for the first time, and called Rosa to tell her, sounding as proud as if he had climbed a mountain.

Rosa moved to Edinburgh in April. On her last evening in Bristol, her father cooked dinner for her, for the first time in a year: chicken and rice, the dish her mother used to make. He made her promise to visit once a month.

"And you," she said, "promise to call me if you fall again."

"I won't fall again," he said. "But if I do, I'll call Daniel. It's his turn."`,
  },
  {
    id: "en-l10-in-the-interests-of-clarity", lang: "en", level: 10,
    title: "In the Interests of Clarity",
    blurb: "A shared room acquires a booking policy, then a policy for interpreting the policy.",
    kind: "sample", category: "graded", featured: false,
    createdAt: 280_014, readAt: null, bookmark: null,
    source: "Original (Duki) · AI-drafted",
    body: `Monday, 9:14 a.m.
From: Graham, Residents' Committee
To: All residents
Subject: A small clarification

Several residents have asked whether the common room is available for general use. It is. The purpose of the booking calendar is to protect organised activities, not to discourage spontaneous enjoyment of the space. Where no booking is displayed, residents should feel free to make themselves comfortable. Please leave the room as you would wish to find it.

Monday, 10:02 a.m.
From: Ada, Flat 12
To: Graham
Subject: Re: A small clarification

Thank you. I went downstairs yesterday with my newspaper and found the room empty, but there was a cardigan over one chair and a mug on the table. I didn't know whether this counted as an activity in progress. I came back upstairs. I would like to read downstairs sometimes because the light is better, but I don't want to interrupt anything.

Monday, 11:38 a.m.
From: Graham
To: Ada

An unattended cardigan does not constitute a booking. Nor does a mug, unless associated with a person who has briefly left the room during a booked activity. You were entirely entitled to sit down. I hope this reassures you.

Monday, 12:16 p.m.
From: Ada
To: Graham

It does, mostly. How briefly?

Tuesday, 8:45 a.m.
From: Graham
To: All residents
Subject: Common room: further guidance

Following a useful exchange, the committee has agreed that personal belongings should not be used to reserve seating for more than fifteen minutes. Anyone leaving for longer should remove their things. This does not affect the rights of groups with bookings. There is no intention to create an atmosphere of enforcement. The committee would prefer residents to exercise common sense.

Tuesday, 9:07 a.m.
From: Jo, Flat 6
To: Graham

I think it was my cardigan. I was helping someone bring their shopping up. I didn't time it. Am I meant to take the tea too? It would have spilled on the stairs.

Tuesday, 9:26 a.m.
From: Graham
To: Jo

Of course not. The guidance is directed at the principle rather than any individual. Your assistance to a neighbour is appreciated. There will inevitably be exceptions to any reasonable rule.

Tuesday, 9:41 a.m.
From: Jo
To: Graham

Could we put that on the notice? The bit about helping people. Someone has already moved my cardigan to the lost property box. I live here. It isn't lost.

Wednesday, 2:30 p.m.
From: Graham
To: All residents
Subject: Updated notice

Please disregard the earlier notice, which has been replaced. We have clarified that the fifteen-minute limit is advisory and should not be applied where a resident is assisting another resident, responding to an urgent call, or attending to an immediate personal need. We cannot list every circumstance, and I would ask residents not to submit hypothetical examples. The room remains open to everyone.

Wednesday, 3:05 p.m.
From: Ada
To: Graham

This isn't hypothetical. There are six people playing cards downstairs. The calendar says Reading Group, so I thought I could read there. They said they are the Reading Group but the book was disappointing. Do they still have the booking? They asked me to join the cards, which was kind, but I had my newspaper.

Wednesday, 3:40 p.m.
From: Graham
To: Ada

A group does not forfeit its booking by discussing matters beyond its stated remit. However, the common room is a shared facility, and bookings are not intended to confer exclusive possession unless privacy has been requested and approved. There would have been no objection to your reading quietly alongside them.

Wednesday, 4:03 p.m.
From: Ada
To: Graham

There was no quiet alongside them. I don't mean that as a complaint. They were having a very good time. I would just like to know when I can read.

Thursday, 10:00 a.m.
From: Graham
To: All residents
Subject: Trial quiet period

In response to requests, the common room will observe a quiet period on Friday between two and four. Conversation should be kept to a minimum. This is a trial and will be reviewed. Please hold further questions until after the trial. Existing bookings take precedence. I have attached the current calendar so that everyone can see the position. Please note that I maintain it as a volunteer.

Thursday, 10:19 a.m.
From: Jo
To: Graham

There's a booking for Quiet Period from two to four. Who booked it? If it's a group, can other people come? Also, I can't see the calendar on my phone. I can see a grey rectangle and an offer to buy more storage. I don't want more storage. I want to know if my sister can bring her knitting.

Thursday, 11:52 a.m.
From: Graham
To: Jo

I entered Quiet Period for administrative purposes. It is not a group and requires no membership. Your sister may knit, provided the activity does not disturb others. I cannot advise on the storage message, which sounds like an issue with your device. I will print a copy of the calendar.

Friday, 4:48 p.m.
From: Ada
To: Graham

I tried the quiet period. The heating was off, so Jo and I went to the café. I didn't finish the paper, but she told me about the card game and I might go next week. The café is expensive, though. Could we have the heating on downstairs? I would have asked sooner, but your last email said not to submit further questions until after the trial.

Friday, 5:12 p.m.
From: Graham
To: Building manager
Subject: Heating

Can someone look at the common room thermostat? I spent an hour downstairs putting up notices yesterday and it was freezing. I assumed somebody had turned it down for the exercise class, but apparently they have been meeting in coats. Please call me rather than replying to all. My inbox has become difficult to manage.

Monday, 8:10 a.m.
From: Jo
To: All residents
Subject: Tuesday

The heating is fixed. Ada and I will be downstairs at two tomorrow. Bring whatever you are reading, or don't. I'll make tea. Graham, you left your scarf on the radiator. I've put it over a chair.`,
  },
  {
    id: "en-l10-the-group-chat", lang: "en", level: 10,
    title: "The Group Chat",
    blurb: "Mum sends a message about Christmas to the wrong family chat, and the truth comes out.",
    kind: "sample", category: "graded", featured: false,
    createdAt: 280_015, readAt: null, bookmark: null,
    source: "Original (Duki) · AI-drafted",
    body: `The Hendersons had two family group chats, and for several years this arrangement worked perfectly well. The first, called Henderson Family, contained everyone: Mum, Dad, their three adult children, the children's partners and Grandma Joan, who had joined reluctantly, posted mainly photographs of her garden and signed every message Love, Mum (Grandma), in case anyone was uncertain who had written it. The second chat, called Sisters, contained only Mum and her sister, Aunt Linda. It was where the real conversations happened.

On the evening of the first of December, at half past ten, Mum sent a long message. It was intended for Sisters. It went to Henderson Family.

It said: Linda, I can't face doing Christmas again this year. Every year I do everything and nobody notices. Sarah's husband criticises my roast potatoes. James will arrive late and leave early. Emma will be on her phone the whole time. And Dad will fall asleep before the pudding. I'm seriously thinking of booking a hotel in Spain and telling them all I've got the flu.

The message was followed, eleven seconds later, by a second one: Oh no.

And then, a minute later, by a third: Please ignore the previous message. That was meant for Linda. Everything is fine.

Nobody ignored the previous message.

Sarah, the eldest, saw it first, because she was in bed scrolling through her phone while her husband, Mark, snored beside her. She read it twice and woke him up. "Do you criticise my mother's roast potatoes?"

Mark, still half asleep, said, "Only constructively," which was the wrong answer.

James, the middle child, saw it in a bar in London, where he was celebrating a colleague's birthday. He read it, put his phone face down on the table and ordered a second drink. Then he picked the phone up again and read it a third time. He had, in fact, arrived late and left early for the last four Christmases, and he had always assumed nobody minded.

Emma, the youngest, saw it immediately, because, as her mother had correctly predicted, she was on her phone. She replied within thirty seconds: Mum, are you okay?? Then, because she was twenty-three and still a little defensive: Also I'm not on my phone THE WHOLE TIME.

Dad, who was in the same room as Mum and had not yet looked at his phone, became aware of the situation only when Mum burst into tears beside him on the sofa.

The next forty-eight hours were, by general agreement, the most dramatic in the history of the Henderson family. The chat filled with messages. Some were apologetic. Some were hurt. Mark posted a long message defending his comments about the potatoes on the grounds that he was "just trying to help," and Sarah replied, in a separate message, that he should stop typing immediately. Grandma Joan posted a photograph of a rose bush, which some family members interpreted as a sign that she had not understood what was happening and others interpreted as a profound comment on the nature of family. She signed it, as usual, Love, Mum (Grandma).

Then, on the third day, something unexpected happened. Emma called a meeting.

It was a video call, the first one the family had ever held with everyone present. Emma had organised it with the efficiency of someone who worked in events management, which she did. She opened with an agenda. Item one: Mum is tired. Item two: Christmas. Item three: potatoes.

"Mum," she said, "you're right. You do everything, and we've never noticed. So this year, we're going to do it differently."

The plan, which the children had clearly been working on behind the scenes, was simple. Christmas would be held at Sarah's house, not their parents'. Each person would be responsible for one part of the meal. James would cook the turkey; he had recently taken a cookery course and was secretly very proud of this. Sarah would do the vegetables. Mark would do the roast potatoes, so that he could discover personally how difficult they were. Emma would organise the table, the decorations and the games, and she promised to put her phone in a basket by the door. Dad would do the washing-up, which would keep him awake until the pudding.

Mum would do nothing at all.

"Nothing?" she said.

"Nothing," said Emma. "You're allowed to sit down and drink wine and criticise everyone's cooking. That's your job."

Mum looked at the faces on her screen, her three children, their partners and her husband, who was sitting beside her on the sofa and holding her hand. For a moment, she could not speak.

"And if you still want to go to Spain," said James, "we'll pay for it. In January. You and Dad. A whole week."

Christmas that year was not perfect. The turkey was slightly dry, because James had been too nervous to take it out of the oven. Mark's roast potatoes were burnt on the outside and hard in the middle, and he apologised to his mother-in-law with a sincerity that moved several people nearly to tears. Dad did the washing-up and fell asleep only after the pudding, on the sofa, with a tea towel still over his shoulder.

But Mum sat at the table with a glass of wine and laughed more than she had in years. In the afternoon, Emma, who had kept her promise about the phone, organised a quiz about family history. Grandma Joan won it easily and announced that she had known about the second group chat all along.

In January, Mum and Dad went to Spain for a week. They sent photographs of the sea to the family chat every day. Mum signed every message the same way: Love, Mum (on holiday, not cooking).`,
  },
  {
    id: "en-l9-the-side-hustle", lang: "en", level: 9,
    title: "The Side Hustle",
    blurb: "Jordan sells handmade phone cases online. Then a company orders five thousand of them.",
    kind: "sample", category: "graded", featured: false,
    createdAt: 280_016, readAt: null, bookmark: null,
    source: "Original (Duki) · AI-drafted",
    body: `Jordan Reyes started making phone cases during the long, empty winter after she lost her job at a printing company. She had always been good with her hands, and she had a small collection of tools left over from the job: a cutting machine, some heat presses and a box of fabric samples that nobody else had wanted. One evening, bored and slightly desperate, she made a case for her own phone out of an old pair of jeans. It had a tiny pocket on the back for a bank card and a small leather strap. A friend saw it and asked if she could have one. Then the friend's sister asked.

By the spring, Jordan had opened a small online shop. She called it Second Skin and made each case by hand, from recycled denim, old leather jackets and fabric remnants she bought from a clothing factory on the edge of town. Each case was slightly different. Each one came with a handwritten card. She sold them for twenty-two pounds each, which covered the materials, the postage and, if she did not count her own time, a small profit.

It was not a fortune, but it was something. She sold perhaps forty cases a month. Some customers sent her photographs of their phones in their new cases, and she stuck the photographs on the wall above her workbench. Her mother, who had been worried about her for months, told everyone at church that her daughter was "an entrepreneur."

Then, one Tuesday morning in October, she received an email that made her drop her coffee.

It was from a woman called Harriet Cole, who described herself as the head of corporate gifts at a large technology company. The company was holding its annual conference in December, Harriet explained, and it wanted to give every attendee a unique, sustainable gift. Harriet had seen Second Skin on social media and loved it. Could Jordan supply five thousand cases, each with the company's logo stitched on the back, by the twentieth of November? The company was prepared to pay thirty pounds per case. Harriet attached a formal purchase order.

Jordan read the email five times. Five thousand cases at thirty pounds was a hundred and fifty thousand pounds. It was more money than she had earned in the previous three years combined.

It was also, she realised, slowly and with a sinking feeling, completely impossible. Working alone, she could make perhaps ten cases a day. Five thousand cases would take her more than a year and a half.

Her first thought was that the email might be a scam. She had read about fake orders that tricked small businesses into buying materials or paying "registration fees." She checked carefully. The company was real. Harriet Cole was real, and her profile on a professional networking website matched the email exactly. When Jordan called the number at the bottom of the message, Harriet answered and spent twenty minutes talking enthusiastically about the conference.

"There's just one thing," said Jordan eventually. "I make every case by hand. On my own."

There was a short silence. "Can you scale up?" asked Harriet.

Jordan did not know what this meant in practice, but she said she would find out.

For the next week, she barely slept. She made spreadsheets. She called her old colleagues from the printing company, several of whom were also unemployed. She visited the clothing factory and asked the manager how much fabric they threw away each month. The answer, it turned out, was several tonnes. She talked to the bank about a loan, and the bank, which had shown no interest in her when she was making forty cases a month, became suddenly attentive when she showed them a purchase order from a famous company.

By the end of the week, she had a plan. She would rent a small unit on an industrial estate and hire six people, mostly her former colleagues. The factory would supply its waste fabric at a low price. Instead of handwritten cards, each case would include a printed card with a short description of where its fabric had come from. It would not be quite the same as before. But each case would still be different, and each one would still be made from material that would otherwise have been thrown away.

The next eight weeks were the hardest of her life. A machine broke down in the third week. Two of her staff caught the flu at the same time. The stitching on the company logo turned out to be more difficult than expected, and the first three hundred cases had to be redone because the logo was upside down. At one point, she worked thirty-six hours without going home. Her mother brought food to the unit and watched, half-proud and half-horrified, as her daughter argued on the phone with a delivery company at two in the morning.

The last box left the unit on the evening of the nineteenth of November, one day before the deadline. Jordan sat on the floor of the empty unit and cried, partly from exhaustion and partly from relief.

The payment arrived in December. After she had paid her staff, the rent, the loan, the materials and the repairs, she had about forty thousand pounds left. It was still more money than she had ever had.

More importantly, the conference had been a success. Several attendees posted photographs of their cases online, and Second Skin's website received more orders in one week than in the previous six months. Two other companies sent enquiries about corporate gifts. The bank called to ask whether she would like to discuss a larger loan.

Jordan kept the unit and four of the staff. She still makes some cases by hand, in the evenings, for her original customers. They cost twenty-two pounds and come with a handwritten card. The photographs on the wall above her workbench now cover most of the wall.

On the wall beside them, in a frame, is a printed copy of the email from Harriet Cole. Below it, in Jordan's handwriting, is a short note to herself: Say yes. Then find out how.`,
  },
];
