/**
 * Original English graded stories for the English side of Duki. Drafted by Duki's AI assistant
 * (like the Mandarin packs marked aiGenerated), no third-party or copyrighted text, no paid
 * services. Two per level, L1–L10, pitched like the Mandarin ladder:
 * short, high-frequency, present-tense at L1; longer sentences, idiom and abstraction by L9–10.
 * Format matches the Mandarin library packs: paragraphs separated by a blank line.
 */
import type { LibraryText } from "../types";

export type EnglishStory = {
  /** Permanent id: "en-" + level + slug. Never rename (progress is keyed to it). */
  id: string;
  level: number;
  title: string;
  blurb: string;
  topics: string[];
  body: string;
};

export const EN_STORIES: EnglishStory[] = [
  {
    id: "en-l1-the-red-cup", level: 1, title: "The Red Cup",
    blurb: "A girl looks for her cup before breakfast.",
    topics: ["daily-life", "family"],
    body: `I have a red cup. I like my cup. It is big.

Today I do not see my cup. It is not on the table. It is not in the box.

Mom has my cup. She puts milk in it. "Here you go," she says. I am happy.`,
  },
  {
    id: "en-l1-my-dog-max", level: 1, title: "My Dog Max",
    blurb: "Max wants to play, and it is raining.",
    topics: ["daily-life", "nature"],
    body: `I have a dog. His name is Max. Max is small and brown.

Max likes to run. He likes to play with a ball. Today it is raining. We cannot go out.

I sit on the floor. Max sits with me. I give him the ball. He is happy, and I am happy too.`,
  },
  {
    id: "en-l2-the-bus-is-late", level: 2, title: "The Bus Is Late",
    blurb: "Waiting in the cold, Ben meets someone new.",
    topics: ["daily-life", "travel"],
    body: `Every morning Ben takes the bus to school. The bus comes at eight o'clock. Today it is eight fifteen, and the bus is not here.

It is cold. Ben puts his hands in his pockets. An old man stands next to him. "The bus is late again," the man says. He smiles.

They talk about the weather and about Ben's school. The man was a teacher many years ago. He taught math.

At eight thirty the bus comes. Ben gets on. He waves to the man. Now the late bus does not feel so bad.`,
  },
  {
    id: "en-l2-soup-for-grandma", level: 2, title: "Soup for Grandma",
    blurb: "Lily makes soup for the first time.",
    topics: ["food", "family"],
    body: `Grandma is sick. She stays in bed all day. Lily wants to help her.

"I can make soup," Lily says. Her dad laughs. "Can you cook?" he asks. "Not yet," Lily says. "But I can learn."

Dad helps her. They cut carrots, onions and potatoes. They put them in a pot with water and a little salt. The kitchen smells good.

After one hour the soup is ready. Lily carries a bowl to Grandma. Grandma eats it slowly. "This is the best soup in the world," she says. Lily knows it is not true, but she is very happy.`,
  },
  {
    id: "en-l3-the-wrong-train", level: 3, title: "The Wrong Train",
    blurb: "A small mistake turns into a free day by the sea.",
    topics: ["travel", "feelings"],
    body: `Anna was in a hurry. She ran into the station, saw a train on platform two and jumped on. The doors closed behind her.

Ten minutes later she looked out of the window. Where were the tall buildings? Where was the river? She only saw fields and cows. She was on the wrong train.

Anna felt silly. She asked a woman next to her, "Where does this train go?" The woman smiled. "To the sea. It's the last stop."

Anna thought about her plans. A meeting, a lot of emails, a sandwich at her desk. Then she thought about the sea. She had not seen it for two years.

She called her office and said she was sick. It was not completely true. That afternoon she walked on the beach, ate fish and chips and watched the waves. It was the best mistake she ever made.`,
  },
  {
    id: "en-l3-a-new-neighbor", level: 3, title: "A New Neighbor",
    blurb: "Loud music next door leads to an unexpected friend.",
    topics: ["daily-life", "feelings"],
    body: `A new family moved into the house next to ours in June. On the first night, we heard loud music until midnight. My father was angry. "I will talk to them tomorrow," he said.

The next morning he knocked on their door. A young man opened it. He was holding a guitar. "I'm sorry," he said before my father could speak. "Was it too loud? I'm a music student, and I have a big exam next week."

My father did not know what to say. He played the guitar too when he was young, but he stopped many years ago.

Now they practice together every Saturday afternoon, in our garage, with the door closed. My mother says the music is still too loud. But she always brings them lemonade.`,
  },
  {
    id: "en-l4-the-lost-wallet", level: 4, title: "The Lost Wallet",
    blurb: "A wallet on the sidewalk, and the choice that follows.",
    topics: ["daily-life", "feelings"],
    body: `On his way home from work, Sam noticed a brown wallet lying on the sidewalk. He picked it up and looked around, but the street was empty.

Inside there were three hundred dollars, a driver's license and a photo of two small children. The license belonged to a woman called Maria Lopez. Her address was on the other side of the city.

Sam stood there for a long time. His rent was due on Friday, and he did not have enough money. Nobody had seen him. It would be easy to keep the cash and drop the wallet in a mailbox.

Then he looked at the photo again. The children were wearing paper crowns, as if it were a birthday party.

He took the bus across the city and found the apartment. When Maria opened the door and saw the wallet, she started to cry. She had been saving that money for her son's birthday.

She tried to give Sam fifty dollars, but he refused. On the bus home he felt strangely light, even though his pockets were just as empty as before.`,
  },
  {
    id: "en-l4-learning-to-swim", level: 4, title: "Learning to Swim at Forty",
    blurb: "A grown man finally faces the deep end.",
    topics: ["sports", "health"],
    body: `David had always been afraid of water. As a child he had nearly drowned in a lake, and since then he had avoided swimming pools, beaches and even boats.

When his daughter joined a swimming club, he sat on the bench and watched. Every week she asked him the same question: "Dad, why don't you ever come in?" He always had an excuse.

On his fortieth birthday, he decided that he was tired of excuses. He signed up for lessons for adults. The first class was terrible. He stood in the shallow end, holding the wall, while his heart beat wildly.

The teacher was patient. "We are not in a hurry," she said. "Today, just put your face in the water."

It took him six weeks to float and three months to swim one length of the pool. It was not fast, and it was not pretty.

On the day he finally swam the whole length, his daughter was watching from the bench. She clapped louder than anyone.`,
  },
  {
    id: "en-l5-the-night-shift", level: 5, title: "The Night Shift",
    blurb: "A nurse and an old patient who cannot sleep.",
    topics: ["health", "work"],
    body: `By three in the morning, the hospital ward was quiet except for the soft beeping of machines. Grace had been working night shifts for almost a year, and she had come to enjoy these hours, when the corridors were empty and the patients were finally asleep.

All except Mr. Harris in room twelve. He was eighty-seven, recovering from a broken hip, and every night he pressed his call button at exactly the same time.

"I can't sleep," he would say. "Would you sit with me for a minute?"

At first Grace found it frustrating. There were charts to update and medicine to prepare. But gradually she began to look forward to their conversations. Mr. Harris had been a sailor, then a baker, then a bus driver, and he had a story about everything.

One night she found his bed empty. Her stomach dropped, until a colleague explained that his son had taken him home that evening.

On the table by the window he had left a note in shaky handwriting: "Thank you for the minutes. They added up to something."`,
  },
  {
    id: "en-l5-the-garden-plot", level: 5, title: "The Garden Plot",
    blurb: "Two strangers, one shared garden, and a summer of tomatoes.",
    topics: ["nature", "food"],
    body: `When the city opened a community garden on an empty lot behind the library, Mei applied immediately. She had grown up on a farm, and after five years in a small apartment, she missed the feeling of soil under her fingernails.

There were more applicants than plots, so the organizers made people share. Mei was paired with Frank, a retired electrician who admitted he had never grown anything in his life.

They disagreed about almost everything. Mei wanted neat rows; Frank preferred to plant wherever there was space. She watered in the morning; he insisted evening was better. For the first few weeks they communicated mostly through notes left under a stone.

Then, in July, a storm flattened half the garden. They arrived at the same time the next morning and, without discussing it, started repairing the damage together.

By August their plot was producing more tomatoes than either of them could eat. They set up a small table by the gate with a sign that said "Free. Take some." Every evening the table was empty, and every evening they agreed, more or less, on what to plant next.`,
  },
  {
    id: "en-l6-the-interview", level: 6, title: "The Interview",
    blurb: "A perfectly prepared candidate meets an unexpected question.",
    topics: ["work", "feelings"],
    body: `Nadia had prepared for the interview as if it were an exam. She had researched the company's history, memorized its annual figures and rehearsed answers to every question she could imagine, from her greatest weakness to where she saw herself in five years.

The interviewer, a tired-looking man in his fifties, glanced at her CV for a few seconds and then put it aside.

"Tell me about something you failed at," he said, "and didn't learn anything from."

Nadia hesitated. Her prepared answer about failure ended, as these answers always do, with a valuable lesson. This question seemed designed to make that impossible.

After a long pause, she told him about the year she had tried to learn the violin. She had practiced every day, hired a teacher and bought an expensive instrument, and at the end of it she still sounded like a door that needed oil. She had not discovered hidden talent, or patience, or anything else. She had simply stopped.

The interviewer laughed for the first time. "Finally," he said. "An honest answer. Most people turn every disaster into a motivational poster."

She got the job. Years later, when she was the one conducting interviews, she asked the same question, and she was always surprised by how few people could answer it.`,
  },
  {
    id: "en-l6-the-last-bookshop", level: 6, title: "The Last Bookshop on Mill Street",
    blurb: "An old shop, a rent increase, and a neighborhood that notices.",
    topics: ["culture", "work"],
    body: `For thirty-one years, Walter Brooks had run the small secondhand bookshop on Mill Street. Over that time, the neighborhood had changed almost beyond recognition: the hardware store had become a coffee chain, the bakery a phone repair shop, and the old cinema a block of expensive apartments.

So when a letter arrived announcing that his rent would double in January, Walter was disappointed but not exactly surprised. He calculated that he could survive perhaps four more months.

He put a modest sign in the window: "Closing at the end of the year. Thank you for everything." He expected a few sympathetic customers. He did not expect what happened next.

A teenager who had spent her childhood reading in the back corner posted a photo of the sign online. Within a week, the shop was busier than it had been in a decade. Former customers came back from other cities. A retired lawyer offered to negotiate with the landlord for free. A group of students organized a reading marathon that raised enough money to cover six months of rent.

The landlord, faced with a crowd of reporters and a surprisingly well-informed lawyer, eventually agreed to a smaller increase. Walter took down the sign and replaced it with another one: "Still here. Thanks to you."`,
  },
  {
    id: "en-l7-the-translator", level: 7, title: "The Translator",
    blurb: "Between two languages, a word that refuses to cross over.",
    topics: ["culture", "work", "literature"],
    body: `Elena had spent eleven months translating the novel, and only one word remained unresolved. It appeared on the final page, in the last line of dialogue, spoken by a grandmother to the grandson who is leaving their village forever. In the original language it meant, roughly, "the feeling of a place continuing without you."

There was no equivalent in English. Elena had filled a notebook with alternatives. "Absence" was too cold. "Longing" pointed in the wrong direction, from the person to the place rather than the reverse. A footnote would interrupt the most delicate moment in the book, and inventing a new word felt like cheating.

Her editor, sympathetic but pressed by a deadline, suggested she simply cut the line. "Readers won't miss what they never saw," he wrote.

Elena found that argument unbearable precisely because it was correct. Translation, she had come to believe, was largely the art of deciding which losses were acceptable. But this loss would change the ending: without the line, the grandmother's farewell became a simple goodbye instead of a quiet acknowledgment that life would go on, indifferent and generous, after the boy was gone.

In the end she rewrote the whole sentence rather than the word. The grandmother says: "The river will keep your place warm." It was not what the author had written. When Elena sent it to her, nervous, the author replied with a single line: "That is what I meant."`,
  },
  {
    id: "en-l7-weather-station", level: 7, title: "The Weather Station",
    blurb: "Six months on a remote island, measuring wind and silence.",
    topics: ["nature", "science", "adventure"],
    body: `The job advertisement had been unusually honest: six months on a remote island in the North Atlantic, recording temperature, wind speed and rainfall four times a day. No internet. A supply boat every three weeks, weather permitting. "Suitable for someone comfortable with their own company."

Tom had assumed he was such a person. He was an introvert, after all, and he liked long walks and longer books. Yet by the end of the first month, the silence had become something almost physical, pressing against his ears at night.

He began to talk to the instruments. He named the anemometer Harold and complained to it when the wind made his readings tedious. He kept a diary, which slowly turned from a record of events into an argument with himself.

What rescued him, unexpectedly, was the data. Somewhere in the second month he started to notice patterns: the way the pressure fell a few hours before the seabirds disappeared from the cliffs, the way certain clouds always arrived from the southwest a day before rain. The numbers stopped being a chore and became a conversation with the island.

When the boat came to collect him in autumn, the captain asked whether he had been lonely. Tom considered the question carefully. "At first," he said. "Then I realized I was outnumbered."`,
  },
  {
    id: "en-l8-the-apology", level: 8, title: "The Apology",
    blurb: "Twenty years after ruining his brother's wedding, Robert finally picks up the phone.",
    topics: ["family", "feelings"],
    body: `It took Robert three weeks and fourteen drafts to write a text message of fewer than fifty words. Every version sounded wrong. Some made excuses. Others were so dramatic that the apology seemed to be about him rather than his brother.

Twenty years earlier, at his brother Paul's wedding, Robert had given the best man's speech. He had been nervous, and he had drunk four glasses of champagne to help. In the middle of the speech, trying to be funny, he had told two hundred guests about Paul's ex-girlfriend. The bride had left the room in tears. Paul had not spoken to him since.

Now their mother was ill, and the doctors were talking in careful voices. Robert knew that if he waited any longer, they might meet again for the first time at a funeral.

In the end, he deleted all fourteen drafts and simply called.

Paul answered on the fourth ring. "Robert?" His voice was older, but it was the same.

"I'm sorry," said Robert. "About the speech. About everything. I was an idiot, and I've been an idiot for twenty years for not saying so."

There was a long silence. Robert could hear a television somewhere and a child laughing.

"You know the worst part?" Paul said at last. "The speech was actually quite funny. Until that bit."

Robert laughed, and then, to his surprise, found that he was crying.

"Mum's asked for us both on Sunday," said Paul. "Can you come?"

"Yes," said Robert. "Of course."

"Good," said Paul. "And Robert? You're not giving a speech."`,
  },
  {
    id: "en-l8-the-algorithm", level: 8, title: "The Algorithm",
    blurb: "Priya's loan model is a huge success. Then she discovers what it learned on its own.",
    topics: ["work", "science"],
    body: `The model had passed every test. Trained on ten years of loan applications, it predicted which customers would repay with an accuracy that made the bank's directors visibly delighted. At the launch meeting, someone opened a bottle of champagne.

Priya, who had led the project, should have been delighted too. Instead, she could not stop looking at one strange pattern in the results.

Applicants from certain postcodes were rejected far more often than others, even when their incomes and credit histories were almost identical. Nobody had told the model to consider postcodes. She had removed them from the data herself. But the model had found other clues: the distance to the nearest branch, the type of phone used to apply, the time of day the form was completed.

"It's learned where people live," she told her manager, Martin, the next morning. "And in this city, where people live tells you a lot about their background. We've built something that discriminates, and it's very good at hiding it."

Martin looked at the screen for a long time. "Can you prove it?"

"Give me a week."

It took her nine days. She tested the model with thousands of invented applicants who were identical except for the small details. The results were clear and impossible to ignore.

Martin read her report twice. Then he took it to the directors, who were considerably less delighted than before.

The launch was delayed by four months. Priya's team rebuilt the model and added regular checks for unfair patterns. It was slightly less accurate. It was also, for the first time, something she was proud of.

At the second launch, nobody opened champagne. But the director shook her hand and said, "Thank you for spoiling our party."`,
  },
  {
    id: "en-l9-the-cartographer", level: 9, title: "The Wedding Speech",
    blurb: "The best man has written the perfect speech. His phone is at the bottom of a lake.",
    topics: ["feelings", "humor", "family"],
    body: `Callum had spent six weeks writing the best man's speech for his oldest friend, Josh, and it was, in his own modest opinion, a masterpiece. It had jokes that built gently towards a big laugh. It had a touching story about the summer they were twelve. It had a carefully timed pause before the final line, which he had practised in the bathroom mirror until his flatmate begged him to stop. He had saved it on his phone, because paper was for amateurs.

At three o'clock on the wedding day, during the photographs beside the lake, the photographer asked the groomsmen to jump in the air at the same time. Callum jumped. His phone did not jump with him. It slid out of his jacket pocket, bounced once on the wooden jetty and disappeared into the dark green water with a small, polite splash.

For a moment, nobody moved. Then Josh, who had seen everything, started laughing so hard that the photographer had to wait for him to recover.

"Tell me you've got a copy," said Josh's brother.

Callum did not have a copy.

He spent the dinner in a state of quiet panic, trying to remember his jokes and finding that they had all gone into the lake with the phone. When the moment came, he stood up with nothing in his hands and two hundred faces looking at him.

So he told the truth. He told them about the speech, the six weeks and the splash. Then he told them about Josh, not in carefully practised sentences, but simply, as he really was: loyal, hopeless with directions and the kindest person Callum knew.

Afterwards, the bride's grandmother found him at the bar. "Best speech I've heard in fifty years," she said. "Lose your phone more often."`,
  },
  {
    id: "en-l9-the-understudy", level: 9, title: "The Understudy",
    blurb: "Claire has waited backstage for eight months. Tonight, it's finally her turn.",
    topics: ["arts", "work", "feelings"],
    body: `For eight months, Claire had attended every performance of the play without once stepping onto the stage. As the understudy for the lead role, she had memorised every line, every movement and every change of costume. She rehearsed alone in an empty studio on Tuesday afternoons and watched every show from the side of the stage, mouthing the words in the dark.

The star of the show, an actress called Vanessa Hart, had never missed a single performance. She was famous for it. "Vanessa would perform with a broken leg," the director liked to say. Claire had begun to believe that she would spend her entire career watching from the side.

Then, on a wet Thursday in February, ten minutes before the curtain went up, the stage manager ran into the dressing room. "Vanessa's lost her voice," she said. "Completely. You're on."

Claire's hands began to shake so badly that she could not fasten her dress. A costume assistant did it for her, quickly and without speaking. Somewhere, a voice announced over the speakers that tonight the role would be played by Claire Morgan. She heard a small, disappointed sigh from the audience. It was the loneliest sound she had ever heard.

She walked onto the stage. The lights were much brighter than she had imagined. For one terrible second, her mind was completely empty.

Then the other actor said his first line, and her own answer came back to her, as naturally as breathing.

She did not remember much of the next two hours. She remembered the laughter in the second scene, which came earlier and louder than it ever did for Vanessa. She remembered the silence during the final speech.

And she remembered the moment at the end, when the audience stood up, and somebody in the third row shouted her name.`,
  },
  {
    id: "en-l10-on-boredom", level: 10, title: "The Phone-Free Weekend",
    blurb: "The Okafor family bets they can survive a weekend with no screens. Dad has a secret.",
    topics: ["family", "science", "humor"],
    body: `It began as a joke at Sunday lunch. Fourteen-year-old Ada complained that her parents were always on their phones, which was rich, her father pointed out, coming from someone who had once watched videos for six hours without blinking. The argument escalated until her mother, exasperated, proposed a challenge. Next weekend, from Friday at six until Sunday at six, nobody in the house would touch a phone, a tablet, a laptop or a television. The first person to break the rule would do the washing-up for a month.

Everyone agreed, partly out of pride and partly because nobody believed the others would last.

On Friday evening, they placed four phones in a shoebox on top of the fridge. The silence that followed was strange and slightly alarming. Ada's younger brother, Tobi, walked from room to room as though he had lost something. Their mother picked up a novel she had been meaning to read for two years. Their father went into the garden and stared at it, then came back inside and asked, quite seriously, what people used to do on Friday nights before the internet. Nobody could remember.

By Saturday morning, something unexpected was happening. They were talking. They played a board game that had been in the cupboard since Christmas, and Tobi won and was unbearable about it. They walked to the park and fed ducks. In the afternoon, Ada and her mother baked a cake, which collapsed, and they laughed until they cried.

On Saturday night, at eleven, Ada came downstairs for a glass of water and found her father in the dark kitchen, standing very still beside the fridge.

He was holding a small glowing rectangle.

"It's the football scores," he whispered. "It was the cup final."

Ada looked at him for a long, judicial moment. "One month," she said. "Starting tomorrow. And I want to know the score."`,
  },
  {
    id: "en-l10-the-inheritance", level: 10, title: "The Inheritance",
    blurb: "Three siblings who never agree must divide their mother's house. There's one condition.",
    topics: ["family", "feelings", "humor"],
    body: `The will was perfectly clear, which, as the lawyer observed with a tired smile, rarely prevents an argument and sometimes starts one. The house on Alder Lane was to be divided equally among the three children, who were now in their fifties and had not spent more than an hour in the same room, voluntarily, for over a decade.

Margaret, the eldest, wanted to sell it immediately. She lived in London, worked long hours and had a mortgage. James, the middle child, wanted to keep it and rent it out, because property, he said, was the only sensible investment left. Ruth, the youngest, who lived ten minutes away and had looked after their mother for the last three years, said nothing at all, which the others found more irritating than any opinion.

There was, however, one condition. Before anything could be decided, the three of them had to spend a single weekend in the house together and clear out the attic. Their mother had written this in her own hand at the bottom of the will, underlined twice.

"She's doing this on purpose," said James.

"Of course she is," said Margaret.

The attic was full of boxes. Inside them, the three siblings found their entire childhood: school reports, broken toys, a terrible painting James had made of the family dog, and Margaret's diary from 1984, which Ruth read aloud while Margaret tried to grab it.

At first they argued about everything, from who had broken the dog painting to who had been their mother's favourite. By Saturday night, they were sitting on the attic floor eating fish and chips, laughing harder than they had in thirty years.

They sold the house in the spring and divided the money equally, as instructed. But they kept the attic boxes, and they now meet every summer to argue about whose turn it is to store them.`,
  },
];

/** Topics for the shared library filters (Home topic strip). */
export const EN_TOPICS: Record<string, string[]> = Object.fromEntries(EN_STORIES.map((s) => [s.id, s.topics]));

/** Rows for the app catalog. `level` drives the English level picker and card badge. */
export const EN_STORY_TEXTS: LibraryText[] = EN_STORIES.map((s, i) => ({
  id: s.id,
  lang: "en",
  level: s.level,
  title: s.title,
  blurb: s.blurb,
  body: s.body.trim(),
  kind: "sample",
  category: "graded",
  featured: false,
  createdAt: 200_000 + i,
  readAt: null,
  bookmark: null,
  source: "Original (Duki) · AI-drafted",
}));
