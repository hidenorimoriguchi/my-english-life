/* Original Unit 2 practice: education, registration and goals. */
(()=>{const {unit,D}=CONTENT;const U=unit('2');
U.vocab('A/D 語彙',[
['keyboard','キーボード','monitor','printer','screen','Use the keyboard to type.'],
['mouse','マウス（パソコン）','speaker','scanner','charger','Click with the mouse.'],
['monitor','モニター・画面表示機器','headphones','printer','desk','The monitor is large.'],
['printer','プリンター','keyboard','microphone','mouse','Use the printer for your form.'],
['headphones','ヘッドホン','mouse','monitor','folder','Bring headphones to class.'],
['laptop','ノートパソコン','calculator','notebook','printer','I need a laptop for class.'],
['file','ファイル','password','course','deadline','Open the file.'],
['password','パスワード','username','keyboard','website','Choose a strong password.'],
['type','文字を入力する','print','scan','draw','Type your full name.'],
['save','保存する','delete','close','share','Save your work.'],
['register','登録する・申し込む','graduate','teach','cancel','Register for a class.'],
['course','講座・コース','library','teacher','office','The course meets twice a week.'],
['fee','料金','grade','classroom','degree','The course fee is sixty dollars.'],
['schedule','予定表・時間割','application','certificate','lesson','Check the class schedule.'],
['deadline','締切','appointment','goal','classmate','The deadline is Friday.'],
['application','申込書','calendar','receipt','keyboard','Complete the application.'],
['certificate','修了証・証明書','uniform','assignment','notebook','She earned a certificate.'],
['goal','目標','result','fee','problem','My goal is to speak English.'],
['skill','技能','grade','classroom','cost','He wants to learn a new skill.'],
['training','研修・職業訓練','vacation','shopping','meeting','The center offers job training.'],
['child care','保育','bookkeeping','welding','carpentry','She is interested in child care.'],
['bookkeeping','簿記','child care','cooking','driving','Bookkeeping uses numbers.'],
['carpentry','大工仕事・木工','nursing','bookkeeping','child care','He takes a carpentry class.'],
['medical assistant','診療補助職','electrician','chef','accountant','She wants to become a medical assistant.'],
['practice','練習する','forget','cancel','borrow','Practice speaking every day.']
]);
U.gram('B/C/F 文法',[
['I want ___ English after work.','to study','study','studying','studied','want + to + 動詞の原形。'],
['Bea needs ___ a class before Monday.','to choose','choose','chooses','chose','need + to + 原形。'],
['They ___ to improve their reading.','want','wants','wanting','is want','複数主語の一般動詞は原形。'],
['He ___ to buy a notebook.','needs','need','needing','need to','he には三単現の -s。'],
['Do you want ___ a computer class?','to take','take','taking','took','Do you want to + 原形？'],
['___ your daughter need to study tonight?','Does','Do','Is','Are','単数主語の一般動詞の疑問文は Does。'],
['Does Dan want to learn? — Yes, he ___.','does','do','is','wants','Does の短い肯定の答えは does。'],
['We don’t need ___ a new computer.','to buy','buy','buys','buying','don’t need to + 動詞原形。'],
['She doesn’t ___ to take that class.','want','wants','wanting','wanted','doesn’t の後は動詞原形。'],
['What do you want ___?','to learn','learn','learned','learns','want to learn＝学びたい。'],
['I ___ call the office tomorrow.','will','am','did','will to','will の後は原形。'],
['We will ___ our teacher next week.','meet','meets','meeting','met','未来の will + meet。'],
['He will not come. He ___ be here tomorrow.','won’t','isn’t','doesn’t','will to','will not の短縮形は won’t。'],
['She’ll ___ the form online.','complete','completes','completed','completing','She’ll = She will、続く動詞は原形。'],
['___ you take the class next month?','Will','Does','Are','Is','Will + 主語 + 動詞原形？'],
['Will you bring your laptop? — Yes, I ___.','will','do','am','bring','Will の短い答えには will。'],
['I will ___ study at home tonight. I’m not certain.','probably','yesterday','last','every','probably は「たぶん」。will probably + 原形。'],
['___ I’ll take the afternoon course. I’m not sure yet.','Maybe','Yesterday','Always not','Last year','Maybe は「もしかすると」。未来の不確かな予定。'],
['We are going ___ our teacher on Friday.','to meet','meet','meeting','met','be going to + 原形。'],
['Mara ___ going to sign up for math.','is','are','am','be','Mara は三人称単数、is going to。'],
['I ___ going to practice after dinner.','am','is','are','do','I am going to + 原形。'],
['They ___ going to start next month.','are','is','am','does','They are going to。'],
['I have an appointment. I ___ the advisor at 3 tomorrow.','am meeting','meeting','will meeting','met','予定が決まっている場合、現在進行形でも未来を表せます。'],
['Which sentence means「明日の予定（予約済み）」?','I’m visiting the counselor tomorrow.','I visited the counselor yesterday.','I visit the counselor every week.','I’m at the counselor’s office now.','現在進行形＋tomorrow で予定を表すことがあります。'],
['「彼女は来週は受講しないでしょう」に合う文は？','She won’t take the class next week.','She will take the class next week.','She didn’t take the class last week.','She doesn’t take the class on Mondays.','won’t = will not、next week は来週。']
]);
U.read('D/F 実用読解',[
['講座案内：Basic Typing — Tuesdays, 6–7 p.m., $45. Which day is the class?','Tuesday','Monday','Wednesday','Friday','Tuesdays は毎週火曜日。'],
['講座案内：Digital Photos — Sat., 10 a.m.–noon, $30. How long is each class?','2 hours','1 hour','3 hours','30 minutes','午前10時から正午までは2時間。'],
['講座案内：Excel Basics $55 / Computer Basics $25. Which costs less?','Computer Basics','Excel Basics','Both cost the same','Neither has a fee','$25 は $55 より安い。'],
['案内：Registration closes May 8. Classes begin May 15. When is the deadline?','May 8','May 15','May 1','May 18','closes は登録受付が終了する日。'],
['講座案内：Bring your own laptop. A printer is available. What must students bring?','a laptop','a printer','paper only','a keyboard only','Bring your own laptop と明記。'],
['案内：Room 12 — English; Room 8 — Math; Room 4 — Computer Skills. Where is the math class?','Room 8','Room 12','Room 4','the office','Math の行に対応する教室番号。'],
['メール：I want to become a cook. First, I’ll take a cooking class. Then I’ll look for a job. What is the goal?','to become a cook','to buy a laptop','to learn math','to teach English','冒頭の want to が目標。'],
['学習計画：First, learn basic computer skills. Next, practice typing. Finally, apply for an office job. What is step two?','practice typing','apply for a job','learn basic computer skills','print a receipt','Next が第2段階。'],
['講座案内：English A — weekday mornings; English B — weekday evenings. Pat works every morning. Which fits her schedule?','English B','English A','both classes','neither class','仕事が午前なら evening の講座。'],
['案内：Free orientation on June 2. Course fee is $70. What is free?','the orientation','the course','the books','the certificate','Free がかかるのは orientation（説明会）。'],
['申込：Course: Bookkeeping; Start: Sep. 9; Time: 5:30 p.m. What is the student studying?','bookkeeping','carpentry','child care','English','Course は受講する講座。'],
['連絡：Class is canceled today. We’ll meet next Thursday. What will happen next Thursday?','The class will meet.','Registration will close.','The teacher will retire.','The class will end forever.','meet next Thursday は次の木曜日に授業をすること。']
]);
U.listen('A 聴解',[
['Which class does the speaker want to take?','I want to take a computer class this fall.','a computer class','a cooking class','a math class','a driving class','computer class が聞こえます。'],
['What does she need to bring?','Please bring your headphones to the language lab.','headphones','a printer','a monitor','a uniform','headphones＝ヘッドホン。'],
['When will registration open?','Registration will open on Monday morning.','Monday morning','Friday morning','Monday evening','Sunday afternoon','on Monday morning。'],
['How much is the course fee?','The course fee is forty-five dollars.','45 dollars','15 dollars','54 dollars','50 dollars','forty-five＝45。'],
['What is the speaker’s goal?','My goal is to work in an office next year.','work in an office','work in a restaurant','study art','buy an office desk','work in an office が目標。'],
['What will the speaker do first?','First, I’ll complete the application. Then I’ll pay the fee.','complete the application','pay the fee','take the final test','buy books','First が最初の行動。'],
['Will the speaker attend today?','I won’t be in class today. I have an appointment.','No.','Yes.','She is already there.','She will teach the class.','won’t be はいない予定。'],
['What time is the meeting?','I’m meeting my advisor at two thirty tomorrow.','2:30','3:20','12:30','2:13','two thirty は2時30分。'],
['Which room is the class in?','Your class is in room seventeen, next to the office.','Room 17','Room 7','Room 70','Room 11','seventeen＝17。'],
['What does the speaker say about the evening course?','Maybe I’ll take the evening course. I haven’t decided yet.','The speaker is not sure.','The speaker finished it.','It is canceled.','The speaker will teach it.','Maybe と haven’t decided が未決定を表す。']
]);
U.write('E 制御英作文',[
['「私は英語を学びたいです。」want と learn を使う。',['I want to learn English.'],'want to + 原形。'],
['「彼女は申込書を記入する必要があります。」need と complete を使う。',['She needs to complete the application.'],'needs to complete。'],
['「あなたは何を勉強したいですか？」want と study を使う。',['What do you want to study?'],'What do you want to + 原形？'],
['「彼は明日、勉強するでしょう。」will を使う。',['He will study tomorrow.','He’ll study tomorrow.'],'will study ＋ tomorrow。'],
['「私たちは来週その講座を受けないでしょう。」will not・take・the course を使う。',['We will not take the course next week.','We won’t take the course next week.'],'will not = won’t。'],
['「私は今夜、練習するつもりです。」be going to を使う。',['I am going to practice tonight.','I’m going to practice tonight.'],'am going to + 原形。'],
['「彼女はたぶん明日、電話するでしょう。」will と probably を使う。',['She will probably call tomorrow.','She’ll probably call tomorrow.'],'will probably + 動詞原形。'],
['「私は明日、先生に会う予定です。」現在進行形と my teacher を使う。',['I am meeting my teacher tomorrow.','I’m meeting my teacher tomorrow.'],'決まった未来の予定なので am meeting。']
]);
D.notes['2']=[
['want to / need to','「したい」は want to、「する必要がある」は need to。後ろは動詞原形。三人称単数の肯定では wants / needs。','I want to learn. She needs to register.'],
['will / won’t','will + 動詞原形で未来。否定は will not / won’t。probably は will の直後が自然です。Maybe は文頭にも置けます。','I’ll probably take the class. I won’t miss it.'],
['未来の予定','be going to + 原形は予定・意図。予約済みの予定には現在進行形も使えます。','I’m going to study. I’m meeting my teacher tomorrow.'],
['講座を選ぶ・目標を書く','講座名、曜日・時間、費用、締切を読み取ります。目標 → First → Next → Finally の順で計画を書きます。','My goal is to improve my English. First, I’ll practice every day.']
];
D.scenarios.push({unit:'2',title:'コミュニティセンターで英語講座を申し込む',situation:'受付で夜の講座について聞きましょう。',turns:[
{line:'How can I help you today?',choices:['I want to register for an English class.','I am a class fee.','I went a course.'],correct:0,explain:'want to register for で受講希望を伝える。'},
{line:'We have a morning class and an evening class.',choices:['I work in the morning. I need an evening class.','I need evening yesterday.','I am the morning class.'],correct:0,explain:'need + 名詞 でも必要なものを伝えられます。'},
{line:'The evening class starts next Tuesday.',choices:['Great! How much is the course fee?','I am Tuesday.','Where is my birthday?'],correct:0,explain:'How much is ...? で料金を尋ねます。'}
]}, {unit:'2',title:'クラスメートと学習目標を話す',situation:'授業後に目標について話します。',turns:[
{line:'What do you want to do this year?',choices:['I want to speak English more confidently.','I want speaking yesterday.','I want to English.'],correct:0,explain:'want to + speak。'},
{line:'How will you practice?',choices:['I’ll talk with my neighbors.','I will talking with my neighbors.','I am talk yesterday.'],correct:0,explain:'will + talk。'},
{line:'That sounds good!',choices:['Thanks! I’m going to practice every day.','Thanks! I going practice.','No, I will practiced.'],correct:0,explain:'be going to + practice。'}
]});
D.speaking.push({unit:'2',title:'目標を伝える',model:'I want to improve my English. I need to practice every day.',ja:'英語を上達させたいです。毎日練習する必要があります。'},{unit:'2',title:'未来の予定を説明',model:'I’ll probably take the evening class. I’m meeting my teacher tomorrow.',ja:'たぶん夜の講座を受けます。明日先生に会う予定です。'});
D.freewrite.push({unit:'2',title:'私の目標と3ステップ',prompt:'英語や仕事などの目標を1つ、達成するための手順を First / Next / Finally を使って4〜5文で書きましょう。',model:'I want to speak English at the store. First, I’ll learn useful phrases. Next, I’ll practice with a friend. Finally, I’ll try the phrases at the store next month.',checks:['want to / need to で目標や必要な行動を表した','First / Next / Finally で順序を表した','will または be going to の後を原形にした','達成する時期を書いた']});
})();
