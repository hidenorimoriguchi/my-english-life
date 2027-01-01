/* Original Unit 8: work duties, past activities, and time sheets. */
(()=>{const {unit,D}=CONTENT;const U=unit('8');
U.vocab('A/D/F 語彙',[
['orderly','病院で患者の移動などを補助する職員','cashier','electrician','salesperson','The orderly helps hospital staff.'],
['patient','患者','customer','passenger','cashier','The patient is waiting.'],
['wheelchair','車いす','walker','stretcher','desk','The wheelchair is by the door.'],
['walker','歩行器','wheelchair','bed','cart','The patient uses a walker.'],
['linens','シーツなどの布類','supplies','tools','reports','We need clean linens.'],
['supplies','業務に必要な備品・消耗品','patients','shifts','wages','Please bring the supplies.'],
['lab','検査室・実験室','cafeteria','reception area','parking lot','The samples are in the lab.'],
['X-ray','X線写真','receipt','time sheet','application','The technician took an X-ray.'],
['co-worker','同僚','tenant','relative','neighbor','My co-worker is very helpful.'],
['reception area','受付スペース','stockroom','kitchen','garage','The visitors are in the reception area.'],
['night shift','夜勤','day shift','lunch break','appointment','She works the night shift.'],
['part-time','パートタイムの','full-time','temporary','daily','He has a part-time job.'],
['full-time','フルタイムの','part-time','hourly','weekly','She works full-time.'],
['human resources','人事部門','maintenance','reception','accounting','Ask human resources about the schedule.'],
['job duties','担当業務','job interview','hourly rate','workplace','My job duties include filing documents.'],
['deliver','届ける','prepare','repair','receive','I deliver packages.'],
['pick up','受け取る・取りに行く','drop off','clean up','fill out','Can you pick up the documents?'],
['prepare food','食事を用意する','clear tables','handle money','repair cars','Cooks prepare food.'],
['clear tables','食器などを片付ける','make beds','deliver mail','check email','Please clear the tables after lunch.'],
['handle money','金銭を扱う','assist patients','operate machines','write reports','Cashiers handle money.'],
['operate large machines','大型機械を操作する','prepare food','make copies','answer calls','He operates large machines at work.'],
['assist the pharmacist','薬剤師を補助する','repair cars','clear tables','deliver mail','The technician assists the pharmacist.'],
['recommendation','推薦','complaint','invitation','application','My supervisor wrote a recommendation.'],
['time sheet','勤務時間記録表','receipt','menu','calendar','Enter your hours on the time sheet.'],
['hourly rate','時給','total hours','job title','break time','The hourly rate is on the form.']
]);
U.gram('B/C/F 文法',[
['___ did you do after work? — I cooked dinner.','What','Where','Which place','Who','活動を尋ねる What did ... do?'],
['___ did she go yesterday? — To the bank.','Where','What','Who','How many','場所を尋ねる Where did ... go?'],
['What did he ___ this morning?','do','did','does','doing','did の後は動詞原形。'],
['Where did they ___ for lunch?','go','went','goes','going','did + 原形 go。'],
['Yesterday I ___ the office.（clean）','cleaned','clean','cleans','cleaning','規則動詞の過去形 -ed。'],
['She ___ the boxes to the second floor yesterday.（deliver）','delivered','deliver','delivers','delivering','deliver の過去形 delivered。'],
['I ___ the bus to work yesterday.（take）','took','take','taken','takes','take → took。'],
['He ___ copies this morning.（make）','made','maked','make','makes','make → made。'],
['We ___ our supervisor last Friday.（meet）','met','meet','meeted','meeting','meet → met。'],
['She ___ a report yesterday.（write）','wrote','writed','written','writes','write → wrote。'],
['I work on Monday ___ Tuesday. I work both days.','and','or','but','because not','両方の追加は and。'],
['We can meet at nine ___ ten. Choose one time.','or','and','but','because','選択肢の一方は or。'],
['He likes the job, ___ he doesn’t like the hours.','but','and not','or','because','対照は but。'],
['She prepared lunch ___ washed the dishes. She did both.','and','or','but not','than','2つの行動を and でつなぐ。'],
['I didn’t take the bus. I walked to work. Choose the sentence using but.','I didn’t take the bus, but I walked to work.','I took the bus and walked.','I didn’t walk or take the bus.','I took the bus but didn’t walk.','否定と実際に行った行動を対照。'],
['I can ___ a computer now.','use','used','uses','using','can + 動詞原形。'],
['When I was five, I ___ ride a bike.（できた）','could','can now','could to','was able','過去の能力は could + 原形。'],
['I ___ drive when I was six.（できなかった）','couldn’t','can now','could','couldn’t to','過去の不可能は couldn’t + 原形。'],
['Now she ___ read English.（できる）','can','could to','cans','can to','現在の能力は can。'],
['He can’t ___ the piano.','play','plays','played','playing','can’t の後は原形。'],
['I couldn’t type five years ago, but I ___ type now.','can','couldn’t','can to','could not now','過去と現在を対比。'],
['Every morning, Nina ___ the phones.（answer）','answers','answered yesterday','answer','answering','現在の習慣、三人称単数 -s。'],
['Last year, I ___ at a bakery.（work）','worked','work','works','working','last year は過去。'],
['At present, he ___ three days a week.（work）','works','worked last year','work','working','現在の習慣 He works。'],
['___ did you meet your supervisor? — In the office.','Where','What','When','Why','In the office は場所の答え。']
]);
U.read('B/D/E/F 架空勤務・記録',[
['架空予定表：8:30 answer calls / 10:00 make copies / 1:00 deliver mail. What did the worker do at 10:00?','made copies','answered calls','delivered mail','prepared dinner','10:00 の行を読む。'],
['架空予定表：9:00 stockroom / 11:30 reception area / 2:00 cafeteria. Where did Lee go at 11:30?','the reception area','the stockroom','the cafeteria','the lab','11:30 の場所。'],
['架空推薦メール：I recommend Maya for the office assistant position. She is reliable and checks details carefully. What is the purpose of the email?','to recommend Maya for a job','to order office supplies','to report a repair','to cancel an interview','recommend＝推薦する。'],
['架空推薦メール：Maya helped our visitors and prepared reports. Which duty did she have?','preparing reports','repairing cars','cooking lunch','operating a forklift','prepared reports を確認。'],
['架空職歴：2019–2021 café assistant / 2021–2024 office assistant / 2024–present receptionist. Where does the person work now?','at reception','at a café','in a garage','at a construction site','present＝現在。'],
['架空職歴：I used to work in a bakery. Now I work in a library. Which job is in the past?','the bakery job','the library job','both jobs','neither job','used to は過去の習慣。'],
['架空勤務表：Mon 8:00–12:00; 1:00–4:00. How many hours did the employee work?','seven hours','eight hours','four hours','six hours','午前4時間＋午後3時間＝7時間。'],
['架空勤務表：Tue 9:00–12:00; 12:30–4:30. What time did the employee return from lunch?','12:30 p.m.','9:00 a.m.','12:00 noon','4:30 p.m.','午後の Time in が12:30。'],
['架空勤務表：Mon 7 hours / Tue 8 hours / Wed 6 hours. How many hours total?','21 hours','20 hours','24 hours','15 hours','7＋8＋6＝21。'],
['架空勤務表：Hourly rate $16 / Hours 5. What is the pay before deductions?','$80','$16','$21','$85','16×5＝80ドル。架空の計算練習。'],
['職場メッセージ：Please bring clean towels to Room 4, then return to the front desk. What should the employee do first?','bring towels to Room 4','return to the front desk','take a lunch break','make copies','then の前が最初。'],
['架空求人案内：Office assistant, part-time, Tuesday and Thursday, 9 a.m.–1 p.m. How many days a week is the job?','two days','one day','three days','five days','Tuesday と Thursday の2日。']
]);
U.listen('A 聴解',[
['What did the speaker do this morning?','I checked my email and printed two reports before lunch.','checked email and printed reports','cleaned the kitchen','repaired a car','delivered flowers','checked ... and printed ...。'],
['Where did the speaker go after lunch?','After lunch, I went to the supply room.','the supply room','the café','the lab','the parking lot','went to the supply room。'],
['What time did the shift begin?','My shift began at eight thirty this morning.','8:30 a.m.','8:13 a.m.','3:30 p.m.','9:30 a.m.','eight thirty this morning。'],
['Which shift did the speaker work?','Last week I worked the night shift, but this week I work during the day.','the night shift last week','the night shift this week','the day shift last week','no shifts last week','last week と this week の対照。'],
['What did the worker pick up?','I picked up the clean uniforms at the laundry room.','clean uniforms','office reports','dirty dishes','new chairs','picked up the clean uniforms。'],
['What is the speaker’s job?','I work at the front desk. I answer calls and greet visitors. I’m a receptionist.','receptionist','cook','auto technician','cashier','職名 receptionist。'],
['Which duty did the speaker not do?','I made the beds, but I didn’t clean the windows.','clean the windows','make the beds','all duties','none of the duties','didn’t clean the windows。'],
['How often does the speaker work?','I work two days a week because I am a part-time employee.','two days a week','every day','twice a month','five days a week','two days a week。'],
['What can the speaker do now?','I couldn’t read English well before, but now I can read simple signs.','read simple signs in English','drive a truck','play the piano','cook professionally','now I can read simple signs。'],
['Who wrote the recommendation?','My former manager wrote a recommendation for my new job.','the former manager','the new customer','the pharmacist','the neighbor','former manager＝以前の上司。']
]);
U.write('B/C/E 制御英作文',[
['「昨日あなたは何をしましたか？」What did / do / yesterday。',['What did you do yesterday?'],'What did + 主語 + 原形。'],
['「彼女は昨日メールを確認しました。」check email / yesterday。',['She checked email yesterday.','She checked her email yesterday.'],'check → checked。'],
['「あなたは昼食後にどこに行きましたか？」Where did / go / after lunch。',['Where did you go after lunch?'],'Where did + 主語 + 原形。'],
['「私は月曜日と火曜日に働きます。」work / on Monday and Tuesday。',['I work on Monday and Tuesday.'],'両日を and で接続。'],
['「彼は電話に出ましたが、メッセージを取りませんでした。」answer the phone / but / take a message。',['He answered the phone, but he didn’t take a message.','He answered the phone but didn’t take a message.'],'but で対照、didn’t + 原形。'],
['「私は以前は車を運転できませんでした。」couldn’t / drive a car / before。',['I couldn’t drive a car before.'],'過去の能力の否定。'],
['「今は英語で簡単な標識を読むことができます。」can / read simple signs in English / now。',['I can read simple signs in English now.','Now I can read simple signs in English.'],'can + 原形。'],
['「去年私はカフェで働きました。」work / at a café / last year。',['I worked at a café last year.','Last year, I worked at a café.','I worked at a cafe last year.','Last year, I worked at a cafe.'],'過去形 worked。']
]);
D.notes['8']=[
['What / Where did と過去形','What は活動、Where は場所。did の直後は主語＋動詞原形。答えは過去形。','What did you do? I made copies. Where did you go? I went to the office.'],
['and / or / but','and は追加、or は選択、but は対照。共通する主語・動詞は必要に応じて省略。','I answered calls and took messages. I work Monday or Tuesday.'],
['can / can’t / could / couldn’t','現在の能力は can/can’t、過去の能力は could/couldn’t。どれも後ろは動詞原形。','I couldn’t type before, but I can type now.'],
['職歴の現在と過去','現在の仕事の習慣には現在形、過去の仕事には過去形を使い分ける。','I work at a library now. Last year, I worked at a café.'],
['Time sheet','time in は出勤・休憩後の開始、time out は退勤・休憩開始。実働時間は休憩時間を除いた合計。','Hourly rate: $16/hour. Hours: 5. Gross pay: $80.']
];
D.scenarios.push({unit:'8',title:'新しい職場で仕事を確認する',situation:'架空の職場で同僚と担当業務を確認します。',turns:[
{line:'What did you do this morning?',choices:['I prepared reports and answered calls.','I prepare yesterday report.','I did prepared calls.'],correct:0,explain:'過去の行動は過去形。'},
{line:'Where did you put the supplies?',choices:['I put them in the stockroom.','I putted they.','I did went stockroom.'],correct:0,explain:'put の過去形も put。場所を答える。'},
{line:'Can you make copies this afternoon?',choices:['Yes, I can.','Yes, I did can.','Yes, I can made.'],correct:0,explain:'can の短答。'}
]},{unit:'8',title:'職歴について話す',situation:'架空の面接で前職と現在の能力を説明します。',turns:[
{line:'Where did you work before?',choices:['I worked at a café.','I work before yesterday.','I did worked café.'],correct:0,explain:'過去形で前職を説明。'},
{line:'What were your duties?',choices:['I prepared food and cleared tables.','I prepares food yesterday.','I am duties.'],correct:0,explain:'過去形を and でつなぐ。'},
{line:'Can you use a computer?',choices:['Yes. I can write emails and make simple documents.','Yes. I can writes.','Yes. I could to use.'],correct:0,explain:'can + 動詞原形。'}
]});
D.speaking.push({unit:'8',title:'昨日の仕事を話す',model:'Yesterday I answered calls, made copies, and delivered mail. After work, I went to English class.',ja:'昨日は電話応対、コピー、郵便物の配達をしました。仕事の後は英語のクラスに行きました。'},{unit:'8',title:'昔と今の能力',model:'I couldn’t read English very well before, but now I can read simple emails.',ja:'以前は英語をあまり読めませんでしたが、今は簡単なメールが読めます。'});
D.freewrite.push({unit:'8',title:'職歴または学習歴',prompt:'現在の仕事・学習と過去の仕事・学習をそれぞれ2〜3文で説明しましょう。実在する職場名や個人情報は不要。and / but を使う。',model:'I study English at a community center now. I attend classes on Mondays and Wednesdays. Last year, I worked at a small store. I helped customers and handled money.',checks:['現在形と過去形を区別','担当業務・学習内容','and または but','個人情報不要']});
})();
