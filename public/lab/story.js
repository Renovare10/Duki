/* Duki Lab: i+1 story prototype (TEST preview only).
 * Standalone: no imports from the Duki app, no IndexedDB, no network calls.
 * Counters live in memory and in localStorage key "duki-lab-iplus1" only. */
(function () {
  "use strict";

  // ---- Glossary (hanzi -> [pinyin, gloss]) ----------------------------------
  var G = {
    "小明": ["Xiǎo Míng", "Xiao Ming (a name)"], "小红": ["Xiǎo Hóng", "Xiao Hong (a name)"],
    "一": ["yī", "one"], "久": ["jiǔ", "a long time"], "五": ["wǔ", "five"],
    "进来": ["jìnlái", "to come in"], "进去": ["jìnqù", "to go in"], "左": ["zuǒ", "left"],
    "瓶": ["píng", "(measure word for bottles)"], "找到": ["zhǎodào", "to find"],
    "今天": ["jīntiān", "today"], "早上": ["zǎoshang", "morning"], "晚上": ["wǎnshang", "evening"],
    "下午": ["xiàwǔ", "afternoon"], "明天": ["míngtiān", "tomorrow"], "我": ["wǒ", "I, me"],
    "你": ["nǐ", "you"], "他": ["tā", "he, him"], "她": ["tā", "she, her"], "我们": ["wǒmen", "we, us"],
    "朋友": ["péngyou", "friend"], "老师": ["lǎoshī", "teacher"], "妈妈": ["māma", "mom"],
    "爸爸": ["bàba", "dad"], "哥哥": ["gēge", "older brother"], "学校": ["xuéxiào", "school"],
    "图书馆": ["túshūguǎn", "library"], "教室": ["jiàoshì", "classroom"], "公园": ["gōngyuán", "park"],
    "家": ["jiā", "home, family"], "去": ["qù", "to go"], "来": ["lái", "to come"],
    "回家": ["huí jiā", "to go home"], "走": ["zǒu", "to walk, to go"], "跑": ["pǎo", "to run"],
    "看": ["kàn", "to look, to read"], "看见": ["kànjiàn", "to see"], "说": ["shuō", "to say"],
    "问": ["wèn", "to ask"], "叫": ["jiào", "to call, to be called"], "听": ["tīng", "to listen"],
    "想": ["xiǎng", "to want, to think"], "要": ["yào", "to want, will"], "知道": ["zhīdào", "to know"],
    "等": ["děng", "to wait"], "坐": ["zuò", "to sit, to ride"], "吃": ["chī", "to eat"],
    "喝": ["hē", "to drink"], "买": ["mǎi", "to buy"], "给": ["gěi", "to give"], "找": ["zhǎo", "to look for"],
    "拿": ["ná", "to take, to hold"], "开": ["kāi", "to open, to start"], "开始": ["kāishǐ", "to begin"],
    "是": ["shì", "to be"], "在": ["zài", "at, in; to be (located)"], "有": ["yǒu", "to have, there is"],
    "没有": ["méiyǒu", "to not have"], "不": ["bù", "not"], "没": ["méi", "not (past)"],
    "很": ["hěn", "very"], "也": ["yě", "also"], "都": ["dōu", "all, both"], "就": ["jiù", "then, right away"],
    "还": ["hái", "still, also"], "又": ["yòu", "again"], "再": ["zài", "again"], "一起": ["yìqǐ", "together"],
    "可以": ["kěyǐ", "can, may"], "能": ["néng", "can, be able to"], "会": ["huì", "can, will"],
    "的": ["de", "(possessive / descriptive particle)"], "了": ["le", "(completed action particle)"],
    "吗": ["ma", "(question particle)"], "呢": ["ne", "(question / continuation particle)"],
    "吧": ["ba", "(suggestion particle)"], "和": ["hé", "and"], "但是": ["dànshì", "but"],
    "因为": ["yīnwèi", "because"], "所以": ["suǒyǐ", "so, therefore"], "然后": ["ránhòu", "then, after that"],
    "可是": ["kěshì", "but"], "跟": ["gēn", "with"], "对": ["duì", "to, toward; right"],
    "这": ["zhè", "this"], "那": ["nà", "that"], "这里": ["zhèlǐ", "here"], "那里": ["nàlǐ", "there"],
    "哪里": ["nǎlǐ", "where"], "怎么": ["zěnme", "how"], "什么": ["shénme", "what"],
    "谁": ["shéi", "who"], "一个": ["yí ge", "one (of something)"], "个": ["gè", "(measure word)"],
    "两": ["liǎng", "two"], "三": ["sān", "three"], "点": ["diǎn", "o'clock; a bit"], "时候": ["shíhou", "time, moment"],
    "书": ["shū", "book"], "本": ["běn", "(measure word for books)"], "包": ["bāo", "bag"],
    "手机": ["shǒujī", "mobile phone"], "水": ["shuǐ", "water"], "茶": ["chá", "tea"], "饭": ["fàn", "meal, rice"],
    "面包": ["miànbāo", "bread"], "苹果": ["píngguǒ", "apple"], "猫": ["māo", "cat"], "狗": ["gǒu", "dog"],
    "路": ["lù", "road, way"], "左边": ["zuǒbian", "left side"], "右边": ["yòubian", "right side"],
    "前面": ["qiánmiàn", "in front"], "后面": ["hòumiàn", "behind"], "里面": ["lǐmiàn", "inside"],
    "外面": ["wàimiàn", "outside"], "门口": ["ménkǒu", "doorway, entrance"], "门": ["mén", "door"],
    "大": ["dà", "big"], "小": ["xiǎo", "small"], "好": ["hǎo", "good"], "高兴": ["gāoxìng", "happy"],
    "快": ["kuài", "fast; soon"], "慢": ["màn", "slow"], "新": ["xīn", "new"], "老": ["lǎo", "old"],
    "人": ["rén", "person"], "学生": ["xuésheng", "student"], "课": ["kè", "class, lesson"],
    "考试": ["kǎoshì", "exam"], "作业": ["zuòyè", "homework"], "名字": ["míngzi", "name"],
    "谢谢": ["xièxie", "thank you"], "不客气": ["bú kèqi", "you're welcome"], "对不起": ["duìbuqǐ", "sorry"],
    "没关系": ["méi guānxi", "it's okay"], "你好": ["nǐ hǎo", "hello"], "再见": ["zàijiàn", "goodbye"],
    "请": ["qǐng", "please"], "一下": ["yíxià", "a little, briefly"], "一点儿": ["yìdiǎnr", "a little"],
    "太": ["tài", "too"], "别": ["bié", "don't"], "已经": ["yǐjīng", "already"], "正在": ["zhèngzài", "in the middle of"],
    "到": ["dào", "to arrive"], "从": ["cóng", "from"], "往": ["wǎng", "toward"], "上": ["shàng", "up, on"],
    "下": ["xià", "down, under"], "里": ["lǐ", "inside"], "过": ["guò", "to pass; (past experience)"],
    "着": ["zhe", "(ongoing action particle)"], "得": ["de", "(complement particle)"],
    "地": ["de", "(adverb particle)"], "做": ["zuò", "to do, to make"], "写": ["xiě", "to write"],
    "读": ["dú", "to read"], "学习": ["xuéxí", "to study"], "喜欢": ["xǐhuan", "to like"],
    "玩": ["wán", "to play"], "睡": ["shuì", "to sleep"], "起床": ["qǐchuáng", "to get up"],
    "电话": ["diànhuà", "phone call"], "打": ["dǎ", "to hit; to make (a call)"], "帮": ["bāng", "to help"],
    "带": ["dài", "to bring, to take along"], "送": ["sòng", "to give, to send"], "车": ["chē", "vehicle, car"],
    "公交车": ["gōngjiāochē", "bus"], "站": ["zhàn", "stop, station; to stand"], "晚": ["wǎn", "late"],
    "早": ["zǎo", "early"], "时间": ["shíjiān", "time"], "分钟": ["fēnzhōng", "minute"],
    "小时": ["xiǎoshí", "hour"], "天": ["tiān", "day; sky"], "年": ["nián", "year"],
    "伞": ["sǎn", "umbrella"], "下雨": ["xià yǔ", "to rain"], "雨": ["yǔ", "rain"],
    "累": ["lèi", "tired"], "饿": ["è", "hungry"], "笑": ["xiào", "to smile, to laugh"],
    "哭": ["kū", "to cry"], "担心": ["dānxīn", "to worry"], "错": ["cuò", "wrong"],
    "走错": ["zǒu cuò", "to take the wrong way"], "地方": ["dìfang", "place"], "旁边": ["pángbiān", "beside"],
    "老人": ["lǎorén", "old person"], "孩子": ["háizi", "child"], "店": ["diàn", "shop"],
    "商店": ["shāngdiàn", "shop, store"], "书店": ["shūdiàn", "bookstore"], "超市": ["chāoshì", "supermarket"],
    "钱": ["qián", "money"], "块": ["kuài", "(measure word: piece; yuan)"], "多少": ["duōshao", "how many"],
    "多": ["duō", "many, much"], "少": ["shǎo", "few, little"], "几": ["jǐ", "how many, a few"],
    "现在": ["xiànzài", "now"], "马上": ["mǎshàng", "right away"], "先": ["xiān", "first"],
    "最后": ["zuìhòu", "finally"], "第一次": ["dì-yī cì", "the first time"], "次": ["cì", "(measure word: times)"],
    "用": ["yòng", "to use"], "放": ["fàng", "to put"], "进": ["jìn", "to enter"], "出": ["chū", "to go out"],
    "出来": ["chūlái", "to come out"], "回来": ["huílái", "to come back"], "回去": ["huíqù", "to go back"],
    "过来": ["guòlái", "to come over"], "过去": ["guòqù", "to go over; the past"], "告诉": ["gàosu", "to tell"],
    "觉得": ["juéde", "to feel, to think"], "明白": ["míngbai", "to understand"], "完": ["wán", "to finish"],
    "以后": ["yǐhòu", "after, later"], "以前": ["yǐqián", "before"], "时候": ["shíhou", "time"],
    "要是": ["yàoshi", "if"], "如果": ["rúguǒ", "if"], "只": ["zhǐ", "only"], "最": ["zuì", "most"],
    "真": ["zhēn", "really"], "啊": ["a", "(exclamation particle)"], "哦": ["ò", "oh"],
    "它": ["tā", "it"], "它们": ["tāmen", "they (things/animals)"], "他们": ["tāmen", "they"],
    "自己": ["zìjǐ", "oneself"], "别人": ["biérén", "other people"], "每": ["měi", "every"],
    "一边": ["yìbiān", "on one side; while"], "边": ["biān", "side"], "桌子": ["zhuōzi", "table"],
    "椅子": ["yǐzi", "chair"], "房间": ["fángjiān", "room"], "楼": ["lóu", "building, floor"],
    "楼上": ["lóu shàng", "upstairs"], "楼下": ["lóu xià", "downstairs"], "钥匙": ["yàoshi", "key"],
    "书包": ["shūbāo", "schoolbag"], "本子": ["běnzi", "notebook"], "笔": ["bǐ", "pen"],
    "纸": ["zhǐ", "paper"], "信": ["xìn", "letter"], "照片": ["zhàopiàn", "photo"],
    "地图": ["dìtú", "map"], "城市": ["chéngshì", "city"], "街": ["jiē", "street"],
    "路口": ["lùkǒu", "intersection"], "红绿灯": ["hónglǜdēng", "traffic light"],
    "一直": ["yìzhí", "straight; continuously"], "转": ["zhuǎn", "to turn"], "停": ["tíng", "to stop"],
    "见面": ["jiànmiàn", "to meet"], "见": ["jiàn", "to see, to meet"], "认识": ["rènshi", "to know (a person)"],
    "介绍": ["jièshào", "to introduce"], "欢迎": ["huānyíng", "welcome"], "请坐": ["qǐng zuò", "please sit"],
    "帮忙": ["bāngmáng", "to help"], "问题": ["wèntí", "question, problem"], "办法": ["bànfǎ", "way, method"],
    "事情": ["shìqing", "matter, thing"], "东西": ["dōngxi", "thing"], "意思": ["yìsi", "meaning"],
    "一样": ["yíyàng", "same"], "不同": ["bùtóng", "different"], "特别": ["tèbié", "especially"],
    "非常": ["fēicháng", "extremely"], "更": ["gèng", "more"], "比": ["bǐ", "compared to"],
    "为": ["wèi", "for"], "为了": ["wèile", "in order to"], "让": ["ràng", "to let, to make"],
    "把": ["bǎ", "(marks the object)"], "被": ["bèi", "(passive marker)"], "向": ["xiàng", "toward"],
    "离": ["lí", "away from"], "远": ["yuǎn", "far"], "近": ["jìn", "near"], "长": ["cháng", "long"],
    "短": ["duǎn", "short"], "高": ["gāo", "tall, high"], "冷": ["lěng", "cold"], "热": ["rè", "hot"],
    "白": ["bái", "white"], "黑": ["hēi", "black"], "红": ["hóng", "red"], "蓝色": ["lánsè", "blue"],
    "颜色": ["yánsè", "color"], "穿": ["chuān", "to wear"], "衣服": ["yīfu", "clothes"],
    "帽子": ["màozi", "hat"], "鞋子": ["xiézi", "shoes"], "手": ["shǒu", "hand"], "头": ["tóu", "head"],
    "眼睛": ["yǎnjing", "eye"], "嘴": ["zuǐ", "mouth"], "心": ["xīn", "heart"],
    "哥哥": ["gēge", "older brother"], "姐姐": ["jiějie", "older sister"], "弟弟": ["dìdi", "younger brother"],
    "妹妹": ["mèimei", "younger sister"], "爷爷": ["yéye", "grandpa"], "奶奶": ["nǎinai", "grandma"],
    "医生": ["yīshēng", "doctor"], "医院": ["yīyuàn", "hospital"], "生日": ["shēngrì", "birthday"],
    "礼物": ["lǐwù", "gift"], "蛋糕": ["dàngāo", "cake"], "快乐": ["kuàilè", "happy"],
    "祝": ["zhù", "to wish"], "节日": ["jiérì", "festival, holiday"], "周末": ["zhōumò", "weekend"],
    "星期": ["xīngqī", "week"], "月": ["yuè", "month, moon"], "号": ["hào", "number; day of month"],
    "上午": ["shàngwǔ", "morning (before noon)"], "中午": ["zhōngwǔ", "noon"], "半夜": ["bànyè", "midnight"],
    "刚才": ["gāngcái", "just now"], "刚": ["gāng", "just"], "一直": ["yìzhí", "straight; all along"],
    "后来": ["hòulái", "later, afterwards"], "原来": ["yuánlái", "originally; so it turns out"],
    "其实": ["qíshí", "actually"], "当然": ["dāngrán", "of course"], "可能": ["kěnéng", "maybe"],
    "一定": ["yídìng", "certainly"], "应该": ["yīnggāi", "should"], "必须": ["bìxū", "must"],
    "不用": ["búyòng", "no need"], "需要": ["xūyào", "to need"], "希望": ["xīwàng", "to hope"],
    "决定": ["juédìng", "to decide"], "打算": ["dǎsuàn", "to plan"], "准备": ["zhǔnbèi", "to prepare"],
    "练习": ["liànxí", "to practice"], "复习": ["fùxí", "to review"], "考试": ["kǎoshì", "exam"],
    "回答": ["huídá", "to answer"], "答案": ["dá'àn", "answer"], "问题": ["wèntí", "question"],
    "对": ["duì", "correct; toward"], "不对": ["bú duì", "not right"], "错了": ["cuò le", "wrong"],
    "慢慢": ["mànmàn", "slowly"], "快快": ["kuàikuài", "quickly"], "好好": ["hǎohǎo", "well, properly"],
    "常常": ["chángcháng", "often"], "经常": ["jīngcháng", "often"], "有时候": ["yǒushíhou", "sometimes"],
    "从来": ["cónglái", "always, ever"], "总是": ["zǒngshì", "always"], "一直": ["yìzhí", "straight"],
    "忽然": ["hūrán", "suddenly"], "突然": ["tūrán", "suddenly"], "终于": ["zhōngyú", "finally"],
    "一边": ["yìbiān", "while"], "同时": ["tóngshí", "at the same time"], "一起": ["yìqǐ", "together"],
    "一个人": ["yí ge rén", "alone, one person"], "大家": ["dàjiā", "everyone"], "别人": ["biérén", "others"],
    "这里": ["zhèlǐ", "here"], "那儿": ["nàr", "there"], "这儿": ["zhèr", "here"], "哪儿": ["nǎr", "where"],
    "旁边": ["pángbiān", "beside"], "中间": ["zhōngjiān", "middle"], "对面": ["duìmiàn", "opposite side"],
    "附近": ["fùjìn", "nearby"], "周围": ["zhōuwéi", "surroundings"], "地方": ["dìfang", "place"],
    "房间": ["fángjiān", "room"], "客厅": ["kètīng", "living room"], "厨房": ["chúfáng", "kitchen"],
    "卧室": ["wòshì", "bedroom"], "卫生间": ["wèishēngjiān", "bathroom"], "窗户": ["chuānghu", "window"],
    "灯": ["dēng", "light, lamp"], "床": ["chuáng", "bed"], "电视": ["diànshì", "TV"],
    "电脑": ["diànnǎo", "computer"], "电影": ["diànyǐng", "movie"], "音乐": ["yīnyuè", "music"],
    "歌": ["gē", "song"], "唱": ["chàng", "to sing"], "跳": ["tiào", "to jump, to dance"],
    "跳舞": ["tiàowǔ", "to dance"], "游泳": ["yóuyǒng", "to swim"], "运动": ["yùndòng", "exercise, sport"],
    "跑步": ["pǎobù", "to run, jogging"], "打球": ["dǎ qiú", "to play ball"], "球": ["qiú", "ball"],
    "比赛": ["bǐsài", "match, competition"], "赢": ["yíng", "to win"], "输": ["shū", "to lose"],
    "旅行": ["lǚxíng", "to travel"], "飞机": ["fēijī", "airplane"], "火车": ["huǒchē", "train"],
    "地铁": ["dìtiě", "subway"], "出租车": ["chūzūchē", "taxi"], "自行车": ["zìxíngchē", "bicycle"],
    "票": ["piào", "ticket"], "机场": ["jīchǎng", "airport"], "车站": ["chēzhàn", "station"],
    "饭店": ["fàndiàn", "restaurant, hotel"], "餐厅": ["cāntīng", "restaurant"], "菜单": ["càidān", "menu"],
    "菜": ["cài", "dish, vegetable"], "米饭": ["mǐfàn", "cooked rice"], "面条": ["miàntiáo", "noodles"],
    "饺子": ["jiǎozi", "dumplings"], "鸡蛋": ["jīdàn", "egg"], "牛奶": ["niúnǎi", "milk"],
    "咖啡": ["kāfēi", "coffee"], "果汁": ["guǒzhī", "juice"], "水果": ["shuǐguǒ", "fruit"],
    "香蕉": ["xiāngjiāo", "banana"], "西瓜": ["xīguā", "watermelon"], "糖": ["táng", "sugar, candy"],
    "好吃": ["hǎochī", "tasty"], "好喝": ["hǎohē", "tasty (drink)"], "饱": ["bǎo", "full (from eating)"],
    "渴": ["kě", "thirsty"], "甜": ["tián", "sweet"], "辣": ["là", "spicy"], "咸": ["xián", "salty"],
    "干净": ["gānjìng", "clean"], "脏": ["zāng", "dirty"], "安静": ["ānjìng", "quiet"],
    "热闹": ["rènao", "lively"], "漂亮": ["piàoliang", "pretty"], "好看": ["hǎokàn", "good-looking"],
    "可爱": ["kě'ài", "cute"], "聪明": ["cōngming", "smart"], "努力": ["nǔlì", "hardworking"],
    "认真": ["rènzhēn", "conscientious"], "客气": ["kèqi", "polite"], "热情": ["rèqíng", "warm, enthusiastic"],
    "难过": ["nánguò", "sad"], "生气": ["shēngqì", "angry"], "害怕": ["hàipà", "afraid"],
    "紧张": ["jǐnzhāng", "nervous"], "放心": ["fàngxīn", "to feel relieved"], "舒服": ["shūfu", "comfortable"],
    "生病": ["shēngbìng", "to get sick"], "疼": ["téng", "painful"], "药": ["yào", "medicine"],
    "休息": ["xiūxi", "to rest"], "帮忙": ["bāngmáng", "to help"], "照顾": ["zhàogù", "to take care of"],
    "注意": ["zhùyì", "to pay attention"], "小心": ["xiǎoxīn", "careful"], "安全": ["ānquán", "safe"],
    "危险": ["wēixiǎn", "dangerous"], "容易": ["róngyì", "easy"], "难": ["nán", "difficult"],
    "简单": ["jiǎndān", "simple"], "重要": ["zhòngyào", "important"], "有意思": ["yǒu yìsi", "interesting"],
    "意思": ["yìsi", "meaning"], "办法": ["bànfǎ", "method"], "方法": ["fāngfāng", "method"],
    "办法": ["bànfǎ", "way"], "主意": ["zhǔyi", "idea"], "想法": ["xiǎngfǎ", "idea, thought"],
    "机会": ["jīhuì", "opportunity"], "事情": ["shìqing", "matter"], "情况": ["qíngkuàng", "situation"],
    "原因": ["yuányīn", "reason"], "结果": ["jiéguǒ", "result"], "关系": ["guānxi", "relationship"],
    "影响": ["yǐngxiǎng", "influence"], "变化": ["biànhuà", "change"], "发展": ["fāzhǎn", "development"],
    "社会": ["shèhuì", "society"], "世界": ["shìjiè", "world"], "国家": ["guójiā", "country"],
    "中国": ["Zhōngguó", "China"], "美国": ["Měiguó", "USA"], "汉语": ["Hànyǔ", "Chinese (language)"],
    "中文": ["Zhōngwén", "Chinese (language)"], "英语": ["Yīngyǔ", "English"], "字": ["zì", "character"],
    "汉字": ["Hànzì", "Chinese character"], "句子": ["jùzi", "sentence"], "文章": ["wénzhāng", "article"],
    "新闻": ["xīnwén", "news"], "报纸": ["bàozhǐ", "newspaper"], "杂志": ["zázhì", "magazine"],
    "故事": ["gùshi", "story"], "历史": ["lìshǐ", "history"], "文化": ["wénhuà", "culture"],
    "数学": ["shùxué", "math"], "科学": ["kēxué", "science"], "课": ["kè", "class"],
    "上课": ["shàngkè", "to go to class"], "下课": ["xiàkè", "class is over"], "放学": ["fàngxué", "school lets out"],
    "上学": ["shàngxué", "to go to school"], "开学": ["kāixué", "school starts"], "放假": ["fàngjià", "to have a holiday"],
    "请假": ["qǐngjià", "to ask for leave"], "迟到": ["chídào", "to be late"], "作业": ["zuòyè", "homework"],
    "成绩": ["chéngjì", "grade, score"], "练习": ["liànxí", "exercise, practice"],
    "同学": ["tóngxué", "classmate"], "班": ["bān", "class (group)"], "办公室": ["bàngōngshì", "office"],
    "公司": ["gōngsī", "company"], "工作": ["gōngzuò", "work, job"], "上班": ["shàngbān", "to go to work"],
    "下班": ["xiàbān", "to get off work"], "经理": ["jīnglǐ", "manager"], "会议": ["huìyì", "meeting"],
    "打电话": ["dǎ diànhuà", "to make a phone call"], "发": ["fā", "to send"], "收": ["shōu", "to receive"],
    "邮件": ["yóujiàn", "mail"], "地址": ["dìzhǐ", "address"], "号码": ["hàomǎ", "number"],
    "网络": ["wǎngluò", "network, internet"], "上网": ["shàngwǎng", "to go online"],
    "照片": ["zhàopiàn", "photo"], "拍照": ["pāizhào", "to take a photo"], "照相机": ["zhàoxiàngjī", "camera"],
    "旁边": ["pángbiān", "beside"], "附近": ["fùjìn", "nearby"],

    // target words
    "迷路": ["mílù", "to get lost, to lose one's way"],
    "顺便": ["shùnbiàn", "while you're at it; conveniently on the way"],
    "着急": ["zháojí", "anxious, worried; in a hurry"],
    "记得": ["jìde", "to remember"]
  };

  var TARGETS = ["迷路", "顺便", "着急", "记得"];

  // Sentences are written with "|" between words so segmentation is exact.
  var STORY = {
    title: "小明和图书馆",
    sentences: [
      "今天|下午|，|小明|第一次|去|学校|的|图书馆|。",
      "图书馆|很|大|。|小明|想|找|一|本|书|，|但是|他|走|了|很|久|，|迷路|了|。",
      "他|看|看|左边|，|又|看|看|右边|，|不|知道|门口|在|哪里|。",
      "小明|很|着急|，|因为|他|要|在|五|点|回家|。",
      "一|个|老师|看见|他|，|问|：“|你|迷路|了|吗|？”|",
      "小明|说|：“|是|的|，|我|迷路|了|。|我|很|着急|。”|",
      "老师|说|：“|别|着急|。|你|记得|你|从|哪里|进来|吗|？”|",
      "小明|想|了|想|，|说|：“|我|记得|，|门口|在|一|楼|。”|",
      "老师|说|：“|我|要|去|一|楼|，|可以|顺便|带|你|去|门口|。”|",
      "小明|很|高兴|，|说|：“|太|好|了|！|老师|，|我|明天|来|，|顺便|还书|。”|",
      "他们|一起|走|到|门口|。|小明|不|着急|了|。",
      "他|记得|：|迷路|的|时候|，|可以|问|别人|。"
    ]
  };

  // Delay activity: comprehension questions in English, story text hidden.
  var DELAY = [
    { q: "Where did Xiao Ming go this afternoon?", choices: ["The library", "The park", "A shop", "Home"], answer: 0 },
    { q: "Why was Xiao Ming worried?", choices: ["He lost his book", "He had to be home by five", "It was raining", "He was hungry"], answer: 1 },
    { q: "Who helped Xiao Ming?", choices: ["His mom", "A friend", "A teacher", "His brother"], answer: 2 },
    { q: "Where was the entrance?", choices: ["On the second floor", "On the first floor", "Behind the school", "Next to the park"], answer: 1 }
  ];

  // Fresh transfer passage: same target words, new situation.
  var TRANSFER = {
    title: "小红的新城市",
    sentences: [
      "小红|今天|来|到|一|个|新|城市|。",
      "她|想|去|朋友|的|家|，|但是|她|没有|地图|。",
      "她|走|了|很|久|，|迷路|了|。",
      "天|快|黑|了|，|小红|很|着急|。",
      "她|看见|一|个|商店|，|进去|问|：“|你|知道|公园|路|在|哪里|吗|？”|",
      "商店|的|人|说|：“|我|记得|公园|路|。|你|一直|走|，|在|红绿灯|往|左|转|。”|",
      "小红|说|：“|谢谢|！|我|也|想|买|一|瓶|水|，|顺便|买|一|个|面包|。”|",
      "她|买|了|水|和|面包|，|然后|找到|了|朋友|的|家|。",
      "小红|不|着急|了|。|她|记得|那|个|商店|的|人|。"
    ]
  };

  // ---- State & counters -----------------------------------------------------
  var KEY = "duki-lab-iplus1";
  var STEPS = ["intro", "story", "delay", "recall", "transfer", "summary"];
  var state = load() || fresh();

  function fresh() {
    return {
      step: 0,
      reveals: {},          // word -> tap count
      revealsByStep: {},    // step name -> { word: count }
      timeMs: {},           // step name -> ms spent
      delay: [],            // {q, choice, correct}
      recall: [],           // {word, kind, choice, correct, ms}
      startedAt: Date.now()
    };
  }
  function load() {
    try { var s = localStorage.getItem(KEY); return s ? JSON.parse(s) : null; } catch (e) { return null; }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
  }

  var stepEnteredAt = Date.now();
  function addTime() {
    var name = STEPS[state.step];
    state.timeMs[name] = (state.timeMs[name] || 0) + (Date.now() - stepEnteredAt);
    stepEnteredAt = Date.now();
  }
  window.addEventListener("pagehide", function () { addTime(); save(); });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) { addTime(); save(); } else { stepEnteredAt = Date.now(); }
  });

  function countReveal(word) {
    state.reveals[word] = (state.reveals[word] || 0) + 1;
    var sn = STEPS[state.step];
    state.revealsByStep[sn] = state.revealsByStep[sn] || {};
    state.revealsByStep[sn][word] = (state.revealsByStep[sn][word] || 0) + 1;
    save();
  }

  // ---- Rendering helpers ----------------------------------------------------
  var app = document.getElementById("app");
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function isPunc(t) { return /^[，。？！：；、“”‘’（）《》…—,.?!;:]+$/.test(t); }

  function progress() {
    var h = '<div class="banner">Duki Lab · TEST preview · synthetic story · nothing is saved to Duki</div><div class="steps">';
    for (var i = 0; i < STEPS.length; i++) h += '<span class="' + (i <= state.step ? "on" : "") + '"></span>';
    return h + "</div>";
  }

  function passageHTML(p) {
    var h = '<h1>' + esc(p.title) + '</h1><div class="card zh" id="passage">';
    p.sentences.forEach(function (s, si) {
      h += '<div class="sent">';
      // Small nowrap clusters: word + following closing punctuation; an opening quote joins the next word.
      var clusters = [], lead = [], open = null;
      function flush() { if (open) { clusters.push(open); open = null; } }
      s.split("|").filter(Boolean).forEach(function (t, ti) {
        if (isPunc(t)) {
          var oi = t.search(/[“‘]/);
          if (oi >= 0) {                       // e.g. ：“  -> prefix stays with previous word, quote leads next word
            var pre = t.slice(0, oi);
            if (pre) { if (open) open.push({ t: pre, p: true }); else if (clusters.length) clusters[clusters.length - 1].push({ t: pre, p: true }); else lead.push({ t: pre, p: true }); }
            flush();
            lead.push({ t: t.slice(oi), p: true });
            return;
          }
          if (open) open.push({ t: t, p: true });
          else if (clusters.length) clusters[clusters.length - 1].push({ t: t, p: true });
          else lead.push({ t: t, p: true });
          if (/[”’]/.test(t)) flush();
          return;
        }
        flush();
        open = lead.concat([{ t: t, ti: ti, p: false }]);
        lead = [];
      });
      flush();
      if (lead.length) clusters.push(lead);
      clusters.forEach(function (g) {
        var wrap = g.length > 1;
        if (wrap) h += '<span class="nw">';
        g.forEach(function (tok) {
          if (tok.p) { h += '<span class="punc">' + esc(tok.t) + "</span>"; return; }
          var tgt = TARGETS.indexOf(tok.t) >= 0 ? " target" : "";
          h += '<span class="w' + tgt + '" data-w="' + esc(tok.t) + '" data-id="' + si + "-" + tok.ti + '">' + esc(tok.t) + "</span>";
        });
        if (wrap) h += "</span>";
      });
      h += "</div>";
    });
    h += '</div><div class="bubble" id="bubble"><span class="muted">Tap any word to see its pinyin and meaning.</span></div>';
    return h;
  }

  var openEl = null;
  function bindPassage() {
    var bubble = document.getElementById("bubble");
    var passage = document.getElementById("passage");
    if (!passage) return;
    passage.addEventListener("click", function (ev) {
      var el = ev.target.closest(".w");
      if (!el) return;
      var w = el.getAttribute("data-w");
      countReveal(w);
      el.classList.add("revealed");
      if (openEl) openEl.classList.remove("open");
      openEl = el; el.classList.add("open");
      var g = G[w];
      bubble.innerHTML = '<span class="bw">' + esc(w) + "</span>" +
        (g ? '<span class="bp">' + esc(g[0]) + '</span><div>' + esc(g[1]) + "</div>"
           : '<span class="bp muted">(no gloss in this prototype)</span>');
      renderDebug();
    });
  }

  // ---- Steps ----------------------------------------------------------------
  function renderIntro() {
    app.innerHTML = progress() +
      "<h1>A short story: read, tap, remember</h1>" +
      '<div class="card"><p>Read a short Chinese story. Most words should be easy. A few new words come back several times.</p>' +
      "<p>Pinyin and meaning are hidden. <b>Tap a word</b> only if you need help.</p>" +
      "<p>Later there is a short quiz, a check on the new words without the story, and a new passage that uses the same words.</p>" +
      '<p class="muted">New words in this session:</p><div class="targets">' +
      TARGETS.map(function (t) { return '<span class="t"><b>' + t + "</b></span>"; }).join("") +
      "</div><p class=\"muted\">New words have a dotted underline in the text.</p></div>" +
      '<button class="primary" id="next">Start the story</button>';
    document.getElementById("next").onclick = function () { go(1); };
  }

  function renderStory() {
    app.innerHTML = progress() + passageHTML(STORY) +
      '<button class="primary" id="next">I finished the story</button>';
    bindPassage();
    document.getElementById("next").onclick = function () { go(2); };
  }

  var delayIdx = 0, delayAnswered = false;
  function renderDelay() {
    if (delayIdx >= DELAY.length) {
      app.innerHTML = progress() + "<h1>Nice.</h1><p>Next: a quick check on the new words. The story will stay hidden.</p>" +
        '<button class="primary" id="next">Start the word check</button>';
      document.getElementById("next").onclick = function () { go(3); };
      return;
    }
    var d = DELAY[delayIdx];
    app.innerHTML = progress() + '<span class="pill">Question ' + (delayIdx + 1) + " of " + DELAY.length + " · story hidden</span>" +
      "<h1>" + esc(d.q) + "</h1><div id=\"choices\">" +
      d.choices.map(function (c, i) { return '<button class="choice" data-i="' + i + '">' + esc(c) + "</button>"; }).join("") +
      '</div><button class="primary" id="next" disabled>Next</button>';
    delayAnswered = false;
    document.getElementById("choices").onclick = function (ev) {
      var b = ev.target.closest("button.choice");
      if (!b || delayAnswered) return;
      delayAnswered = true;
      var i = +b.getAttribute("data-i");
      var ok = i === d.answer;
      Array.prototype.forEach.call(document.querySelectorAll("button.choice"), function (x) {
        x.disabled = true;
        if (+x.getAttribute("data-i") === d.answer) x.classList.add("right");
      });
      if (!ok) b.classList.add("wrong");
      state.delay.push({ q: delayIdx, choice: i, correct: ok });
      save(); renderDebug();
      document.getElementById("next").disabled = false;
    };
    document.getElementById("next").onclick = function () { delayIdx++; renderDelay(); window.scrollTo(0, 0); };
  }

  // Retrieval: for each target, meaning (hanzi -> English) and pinyin (English -> pinyin).
  function buildRecall() {
    var items = [];
    TARGETS.forEach(function (t) { items.push({ word: t, kind: "meaning" }); });
    TARGETS.slice().reverse().forEach(function (t) { items.push({ word: t, kind: "pinyin" }); });
    return items;
  }
  var RECALL = buildRecall();
  var recallIdx = 0, recallAnswered = false, recallShownAt = 0;
  var DISTRACT = {
    "迷路": { meaning: ["to be late", "to forget", "to wait"], pinyin: ["mìlù", "míliú", "mélù"] },
    "顺便": { meaning: ["to get lost", "by accident", "on purpose"], pinyin: ["sùnbiàn", "shùnbiān", "shuìbiàn"] },
    "着急": { meaning: ["happy", "tired", "angry"], pinyin: ["zhāojí", "zháojí " /*trim*/, "zháojì"] },
    "记得": { meaning: ["to forget", "to know a person", "to understand"], pinyin: ["jǐde", "jìdé", "qìde"] }
  };
  DISTRACT["着急"].pinyin = ["zhāojí", "zhāojǐ", "zháojì"];

  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  function renderRecall() {
    if (recallIdx >= RECALL.length) {
      app.innerHTML = progress() + "<h1>Word check done.</h1><p>Now read a new passage. It uses the same new words in a different situation.</p>" +
        '<button class="primary" id="next">Read the new passage</button>';
      document.getElementById("next").onclick = function () { go(4); };
      return;
    }
    var it = RECALL[recallIdx];
    var g = G[it.word];
    var correct = it.kind === "meaning" ? g[1] : g[0];
    var wrong = DISTRACT[it.word][it.kind];
    var choices = shuffle([correct].concat(wrong));
    var prompt = it.kind === "meaning"
      ? '<div class="prompt">' + esc(it.word) + '</div><p class="muted" style="text-align:center">What does this mean?</p>'
      : '<div class="prompt en">' + esc(g[1]) + '</div><p class="muted" style="text-align:center">Which is the pinyin?</p>';
    app.innerHTML = progress() + '<span class="pill">Word check ' + (recallIdx + 1) + " of " + RECALL.length + "</span>" +
      '<div class="q card">' + prompt + "</div><div id=\"choices\">" +
      choices.map(function (c) { return '<button class="choice" data-c="' + esc(c) + '">' + esc(c) + "</button>"; }).join("") +
      '</div><button class="primary" id="next" disabled>Next</button>';
    recallAnswered = false;
    recallShownAt = Date.now();
    document.getElementById("choices").onclick = function (ev) {
      var b = ev.target.closest("button.choice");
      if (!b || recallAnswered) return;
      recallAnswered = true;
      var c = b.getAttribute("data-c");
      var ok = c === correct;
      Array.prototype.forEach.call(document.querySelectorAll("button.choice"), function (x) {
        x.disabled = true;
        if (x.getAttribute("data-c") === correct) x.classList.add("right");
      });
      if (!ok) b.classList.add("wrong");
      state.recall.push({ word: it.word, kind: it.kind, choice: c, correct: ok, ms: Date.now() - recallShownAt });
      save(); renderDebug();
      document.getElementById("next").disabled = false;
    };
    document.getElementById("next").onclick = function () { recallIdx++; renderRecall(); window.scrollTo(0, 0); };
  }

  function renderTransfer() {
    app.innerHTML = progress() + '<span class="pill">New passage · same new words</span>' + passageHTML(TRANSFER) +
      '<button class="primary" id="next">I finished this passage</button>';
    bindPassage();
    document.getElementById("next").onclick = function () { go(5); };
  }

  function fmt(ms) { var s = Math.round((ms || 0) / 1000); return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); }

  function summaryData() {
    addTime();
    var rc = state.recall.filter(function (r) { return r.correct; }).length;
    var dc = state.delay.filter(function (r) { return r.correct; }).length;
    return { rc: rc, dc: dc };
  }

  function renderSummary() {
    var s = summaryData();
    var rows = TARGETS.map(function (t) {
      var g = G[t];
      var rs = state.reveals[t] || 0;
      var story = (state.revealsByStep.story || {})[t] || 0;
      var tr = (state.revealsByStep.transfer || {})[t] || 0;
      var rec = state.recall.filter(function (r) { return r.word === t; });
      var ok = rec.filter(function (r) { return r.correct; }).length;
      return "<tr><td><b>" + t + "</b> " + esc(g[0]) + "<br><span class=\"muted\">" + esc(g[1]) + "</span></td><td>" +
        story + " / " + tr + "</td><td>" + ok + " / " + rec.length + "</td></tr>";
    }).join("");
    app.innerHTML = progress() + "<h1>Session summary</h1>" +
      '<div class="card"><p>Word check: <b>' + s.rc + " / " + state.recall.length + "</b></p>" +
      "<p>Story questions: <b>" + s.dc + " / " + state.delay.length + "</b></p>" +
      "<p>Time on story: <b>" + fmt(state.timeMs.story) + "</b> · new passage: <b>" + fmt(state.timeMs.transfer) + "</b></p></div>" +
      '<div class="card"><table style="width:100%;border-collapse:collapse"><tr><th align="left">Word</th><th>Taps<br><span class="muted">story / new</span></th><th>Check</th></tr>' +
      rows + "</table></div>" +
      '<p class="muted">This is one short prototype session. It does not measure learning.</p>' +
      '<button class="primary" id="again">Start over</button>';
    save();
    document.getElementById("again").onclick = resetAll;
  }

  function resetAll() {
    state = fresh(); delayIdx = 0; recallIdx = 0; stepEnteredAt = Date.now(); save(); render();
  }

  function go(n) {
    addTime();
    state.step = n;
    save();
    render();
    window.scrollTo(0, 0);
  }

  function render() {
    openEl = null;
    ({ 0: renderIntro, 1: renderStory, 2: renderDelay, 3: renderRecall, 4: renderTransfer, 5: renderSummary })[state.step]();
    renderDebug();
  }

  // ---- Debug panel ----------------------------------------------------------
  var debugOpen = false;
  function renderDebug() {
    var old = document.getElementById("debug");
    if (old) debugOpen = old.querySelector("details").open;
    if (old) old.remove();
    var d = document.createElement("div");
    d.className = "debug"; d.id = "debug";
    var live = Object.assign({}, state.timeMs);
    var cur = STEPS[state.step];
    live[cur] = (live[cur] || 0) + (Date.now() - stepEnteredAt);
    var lines = [];
    lines.push("step: " + cur);
    lines.push("time per step: " + STEPS.map(function (s) { return s + " " + fmt(live[s]); }).join(", "));
    var rv = Object.keys(state.reveals).sort(function (a, b) { return state.reveals[b] - state.reveals[a]; });
    lines.push("reveal taps total: " + rv.reduce(function (a, w) { return a + state.reveals[w]; }, 0));
    lines.push("taps per word: " + (rv.map(function (w) { return w + "×" + state.reveals[w]; }).join(" ") || "(none)"));
    ["story", "transfer"].forEach(function (s) {
      var o = state.revealsByStep[s] || {};
      lines.push(s + " taps: " + (Object.keys(o).map(function (w) { return w + "×" + o[w]; }).join(" ") || "(none)"));
    });
    lines.push("story questions: " + (state.delay.map(function (r) { return (r.correct ? "✓" : "✗"); }).join(" ") || "(none)"));
    lines.push("word check: " + (state.recall.map(function (r) {
      return r.word + "/" + r.kind + (r.correct ? "✓" : "✗") + " " + (r.ms / 1000).toFixed(1) + "s";
    }).join("; ") || "(none)"));
    d.innerHTML = "<details" + (debugOpen ? " open" : "") + "><summary>Debug counters (local only)</summary><pre>" +
      esc(lines.join("\n")) + '</pre><div class="row"><button id="dbg-copy">Copy JSON</button><button id="dbg-reset">Reset session</button></div></details>';
    document.body.appendChild(d);
    d.querySelector("#dbg-reset").onclick = function () { if (confirm("Reset this session's counters?")) resetAll(); };
    d.querySelector("#dbg-copy").onclick = function () {
      var txt = JSON.stringify(state, null, 2);
      var b = d.querySelector("#dbg-copy");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () { b.textContent = "Copied"; }, function () { b.textContent = "Copy failed"; });
      } else { b.textContent = "Clipboard unavailable"; }
    };
  }
  setInterval(function () { if (debugOpen || (document.getElementById("debug") && document.getElementById("debug").querySelector("details").open)) renderDebug(); }, 1000);

  // Resume position for delay/recall indices is not persisted mid-quiz; restart those quizzes if reloaded mid-way.
  if (state.step === 2 && state.delay.length) delayIdx = Math.min(state.delay.length, DELAY.length);
  if (state.step === 3 && state.recall.length) recallIdx = Math.min(state.recall.length, RECALL.length);

  render();
})();
