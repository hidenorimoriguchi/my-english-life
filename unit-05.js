/* Original Unit 5 practice: travel, frequency, duration and transportation. */
(()=>{const {unit,D}=CONTENT;const U=unit('5');
U.vocab('A/D/F 語彙',[
['platform','駅の乗り場・ホーム','parking meter','luggage','ticket','The train leaves from platform three.'],
['departure','出発','arrival','destination','station','Check the departure time.'],
['arrival','到着','departure','transfer','fare','The arrival time is 2:10.'],
['destination','目的地','departure time','gate number','seat number','What is your destination?'],
['fare','運賃','receipt','schedule','luggage','How much is the bus fare?'],
['round-trip ticket','往復切符','one-way ticket','boarding pass','parking permit','I bought a round-trip ticket.'],
['one-way ticket','片道切符','round-trip ticket','monthly pass','hotel key','I need a one-way ticket.'],
['ticket machine','券売機','vending machine','washing machine','coffee machine','You can buy a ticket at the ticket machine.'],
['transfer','乗り換える','depart','arrive','cancel','We have to transfer downtown.'],
['delay','遅延','discount','departure','refund','There is a ten-minute delay.'],
['on time','定刻どおり','late','early','tomorrow','The bus is on time.'],
['boarding pass','搭乗券','driver’s license','receipt','hotel reservation','Please show your boarding pass.'],
['gate','搭乗口','aisle','suitcase','map','The flight leaves from Gate 5.'],
['aisle seat','通路側の席','window seat','middle seat','boarding gate','I prefer an aisle seat.'],
['window seat','窓側の席','aisle seat','middle seat','taxi stand','She has a window seat.'],
['luggage','手荷物','ticket','fare','platform','Where can I pick up my luggage?'],
['carry-on bag','機内持ち込み手荷物','checked bag','shopping cart','seat belt','I have one carry-on bag.'],
['rental car','レンタカー','delivery truck','school bus','train ticket','We used a rental car.'],
['sightseeing','観光','commuting','housework','studying','We went sightseeing yesterday.'],
['guided tour','ガイド付きツアー','round trip','airport shuttle','train delay','We took a guided tour.'],
['museum','博物館・美術館','hospital','post office','bank','I visited a museum.'],
['souvenir','お土産','passport','ticket','receipt','I bought a souvenir.'],
['vacation','休暇・旅行','appointment','meeting','shift','We went on vacation in August.'],
['abroad','海外で・海外へ','upstairs','outside','downtown','They traveled abroad.'],
['scenery','風景','schedule','luggage','traffic','The scenery was beautiful.']
]);
U.gram('B/C/F 文法',[
['___ do you take the train? — Twice a week.','How often','How long','How far','How much','頻度は How often。'],
['___ does the trip take? — About two hours.','How long','How often','How many','How old','所要時間は How long。'],
['How often ___ she fly to Chicago?','does','do','is','has','she の現在形疑問は does + 原形。'],
['How long ___ it take to get there?','does','do','is','has','How long does it take ...?'],
['It ___ forty minutes to get to work.','takes','take','taking','is take','it takes + 時間。'],
['How often do you travel? — I travel ___.','once a year','for one hour','at 8:00','two miles','once a year＝年1回。'],
['How long did you stay? — We stayed ___.','for three days','three times a year','on Friday','every weekend','for + 期間。'],
['I go to the airport three ___ a month.','times','time','hours','days ago','three times a month＝月3回。'],
['We ___ take the bus on Mondays.（いつも）','always','never','rarely','hardly ever','always＝いつも。'],
['He ___ rides a bike to work.（たいてい）','usually','never','hardly ever','not ever','usually＝たいてい。'],
['She ___ visits museums.（ときどき）','sometimes','always','never','every','sometimes＝ときどき。'],
['I ___ fly because I prefer to drive.（めったに～ない）','rarely','always','usually','often','rarely＝めったに～ない。'],
['We ___ take a taxi. We walk everywhere.（一度も～ない）','never','always','often','usually','never＝一度も～ない。'],
['Choose the usual neutral word order.','I usually take the bus.','I take usually the bus.','I the bus usually take.','I usual take the bus.','頻度副詞は一般動詞の前。'],
['Choose the usual neutral word order.','The train is often late.','The train often is late.','The train late often is.','The train is late oftenly.','be 動詞の後に頻度副詞。'],
['He is ___ on time.（いつも）','always','every','all','time','He is always on time.'],
['I hardly ___ drive at night.','ever','never','usually','always','hardly ever＝めったに～ない。'],
['They went ___ Denver last week.','to','to the','at the','in the','都市名へは to Denver。'],
['I’m going ___ airport this afternoon.','to the','to','at the','in','場所・施設：to the airport。'],
['She goes ___ work at seven.','to','to the','at','in the','go to work。冠詞なし。'],
['We went ___ downtown after lunch.','（何も入れない）','to','to the','at the','go downtown：場所を表す副詞なので to 不要。'],
['I went ___ home early.','（何も入れない）','to','to the','at','go home：home は副詞。'],
['They’re going ___ library.','to the','to','at the','in','go to the library。'],
['She travels ___ abroad once a year.','（何も入れない）','to','to the','at','travel abroad：to は不要。'],
['How long ___ you stay in Seattle last summer?','did','do','does','are','last summer は過去。did + 原形。']
]);
U.read('D/E/F 架空旅程・時刻表',[
['架空鉄道表：Train A 8:10 → 9:40. Train B 10:00 → 11:20. How long does Train A take?','1 hour 30 minutes','1 hour 20 minutes','2 hours','30 minutes','8:10から9:40まで1時間30分。'],
['架空鉄道表：Train A departs at 7:15, B at 8:30, C at 9:05. Which train leaves earliest?','Train A','Train B','Train C','They leave together.','出発が一番早いのは7:15。'],
['架空駅表示：Train 25 to Lake City — Platform 6. Where should passengers wait?','platform 6','platform 25','gate 1','the taxi stand','Platform がホーム番号。'],
['架空バス案内：Bus 8 is delayed 15 minutes. Scheduled departure 10:20. What is the new departure time?','10:35','10:05','10:20','11:15','予定時刻に15分を足す。'],
['架空航空便表（同一時差地域）：Flight 204 departs 2:00 p.m., arrives 4:45 p.m. How long is the flight?','2 hours 45 minutes','2 hours 15 minutes','4 hours 45 minutes','1 hour','時差なし、2:00から4:45まで。'],
['架空航空便表：Flight 31 departs 8:00 a.m. / 42 departs 10:30 a.m. / 55 departs 1:00 p.m. How many flights leave before noon?','two','one','three','none','正午前は8:00、10:30。'],
['架空搭乗券：Gate C7, Seat 12B, Boarding 4:15 p.m. What time does boarding begin?','4:15 p.m.','4:15 a.m.','12:00 p.m.','7:00 p.m.','Boarding 欄が搭乗開始。'],
['架空メール：Last week my sister and I took a train to Baltimore. Who traveled together?','the writer and the writer’s sister','the writer and a coworker','the writer alone','the writer and a neighbor','my sister and I が同行者。'],
['架空メール：We spent two nights in a hotel. On Sunday we went to a museum. What did they do Sunday?','visited a museum','took a flight','went to work','went skiing','On Sunday の活動を確認。'],
['架空メール：We went to Portland by bus and came home by train. How did they return?','by train','by bus','by plane','by taxi','came home by train＝電車で帰宅。'],
['旅行英語：Which is a polite way to avoid a personal question?','I’d rather not answer that.','Tell me your address now.','You must answer me.','That is your ticket.','I’d rather not answer that.＝その質問には答えたくありません。'],
['架空旅行案内：Hotel check-in starts at 3 p.m. Breakfast is served from 7 to 10 a.m. When can guests get breakfast?','7–10 a.m.','3–7 p.m.','10 a.m.–3 p.m.','7–10 p.m.','breakfast の時間帯を確認。']
]);
U.listen('A 聴解',[
['Which platform does the train leave from?','The train to Riverside will depart from platform five.','platform 5','platform 2','gate 5','platform 9','platform five。'],
['What is the new departure time?','Attention, passengers. The nine o’clock bus will leave at nine twenty.','9:20','9:00','8:40','10:20','nine twenty が変更後の出発時刻。'],
['What kind of ticket does she want?','I’d like a round-trip ticket to the city, please.','a round-trip ticket','a one-way ticket','a monthly pass','a boarding pass','round-trip＝往復。'],
['How often does he ride the train?','I ride the train four times a week.','four times a week','four times a month','twice a week','every day','four times a week＝週4回。'],
['How long does her commute take?','It takes about fifty minutes to get to work.','about 50 minutes','about 15 minutes','about 5 minutes','about 2 hours','fifty と fifteen の聞き分け。'],
['Where does the flight depart from?','Flight six thirty will board at Gate B twelve.','Gate B12','Gate D12','Gate B6','Gate A30','Gate B twelve。'],
['What seat does he prefer?','I prefer a window seat, if possible.','a window seat','an aisle seat','a middle seat','any seat','window seat＝窓側。'],
['How did the speaker get there?','We drove to the beach in a rental car.','by rental car','by train','by bus','by plane','drove ... in a rental car。'],
['How long did the speaker stay?','We stayed in the city for five days.','five days','five weeks','one day','two nights','for five days。'],
['What did the speaker do on vacation?','I went sightseeing and bought a souvenir for a friend.','went sightseeing and bought a souvenir','went swimming and bought food','worked at a museum','took a class','sightseeing＝観光、souvenir＝お土産。']
]);
U.write('B/E/F 制御英作文',[
['「あなたはどのくらいの頻度で電車に乗りますか？」How often / take the train。',['How often do you take the train?'],'How often + do + 主語 + 原形。'],
['「そこに着くのにどのくらい時間がかかりますか？」How long / get there。',['How long does it take to get there?'],'How long does it take to ...?'],
['「私は週に2回バスに乗ります。」take the bus / twice a week。',['I take the bus twice a week.'],'twice＝2回。'],
['「彼女はたいてい定刻に来ます。」usually / arrive on time。',['She usually arrives on time.'],'usually は一般動詞の前。'],
['「電車はよく遅れます。」The train / often / late / be動詞。',['The train is often late.'],'be 動詞の後に頻度副詞。'],
['「私は昨日、空港へ行きました。」go / airport。',['I went to the airport yesterday.'],'go → went、to the airport。'],
['「私たちは昨夏、3日間そこに滞在しました。」stay / there / for three days。',['We stayed there for three days last summer.','Last summer, we stayed there for three days.'],'stayed、for + 期間。'],
['「私は先週の日曜日、早く帰宅しました。」go home / early / last Sunday。',['I went home early last Sunday.'],'go home：to 不要。']
]);
D.notes['5']=[
['How often / How long','How often は何回・どのくらいの頻度、How long は時間の長さ。once/twice/three times a week と for two hours を区別。','How often do you fly? Once a year. How long does it take? Two hours.'],
['頻度副詞','always, usually, often, sometimes, rarely, hardly ever, never の順に頻度が低くなります（程度は文脈で異なる）。一般動詞の前、be 動詞の後が基本。','I usually take the train. The train is often late.'],
['時刻表と旅程','departure は出発、arrival は到着、platform は乗り場、gate は搭乗口。時差がある旅程では時差も確認。','The train departs at 9:10 and arrives at 10:20.'],
['移動と to','go to Denver / go to class / go to the airport。home, downtown, abroad, outside, upstairs は移動先を表す副詞なので通常 to は不要。','I went to the museum. Then I went home.'],
['旅行のメール・丁寧な断り方','行き先、交通手段、所要時間、同行者、活動を過去形で伝える。小さな数は英文では one, two, three などと綴る場合もあります。個人的な質問を断るなら I’d rather not answer that.','I went to Maine by car. We stayed for three days.']
];
D.scenarios.push({unit:'5',title:'駅の窓口で乗車券を買う',situation:'架空の鉄道駅で切符と乗り場を確認します。運行情報や料金は練習用です。',turns:[
{line:'How can I help you?',choices:['I’d like a round-trip ticket to Riverside.','I am a train ticket.','I go yesterday ticket.'],correct:0,explain:'I’d like ... で丁寧に注文する。'},
{line:'The next train leaves at ten fifteen.',choices:['Which platform does it leave from?','How often is this minute?','I have platform yesterday.'],correct:0,explain:'Which platform ...? で乗り場を尋ねる。'},
{line:'Platform four. The trip takes an hour.',choices:['Thank you. I appreciate your help.','You must take my suitcase.','The train is an hour yesterday.'],correct:0,explain:'案内に感謝して会話を終える。'}
]},{unit:'5',title:'旅行の話をする・個人的な質問を断る',situation:'旅行先の架空の会話で、旅行の話とプライバシーの境界を伝える練習です。',turns:[
{line:'How often do you travel?',choices:['About twice a year.','For two hours.','At six thirty.'],correct:0,explain:'How often は頻度。'},
{line:'How long are you staying here?',choices:['For four days.','Four times a year.','By train.'],correct:0,explain:'How long は期間。'},
{line:'Can I ask you a very personal question?',choices:['I’d rather not answer personal questions.','I must tell you everything.','I take a personal bus.'],correct:0,explain:'I’d rather not ... で穏やかに境界を伝える。'}
]});
D.speaking.push({unit:'5',title:'頻度と所要時間を尋ねる',model:'How often do you take the train? How long does it take to get downtown?',ja:'電車にどのくらいの頻度で乗りますか。街の中心部まで何分かかりますか。'}, {unit:'5',title:'駅や空港で案内を確認する',model:'Excuse me. Which platform does the train leave from? Is it on time?',ja:'すみません。電車はどのホームから出ますか。定刻どおりですか。'});
D.freewrite.push({unit:'5',title:'友人への旅行メール',prompt:'架空でも構いません。過去の旅行を4〜6文で紹介しましょう。行き先、交通手段、時間・滞在期間、同行者、活動を含めます。',model:'Hi! Last month, I went to Philadelphia with a friend. We took the train. It took about two hours. We stayed for three days and visited a museum. We had a wonderful time.',checks:['行き先と同行者','交通手段','所要時間または滞在期間','過去形で活動','都市名を大文字で始めた']});
})();
