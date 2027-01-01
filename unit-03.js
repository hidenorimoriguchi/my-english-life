/* Original Unit 3 practice: daily routines, past events, friends and family. */
(()=>{const {unit,D}=CONTENT;const U=unit('3');
U.vocab('A/D/F 語彙',[
['flat tire','パンクしたタイヤ','traffic light','seat belt','gas station','My car has a flat tire.'],
['battery','バッテリー・電池','engine','tire','mirror','The car battery is dead.'],
['engine','エンジン','wheel','door','radio','The engine won’t start.'],
['tow truck','レッカー車','school bus','delivery van','taxi','We called a tow truck.'],
['mechanic','自動車整備士','cashier','teacher','driver','A mechanic checked my car.'],
['break down','故障する（車など）','pick up','put away','turn on','My car broke down yesterday.'],
['pick up','迎えに行く・拾う','drop off','wake up','look at','I picked up my friend.'],
['drop off','送り届ける','pick up','get up','turn off','I dropped off my son at school.'],
['run errands','用事を済ませて回る','sleep late','read aloud','wash dishes','I ran errands on Saturday.'],
['do laundry','洗濯をする','make dinner','go shopping','play tennis','I do laundry every week.'],
['wash the dishes','食器を洗う','fold clothes','make the bed','take a walk','He washed the dishes.'],
['vacuum','掃除機をかける','iron','wash','cook','I vacuumed the living room.'],
['mop the floor','床をモップで拭く','wash the car','make coffee','fold towels','She mopped the floor.'],
['take out the trash','ごみを外に出す','bring in the mail','do homework','go fishing','I took out the trash last night.'],
['make the bed','ベッドを整える','do the dishes','go dancing','play cards','I make the bed in the morning.'],
['fold clothes','服をたたむ','wash the car','make soup','take a shower','He folded his clothes.'],
['water the plants','植物に水をやる','wash the windows','make tea','do laundry','I watered the plants yesterday.'],
['grocery shopping','食料品の買い物','dinner party','car repair','house cleaning','We went grocery shopping.'],
['take a walk','散歩する','take a test','make a call','have a meeting','I took a walk after dinner.'],
['play board games','ボードゲームをする','go hiking','make lunch','do homework','We played board games last night.'],
['go hiking','ハイキングに行く','play soccer','make breakfast','do the laundry','They went hiking on Sunday.'],
['neighbor','近所の人','cousin','customer','manager','My neighbor helped me.'],
['relative','親戚','driver','classmate','cashier','A relative visited us.'],
['percent','パーセント・割合の単位','minute','week','mile','Twenty percent chose option A.'],
['diary','日記','receipt','schedule','map','She wrote in her diary.']
]);
U.gram('B/C/F 文法',[
['Yesterday I ___ my kitchen.','cleaned','clean','cleans','cleaning','yesterday は過去。clean → cleaned。'],
['We ___ TV last night.','watched','watch','watches','watching','last night の行動なので watched。'],
['The bus ___ late this morning.','arrived','arrive','arrives','arriving','完了した過去の行動。arrive → arrived。'],
['I ___ my phone on the bus yesterday.','lost','lose','loses','losing','lose → lost。'],
['We ___ dinner at six yesterday.','ate','eat','eats','eating','eat → ate。'],
['She ___ a new bag last week.','bought','buy','buys','buying','buy → bought。'],
['They ___ to the park last Sunday.','went','go','goes','going','go → went。'],
['He ___ his keys on the table yesterday.','left','leave','leaves','leaving','leave → left。'],
['I ___ my neighbor yesterday afternoon.','saw','see','sees','seeing','see → saw。'],
['Mila ___ a long walk last weekend.','took','take','takes','taking','take → took。'],
['Did you ___ your friend yesterday?','call','called','calls','calling','Did の後は動詞原形。'],
['___ you have breakfast this morning? — Yes, I did.','Did','Do','Are','Were','過去の一般動詞の疑問は Did。'],
['Did she go to the market? — No, she ___.','didn’t','doesn’t','wasn’t','isn’t','Did の短い否定の答えは didn’t。'],
['I didn’t ___ my car yesterday.','drive','drove','drives','driving','didn’t の後は原形 drive。'],
['What did you ___ after lunch?','do','did','does','doing','What did you do? は過去の行動を尋ねる。'],
['When ___ Ken arrive yesterday?','did','does','is','was','When did + 主語 + 動詞原形？'],
['What time did the movie ___ last night?','start','started','starts','starting','did の後は原形 start。'],
['I usually ___ home at five.','get','got yesterday','getting','gets','usually は習慣。I get。'],
['I usually walk to work, but yesterday I ___ the bus.','took','take','takes','taking','yesterday なので過去形 took。'],
['Every morning, she ___ the bed.','makes','make','making','made yesterday','毎朝の習慣。she makes。'],
['Last Monday she ___ the bed before breakfast.','made','make','makes','making','過去の特定の日。make → made。'],
['Choose the usual expression: ___ the laundry.','do','make','play','go','家事の laundry は do the laundry。'],
['Choose the usual expression: ___ a phone call.','make','do','play','go','電話をかけるは make a phone call。'],
['Choose the usual expression: ___ basketball.','play','do','make','go','スポーツの basketball は play。'],
['Choose the usual expression: ___ swimming.','go','do','make','play','go + 活動の-ing。go swimming。']
]);
U.read('D/E/F 実用読解',[
['日記：On Friday, I got up at seven. I ate breakfast and then walked to the bus stop. What did the writer do first?','got up','ate breakfast','walked to the bus stop','took the bus','時系列を示す最初の行動を探す。'],
['日記：First, I cleaned the bathroom. Next, I went grocery shopping. Finally, I made soup. What did the writer do last?','made soup','cleaned the bathroom','went grocery shopping','washed the car','Finally が最後の行動。'],
['日記：My car broke down on the way to work. A neighbor gave me a ride. Who helped the writer?','a neighbor','a teacher','a mechanic','a cashier','neighbor gave me a ride＝近所の人が車に乗せてくれた。'],
['メモ：I called Nina at 9 a.m. She picked me up at 10. What time did Nina pick up the writer?','10 a.m.','9 a.m.','10 p.m.','noon','picked me up at 10 が迎えの時刻。'],
['日記：I usually make dinner at home, but yesterday we ate at a restaurant. What did they do yesterday?','ate at a restaurant','made dinner at home','went hiking','played a game','but yesterday は普段と異なる昨日の行動。'],
['日記：My cousin arrived Friday night. We watched a movie Saturday. He went home Sunday. When did he go home?','Sunday','Friday','Saturday','Monday','went home Sunday とある。'],
['架空調査（100人）：Call family 40%, Text friends 35%, Read news 25%. Which activity is most popular?','Call family','Text friends','Read news','All are equal','40% が最も大きい。'],
['架空調査（100人）：Call family 40%, Text friends 35%, Read news 25%. How many people chose Read news?','25','35','40','100','100人の25%は25人。'],
['架空調査（100人）：Music 25%, Maps 30%, Messages 45%. How many more people chose Messages than Maps?','15','20','30','45','45人−30人＝15人。'],
['架空調査：Use a phone for photos 60%, other activities 40%. Which statement is true?','More than half chose photos.','Nobody chose photos.','Photos got 40%.','Both choices are equal.','60% は半分（50%）を超える。'],
['連絡：The mechanic will call when your car is ready. Please give us your phone number. What information does the shop need?','a phone number','a birthday','a bank account number','a class schedule','phone number＝電話番号。'],
['日記：I missed the bus. I called a friend, and she drove me to work. What is the passage mainly about?','how the writer got to work','a new restaurant','a family vacation','a phone plan','バスに乗れず友人の車で通勤した経緯が中心。']
]);
U.listen('A 聴解',[
['What happened to the car?','My car has a flat tire. I need some help.','It has a flat tire.','It is out of gas.','Its door is open.','It is a new car.','flat tire がパンクを表す。'],
['Who gave the speaker a ride?','My neighbor drove me to the store.','a neighbor','a cousin','a teacher','a mechanic','My neighbor が主語。'],
['What did the speaker do last night?','I washed the dishes after dinner.','washed the dishes','folded clothes','made the bed','went swimming','washed the dishes＝食器を洗った。'],
['When did the speaker get home?','I got home at six fifteen yesterday.','6:15','5:16','6:50','7:15','six fifteen＝6時15分。'],
['What did they do on Saturday?','We went hiking on Saturday.','went hiking','played soccer','stayed home','went fishing','went hiking が土曜の活動。'],
['Did the speaker call the repair shop?','I didn’t call the repair shop. My brother called.','No. The speaker’s brother called.','Yes, she called twice.','Yes, the shop called her.','No one called.','didn’t call、brother called の対比。'],
['What did the speaker buy?','I bought some vegetables at the market.','vegetables','clothes','a phone','a car','vegetables＝野菜。'],
['What does the speaker usually do?','I usually take a walk before breakfast. Today I stayed home.','take a walk before breakfast','stay home every morning','drive to work','make lunch','usually に続く take a walk が習慣。'],
['What was the first activity?','First, I did the laundry. Next, I called my friend.','did the laundry','called a friend','went to a store','washed the car','First が最初。'],
['What did the speaker do after work?','After work, I played cards with my aunt.','played cards','went swimming','made the bed','visited the mechanic','played cards with my aunt。']
]);
U.write('E 制御英作文',[
['「私は昨日、食器を洗いました。」wash the dishes を使う。',['I washed the dishes yesterday.','Yesterday, I washed the dishes.'],'過去形 washed。'],
['「私たちは先週の日曜、公園に行きました。」go to the park を使う。',['We went to the park last Sunday.'],'go → went。'],
['「あなたは昨夜、何をしましたか？」What did から始める。',['What did you do last night?'],'did + you + 原形 do。'],
['「彼女は昨日、車を運転しませんでした。」drive を使う。',['She did not drive yesterday.','She didn’t drive yesterday.'],'did not / didn’t の後は原形。'],
['「私は昨日、友人に電話をかけました。」make a phone call to my friend を使う。',['I made a phone call to my friend yesterday.','Yesterday, I made a phone call to my friend.'],'make の過去形は made。'],
['「彼はいつ帰宅しましたか？」When と get home を使う。',['When did he get home?'],'When did + 主語 + 原形。'],
['「私は普段、朝に洗濯をします。」usually と do the laundry を使う。',['I usually do the laundry in the morning.','In the morning, I usually do the laundry.'],'現在形で習慣。'],
['「最初に、昼食を作りました。」First と make lunch を使う。',['First, I made lunch.'],'First の後にコンマ、make → made。']
]);
D.notes['3']=[
['過去形','昨日・先週など、終わった出来事には過去形。規則動詞は -ed、不規則動詞は個別に覚えます。','I cleaned the room. I went to the market.'],
['did / didn’t','一般動詞の過去の疑問・否定は did / didn’t ＋原形。答えも Yes, I did. / No, I didn’t.','Did you call her? No, I didn’t call her.'],
['習慣と過去の実績','usually / every day は習慣の現在形。yesterday / last night は過去形。When / What time did ...? で過去の時刻を質問。','I usually walk, but yesterday I took the bus.'],
['make / do / play / go','make the bed / make a call、do the laundry / do homework、play tennis / play cards、go shopping / go swimming。よく使う組合せをそのまま覚える。','I did the laundry and went shopping.'],
['日記とグラフ','First, Next, Then, Finally などで出来事を時系列に。文頭の順序語の後にコンマを置きます。グラフでは項目名、単位、割合を確認。','First, I made coffee. Then, I went to work.']
];
D.scenarios.push({unit:'3',title:'車の故障を伝える',situation:'安全な場所から整備工場に電話する練習です。',turns:[
{line:'Hello, how can I help you?',choices:['My car broke down. It won’t start.','I am car start.','My car is a phone.'],correct:0,explain:'broke down＝故障した、won’t start＝始動しない。'},
{line:'Where are you now?',choices:['I’m in the parking lot near the store.','I went tomorrow.','I am yesterday.'],correct:0,explain:'現在いる場所を in / near で伝える。'},
{line:'We can send a tow truck. What is your phone number?',choices:['Thank you. May I give you my number?','I have yesterday.','Yes, I am a tow truck.'],correct:0,explain:'電話番号を伝える前の丁寧な表現。実際の番号は練習に入力不要。'}
]}, {unit:'3',title:'週末の出来事を友人に話す',situation:'週明けの会話です。',turns:[
{line:'What did you do last weekend?',choices:['I went hiking with a friend.','I go hiking last weekend.','I went hike every day.'],correct:0,explain:'went hiking で過去の活動。'},
{line:'Did you have a good time?',choices:['Yes, I did. It was fun.','Yes, I have. It is yesterday.','Yes, I do yesterday.'],correct:0,explain:'Did の短い答えは did。'},
{line:'What did you do on Sunday?',choices:['I did the laundry and made dinner.','I do the laundry yesterday.','I was make dinner.'],correct:0,explain:'did、made は不規則過去形。'}
]});
D.speaking.push({unit:'3',title:'普段と昨日を話し分ける',model:'I usually drive to work, but yesterday I took the bus.',ja:'普段は車で通勤しますが、昨日はバスに乗りました。'},{unit:'3',title:'困ったときに助けを求める',model:'Excuse me. My car won’t start. Could you help me, please?',ja:'すみません。車が動きません。助けていただけますか？'});
D.freewrite.push({unit:'3',title:'昨日の日記',prompt:'昨日の出来事（架空でも可）を4〜5文で書きましょう。First / Then / Finally のうち2つ以上を使い、時刻や場所も入れてみましょう。',model:'Yesterday was a busy day. First, I did the laundry at eight. Then, I went to the market. I bought some fruit. Finally, I made dinner at home.',checks:['完了した出来事を過去形で書いた','順序語を2つ以上使った','時刻や場所を入れた','文頭の順序語の後にコンマを置いた']});
})();
