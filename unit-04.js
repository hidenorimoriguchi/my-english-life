/* Unit 4: Original fictional examples for language practice, not medical guidance. */
(()=>{const {unit,D}=CONTENT;const U=unit('4');
U.vocab('A/D 語彙',[
['appointment','予約・診察予約','receipt','invitation','schedule change','I have an appointment at ten.'],
['waiting room','待合室','parking lot','break room','bedroom','The waiting room is on the left.'],
['receptionist','受付係','driver','customer','patient','The receptionist asked my name.'],
['patient','患者','visitor','mechanic','cashier','The patient is in the waiting room.'],
['symptom','症状','address','appointment','signature','Please describe your symptoms.'],
['headache','頭痛','backache','toothache','earache','I have a headache.'],
['backache','背中・腰の痛み','headache','fever','cough','He has a backache.'],
['toothache','歯痛','sore throat','backache','stomachache','She has a toothache.'],
['sore throat','のどの痛み','runny nose','sprained ankle','headache','I have a sore throat.'],
['cough','せき','cut','bruise','rash','He has a cough.'],
['fever','発熱','dizziness','bruise','sore throat','She told the nurse she had a fever.'],
['rash','発疹','cough','headache','toothache','I have a rash on my arm.'],
['dizzy','めまいがする','hungry','excited','busy','I felt dizzy yesterday.'],
['bruise','あざ','fever','cough','fracture','He has a bruise on his leg.'],
['sprain','捻挫する','sign','slip','drop','She sprained her ankle.'],
['ankle','足首','wrist','elbow','shoulder','My ankle hurts.'],
['wrist','手首','knee','ankle','neck','He hurt his wrist.'],
['injury','けが','appointment','warning','insurance','The report describes an injury.'],
['accident report','事故報告書','receipt','class roster','travel brochure','Please complete an accident report.'],
['slip','滑る','carry','lift','wash','I slipped on a wet floor.'],
['fall','転ぶ・落ちる','stand','walk','open','He fell near the door.'],
['warning','警告','greeting','discount','receipt','Read the warning on the sign.'],
['label','ラベル・表示','record','timetable','application','The label has important information.'],
['pharmacist','薬剤師','plumber','electrician','dentist','I asked the pharmacist a question.'],
['signature','署名','description','phone number','date of birth','Write your signature at the bottom.']
]);
U.gram('B/C/F 文法',[
['You ___ ask the receptionist about the appointment.（したほうがよい）','should','should to','shoulds','shoulding','should + 動詞原形。'],
['He should ___ the sign before entering.','read','reads','reading','to read','should の後は原形。'],
['You ___ leave your bag in the doorway.（置かないほうがよい）','shouldn’t','should to not','shouldn’t to','shoulds not','shouldn’t + 原形。'],
['What ___ I do if I have a question?','should','shoulds','am','does','What should I do?＝どうすればよいですか。'],
['___ we ask at the front desk?（尋ねたほうがよいですか）','Should','Does','Are','Should to','Should + 主語 + 原形。'],
['Mia ___ to sign the visitor form.','has','have','having','had to','三人称単数は has to。'],
['I ___ to show my ticket at the door.','have','has','having','must','have to + 原形。'],
['They ___ to wear ID badges at work.','have','has','having','must','They have to。'],
['Does he ___ to fill out the form?','have','has','had','having','Does の後は have to。'],
['Do you ___ to make an appointment?','have','has','having','haves','Do you have to ...?'],
['She doesn’t ___ to arrive early.（早く来る必要はない）','have','has','had','having','doesn’t have to＝必要はない。'],
['We don’t ___ to pay today.','have','has','had','having','don’t have to。'],
['The sign says you ___ enter without permission.（禁止）','must not','don’t have to','should to','must to','must not＝禁止。'],
['Visitors ___ check in first.（必須）','must','must to','musts','musting','must + 原形＝必須。'],
['Drivers must ___ at the stop sign.','stop','stops','stopping','to stop','must の後は原形。'],
['You ___ bring a pen; pens are provided.（持って来る必要はない）','don’t have to','must not','has to','must to','用意されているので持参は任意。'],
['This area is closed. You ___ go inside.（入ってはいけない）','must not','don’t have to','have to','must to','must not は禁止。'],
['Does she have to wait here? — Yes, she ___.','does','do','has','is','Does の短い答えは does。'],
['Do they have to sign? — No, they ___.','don’t','doesn’t','aren’t','haven’t','Do の短い否定答えは don’t。'],
['She ___ her wrist last Tuesday.（hurt）','hurt','hurts','hurted','hurting','hurt は過去形も hurt。'],
['I ___ on the wet floor yesterday.（slip）','slipped','slips','sliping','slip','slip の過去形は slipped。'],
['Where did you ___?（転びましたか）','fall','fell','falls','falling','did の後は原形。'],
['He ___ a bruise on his knee now.','has','have','had yesterday','having','現在の状態・he has。'],
['___ did the accident happen? — At 2:30 p.m.','When','Who','Which','How many','時刻を尋ねる When。'],
['I should ___ the instructions carefully.','read','reads','reading','to reading','助言 should + 原形。']
]);
U.read('D/E/F 架空文書の読解',[
['架空受付案内：Check in at Desk B. Please bring your appointment card. Where should visitors check in?','Desk B','Desk A','Room 3','outside','Desk B が指定の受付。'],
['架空施設表示：STAFF ONLY. What does the sign mean?','Visitors must not enter.','Everyone must enter.','No one works here.','Visitors can eat here.','職員専用の表示。'],
['練習用ラベル：Product name: Sample A. Made for language practice only. Which item is the product name?','Sample A','language practice','product name','made for','Product name 欄。実薬ではありません。'],
['練習用架空ラベル：Questions? Ask a pharmacist. Who can answer questions?','a pharmacist','a driver','a cashier','a classmate','Ask a pharmacist の対象を読む。実薬の使用方法ではありません。'],
['架空注意表示：Keep the cap closed. What is the instruction about?','the cap','the date','the address','the price','cap はふた。'],
['架空受付票：Date: March 12 / Time: 8:40 a.m. / Room: 6. When is the appointment?','8:40 a.m.','8:40 p.m.','6:00 a.m.','12:00 p.m.','時刻欄を確認。'],
['架空事故報告：Location: north entrance. Time: 10:25 a.m. Where did it happen?','at the north entrance','at the south entrance','in the kitchen','at the bus stop','Location は場所。'],
['架空事故報告：I slipped near the door. I hurt my wrist. What was injured?','the wrist','the ankle','the shoulder','the knee','hurt my wrist が手首のけが。'],
['架空事故報告：First, I carried a box. Then, I slipped. What happened first?','The person carried a box.','The person slipped.','The person left work.','The person called a friend.','First は最初、Then は次。'],
['架空報告書：Name / Date / Description / Signature. Where does the writer sign?','Signature','Date','Description','Name','Signature＝署名欄。'],
['架空施設案内：Gloves are required in Room 2. What does required mean here?','necessary','optional','free','broken','required＝必須。'],
['架空施設案内：You may bring a water bottle, but it is not required. Which is true?','You don’t have to bring one.','You must bring one.','You must not bring one.','You must buy one here.','not required＝必須ではない。']
]);
U.listen('A/B/C 聴解',[
['What does the caller want to make?','Hello. I’d like to make an appointment, please.','an appointment','a payment','a report','a reservation for dinner','make an appointment＝予約する。'],
['When is the appointment?','Your appointment is at nine thirty on Thursday.','Thursday at 9:30','Tuesday at 9:30','Thursday at 3:30','Friday at 9:00','Thursday、nine thirty。'],
['Where does the receptionist want the visitor to go?','Please wait in Room Four.','Room 4','Room 2','Desk 4','the parking lot','Room Four。'],
['What symptom does the speaker describe?','I have a sore throat today.','a sore throat','a backache','a toothache','a bruise','sore throat＝のどの痛み。'],
['Which part of her body did she hurt?','I slipped yesterday and hurt my ankle.','her ankle','her wrist','her neck','her elbow','ankle＝足首。'],
['What did the speaker do yesterday?','I fell near the entrance yesterday afternoon.','fell near the entrance','called a plumber','bought a ticket','signed a lease','fell は fall の過去形。'],
['What does the clerk say visitors have to do?','Visitors have to sign in at the front desk.','sign in','pay for parking','bring a ticket','wait outside','have to＝必要。sign in＝受付で記入。'],
['What is not required?','You don’t have to print the form.','printing the form','writing your name','checking in','reading the sign','don’t have to＝必要はない。'],
['Where must visitors not park?','Visitors must not park in the staff lot.','in the staff lot','near the library','on the street','at the store','must not＝禁止。'],
['What information does the worker ask for?','Please tell me the date and time of the accident.','the date and time','the price and size','your class schedule','your favorite food','date and time＝日付と時刻。']
]);
U.write('B/E/F 制御英作文',[
['「私は診察予約があります。」have an appointment を使う。',['I have an appointment.'],'have an appointment。'],
['「彼は受付で尋ねるべきです。」should / ask at the front desk を使う。',['He should ask at the front desk.'],'should + 原形。'],
['「私たちは報告書に署名しなければなりません。」have to / sign the report を使う。',['We have to sign the report.'],'have to + 原形。'],
['「彼女は予約をする必要がありますか？」Does / make an appointment を使う。',['Does she have to make an appointment?'],'Does の後は have to。'],
['「私は昨日滑りました。」slip を使う。',['I slipped yesterday.','Yesterday, I slipped.'],'slip → slipped。'],
['「ここに入ってはいけません。」You must not / enter here を使う。',['You must not enter here.'],'must not + 原形。'],
['「明日、書類を印刷する必要はありません。」You / don’t have to / print the form を使う。',['You do not have to print the form tomorrow.','You don’t have to print the form tomorrow.'],'don’t have to は任意。'],
['「事故は何時に起こりましたか？」What time / happen を使う。',['What time did the accident happen?'],'did + 原形。']
]);
D.notes['4']=[
['症状とけがを言う','have a headache / have a cough は症状。My ankle hurts. / I hurt my ankle. は現在の痛みと過去のけが。これは言語練習で、診断や治療の助言ではありません。','I have a cough. I hurt my wrist yesterday.'],
['should / shouldn’t','助言を表す should / shouldn’t の後は原形。疑問文は Should I ...?','Should I ask at the front desk?'],
['have to / has to','必要性。I / you / we / they は have to、he / she は has to。疑問・否定は do / does を使う。','Does she have to sign? Yes, she does.'],
['must / must not / don’t have to','must＝必須、must not＝禁止、don’t have to＝必須ではない。禁止と任意を区別します。','You must check in. You must not enter. You don’t have to print the form.'],
['事故報告と表示','Date、Time、Location、Description、Signature を確認し、過去形で起きたことを順番に伝えます。実際の医薬品の注意表示は専門家と確認してください。','First, I carried a box. Then, I slipped.']
];
D.scenarios.push({unit:'4',title:'受付で予約を伝える',situation:'架空のクリニック受付で予約情報を確認する英会話です。実際の医療相談ではありません。',turns:[
{line:'Hello. How can I help you?',choices:['I have an appointment at ten.','I’m a receipt.','I had tomorrow.'],correct:0,explain:'I have an appointment で予約を伝えます。'},
{line:'Please tell me what brings you here.',choices:['I have a sore throat.','I have a sore ticket.','My throat have me.'],correct:0,explain:'have a sore throat はのどの痛み。'},
{line:'Please wait in Room Three.',choices:['Okay. Thank you.','I do not room.','Yesterday, please.'],correct:0,explain:'指示を確認して短く丁寧に返す。'}
]},{unit:'4',title:'報告書の書き方を確認する',situation:'架空の職場で事故報告書の欄を確認します。',turns:[
{line:'What happened?',choices:['I slipped near the entrance.','I slip tomorrow.','I am a report.'],correct:0,explain:'過去形 slipped で経緯を伝える。'},
{line:'What time did it happen?',choices:['At two fifteen.','In the entrance.','My wrist.'],correct:0,explain:'What time? には時刻で答える。'},
{line:'Please sign the report here.',choices:['Do I have to write the date, too?','Does I sign?','I signed tomorrow.'],correct:0,explain:'Do I have to ...? で必要事項を確認。'}
]});
D.speaking.push({unit:'4',title:'予約・症状を伝える',model:'I have an appointment at ten. I have a sore throat.',ja:'10時に予約があります。のどが痛いです。'}, {unit:'4',title:'必要かどうかを確認する',model:'Do I have to sign this form? Where should I wait?',ja:'この書類に署名する必要がありますか。どこで待てばよいですか。'});
D.freewrite.push({unit:'4',title:'架空の事故報告書',prompt:'実際の個人情報は使わず、架空の日時・場所・経緯・けがを4文程度で報告しましょう。',model:'The accident happened on May 8 at 2 p.m. I was near the east door. I slipped on a wet floor. I hurt my wrist.',checks:['日付・時刻・場所がある','過去形で経緯を記述','けがの部位を明示','実名や実際の医療情報を含めない']});
})();
