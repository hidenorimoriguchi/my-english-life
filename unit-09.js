/* Original Unit 9: home problems, requests and service information. */
(()=>{const {unit,D}=CONTENT;const U=unit('9');
U.vocab('A/D/F 語彙',[
['dishwasher','食器洗い機','dryer','washing machine','refrigerator','The dishwasher is not working.'],
['washing machine','洗濯機','dishwasher','oven','dryer','The washing machine is leaking.'],
['dryer','衣類乾燥機','dishwasher','sink','stove','My dryer is broken.'],
['sink','流し台','toilet','oven','window','The sink is clogged.'],
['faucet','蛇口','light bulb','outlet','lock','The faucet is dripping.'],
['light bulb','電球','lock','pipe','outlet','One light bulb is burned out.'],
['lock','錠・鍵の装置','faucet','window','doorbell','The lock is jammed.'],
['outlet','コンセント','light bulb','sink','ceiling','The outlet is not working.'],
['burner','コンロの加熱部分','drawer','lock','carpet','The front burner doesn’t work.'],
['cabinet drawer','収納棚の引き出し','ceiling','faucet','window','The cabinet drawer is stuck.'],
['plumber','配管修理業者','electrician','cashier','driver','I called a plumber about the leak.'],
['electrician','電気工事業者','plumber','waiter','teacher','The electrician checked the light.'],
['landlord','大家・貸主','tenant','neighbor','customer','I told my landlord about the problem.'],
['tenant','借主・入居者','landlord','salesperson','visitor','The tenants asked for repairs.'],
['broken','壊れた','clean','new','comfortable','Our window is broken.'],
['cracked','ひびが入った','stained','bent','clogged','The wall is cracked.'],
['clogged','詰まった','scratched','burned out','torn','The kitchen sink is clogged.'],
['dripping','水がぽたぽた落ちている','jammed','stained','bent','The faucet is dripping.'],
['jammed','動かなくなった・詰まって動かない','dripping','scratched','torn','The drawer is jammed.'],
['burned out','電球などが切れた','clogged','cracked','stained','The bathroom light bulb is burned out.'],
['scratched','ひっかき傷がある','bent','jammed','dripping','The tabletop is scratched.'],
['stained','しみがついた','cracked','clogged','burned out','The carpet is stained.'],
['torn','破れた','bent','stained','jammed','The curtain is torn.'],
['bent','曲がった','clogged','dripping','burned out','The metal chair leg is bent.'],
['invoice','請求書','invitation','time sheet','application','The invoice lists each repair.']
]);
U.gram('B/C/F 文法',[
['Could you ___ the window, please?','fix','fixes','fixed','fixing','Could you + 原形で丁寧に依頼。'],
['Can you ___ a repair person?','call','calls','called','calling','Can you + 原形。'],
['Would you ___ the lock, please?','check','checks','checked','checking','Would you + 原形。'],
['Will you ___ the light bulb, please?','change','changed','changes','changing','Will you + 原形。'],
['Choose the polite acceptance: Could you check the sink?','Yes, of course.','I check yesterday.','Yes, I could to.','I don’t the sink.','Yes, of course.＝もちろんです。'],
['Choose a polite refusal: Would you come now?（今は無理）','Sorry, I can’t right now.','Yes, of course.','I can’t to came now.','No, yesterday.','Sorry を添えて断る。'],
['Which plumber ___ you recommend?','do','does','did yesterday','are','you の現在形の疑問文は do。'],
['Which service ___ she recommend?','does','do','is','has','she の現在形疑問文は does。'],
['Which store does he ___?','prefer','prefers','preferred','preferring','does の後は原形。'],
['Which restaurant do they ___?','like','likes','liked yesterday','liking','they は do、動詞は原形。'],
['I recommend Pine Repair because it ___ open on Saturdays.','is','are','be','am','it is open。'],
['He ___ the cheaper company.（現在形）','recommends','recommend','recommended last week','recommending','he の現在形は recommends。'],
['Choose the question asking a choice between two repair services.','Which repair service do you prefer, A or B?','Where repair service you prefer?','Which repair service does you prefer?','What time do you prefer repair service?','Which + 名詞 + do you + 原形。'],
['Which company do you recommend? — I recommend A ___ it’s cheaper.','because','than','or','before not','because + 主語・動詞で理由。'],
['The two companies charge $70 and $90 per hour. The first one is ___.','cheaper','more expensive','the most expensive of three','as expensive','70ドルは90ドルより安い。'],
['Let’s ___ the old table.（repair）','repair','repairs','repaired','repairing','Let’s + 原形で提案。'],
['Let’s not ___ a new chair today.','buy','buys','bought','buying','Let’s not + 原形。'],
['Choose the suggestion for cleaning the kitchen.','Let’s clean the kitchen.','Let’s cleaning the kitchen.','Let’s cleans the kitchen.','Let’s cleaned the kitchen.','Let’s + 動詞原形。'],
['Choose the suggestion not to spend money today.','Let’s not spend money today.','Let’s don’t spend money today.','Let’s no spend money today.','Let’s not spent money today.','Let’s not + 原形 spend。'],
['A: Let’s call the manager. B: ___（賛成）','Great! Let’s do that.','No, let’s not.','Sorry, I don’t know.','I called yesterday.','提案に同意する表現。'],
['A: Let’s buy new furniture. B: ___（反対し、修理を提案）','Let’s not buy new furniture. Let’s repair the old furniture.','Let’s buy all the new furniture.','We repaired it last year.','Let’s not repaired it.','Let’s not / Let’s で別案を伝える。'],
['The faucet ___ dripping right now.','is','are','am','be','単数の主語 + is + -ing。'],
['The bedroom walls ___ cracked.','are','is','am','be','複数の walls は are。'],
['I am writing ___ the broken oven.（～について）','about','to','at','on a','write about ... で用件を説明。'],
['Could you please ___ someone to repair it?','send','sends','sent','sending','Could you please + 原形。']
]);
U.read('C/D/E/F 架空広告・掲示・請求書',[
['架空業者広告：Lake Repair $80/hour, Mon–Fri 9–5. Elm Repair $65/hour, Mon–Sat 8–6. Which has the lower hourly rate?','Elm Repair','Lake Repair','both cost the same','neither lists a rate','65ドルは80ドルより安い。'],
['架空業者広告：A: open Mon–Fri 8–4. B: open every day 8–8. Which is open on Sunday?','B','A','both','neither','every day に日曜を含む。'],
['架空広告：Oak Plumbing — free estimates, insured. River Plumbing — $50 estimate, insured. Which offers free estimates?','Oak Plumbing','River Plumbing','both','neither','free estimates＝無料見積もり。架空広告。'],
['架空掲示：Elevator maintenance on Tuesday from 10 a.m. to noon. When is the elevator maintenance?','Tuesday morning','Tuesday evening','Monday morning','Wednesday afternoon','10 a.m. から正午は午前。'],
['架空掲示：Residents, please report broken hallway lights to the office. What should residents report?','broken hallway lights','new furniture','parking permits','delivery times','report＝知らせる。'],
['架空メール：To: Building Office / Subject: Broken kitchen faucet. What is the email about?','a broken kitchen faucet','a broken window','a missing package','a rent payment','Subject 欄。'],
['架空メール：The bedroom window won’t close. Could you send someone to repair it? What does the tenant request?','a window repair','a new refrigerator','a rent increase','a new apartment','send someone to repair it。'],
['架空メール：I attached three photos of the damaged floor. What is in the attachment?','three photos','three bills','a lease agreement','a job application','attached＝添付した。'],
['架空請求書：Sink $70 / Faucet $45 / Subtotal $115 / Tax $8.05 / Total $123.05. What is the subtotal?','$115','$123.05','$8.05','$70','Subtotal 欄。'],
['架空請求書：Door repair $90 / Window repair $145 / Lock repair $60. Which repair costs the most?','window repair','door repair','lock repair','all cost the same','145ドルが最高額。'],
['架空請求書の条件：Repairs guaranteed for 30 days. A problem returns after 12 days. Is 12 days within 30 days?','Yes','No','The guarantee is 12 months','The guarantee is not stated','12日は30日以内。実際の保証判断でなく英語の条件を読む練習。'],
['架空予算：$300. Repair table $90, repair sink $120, new chair $150. Which two different choices cost $210 in total?','repair the table and sink','repair the sink and buy a chair','repair the table and buy a chair','buy all three','90＋120＝210ドル。']
]);
U.listen('A 聴解',[
['What is the problem?','The kitchen sink is clogged, and water won’t go down.','a clogged sink','a broken light','a torn curtain','a jammed lock','clogged sink＝詰まった流し台。'],
['Who does the speaker want to call?','Could you call the building manager, please?','the building manager','the cashier','the teacher','the doctor','building manager。'],
['When can the repair person come?','We can send someone tomorrow between nine and eleven in the morning.','tomorrow, 9–11 a.m.','today, 9–11 p.m.','tomorrow at noon','next week at night','tomorrow, nine and eleven in the morning。'],
['What needs to be changed?','The light bulb in the hall burned out. Could you change it?','the light bulb','the carpet','the door','the sink','light bulb。'],
['Which service is recommended?','I recommend Maple Repair because it is open on weekends.','Maple Repair','Lake Repair','the grocery store','the bank','I recommend Maple Repair。'],
['Why does the speaker recommend the business?','I like that service because it gives free estimates.','It gives free estimates.','It is the closest store.','It sells furniture.','It is open at night.','because の後の free estimates。'],
['What is the landlord’s response?','Yes, of course. I can have someone check the window this afternoon.','The landlord agrees to send someone.','The landlord refuses to help.','The landlord asks for a new window today.','The landlord asks for a receipt.','Yes, of course と提案。'],
['What is damaged?','The carpet has a large stain near the front door.','the carpet','the dryer','the ceiling','the lock','carpet に stain（しみ）。'],
['What does the speaker suggest?','Let’s repair the table. Let’s not buy a new one yet.','repair the table','buy a new table','replace the refrigerator','paint the walls','Let’s repair ...。'],
['What is the bill total?','The total for the repair is one hundred and twenty-five dollars and fifty cents.','$125.50','$120.55','$150.25','$125.05','125 dollars and 50 cents。']
]);
U.write('B/C/E 制御英作文',[
['「窓を直していただけますか？」Could you / fix the window / please。',['Could you fix the window, please?','Could you please fix the window?'],'Could you + 原形。'],
['「流し台を確認してくれますか？」Can you / check the sink / please。',['Can you check the sink, please?','Can you please check the sink?'],'Can you + 原形。'],
['「どの配管修理業者をお勧めしますか？」Which plumber / do you / recommend。',['Which plumber do you recommend?'],'Which + 名詞 + do you + 原形。'],
['「彼女はどの店を勧めますか？」Which store / she / recommend。',['Which store does she recommend?'],'does + 主語 + 原形。'],
['「私たちは古いテーブルを修理しましょう。」Let’s / repair / the old table。',['Let’s repair the old table.'],'Let’s + 原形。'],
['「今日は新しい椅子を買わないでおきましょう。」Let’s not / buy a new chair / today。',['Let’s not buy a new chair today.'],'Let’s not + 原形。'],
['「台所の蛇口から水がぽたぽた落ちています。」The kitchen faucet / drip。',['The kitchen faucet is dripping.'],'現在進行形 is dripping。'],
['「修理のために誰かを送っていただけますか？」Could you please / send someone / to repair it。',['Could you please send someone to repair it?'],'丁寧な具体的な依頼。']
]);
D.notes['9']=[
['Can / Could / Will / Would you ...?','すべて動詞原形で依頼を作る。Could you / Would you は丁寧な依頼でよく使う。','Could you check the faucet, please? Yes, of course.'],
['Which + 名詞 + do/does ...?','候補から選ぶ質問。you/they は do、he/she は does、後ろは原形。','Which service does she recommend?'],
['推薦と理由','I recommend / prefer / like ... because + 理由。営業時間・料金など広告の事実を確かめる。','I recommend this service because it is open on weekends.'],
['住宅の問題・メール','Subject に簡潔な件名、本文に問題・具体的な修理依頼・連絡可能な時間を書く。実際の緊急、電気・ガスの危険は専門家へ。','Subject: Kitchen sink. The sink is clogged. Could you send someone to check it?'],
['Let’s / Let’s not と請求書','提案は Let’s (+ not) + 原形。invoice の作業項目、subtotal、tax、total、guarantee を区別する。','Let’s repair the old table. Let’s not buy a new one.']
];
D.scenarios.push({unit:'9',title:'管理会社に修理を依頼する',situation:'架空のアパートで水漏れを連絡します。',turns:[
{line:'Building office. How can I help you?',choices:['The faucet in my kitchen is dripping.','The faucet dripping yesterday is.','I am a faucet.'],correct:0,explain:'具体的な問題を説明。'},
{line:'I see. What would you like us to do?',choices:['Could you send someone to check it, please?','Could you sends someone?','I repaired tomorrow.'],correct:0,explain:'Could you + 原形。'},
{line:'Someone can come tomorrow morning.',choices:['That works for me. Thank you.','That do work yesterday.','Thank you, no tomorrow morning is.'],correct:0,explain:'That works for me.＝その時間で大丈夫です。'}
]},{unit:'9',title:'修理業者を比較する',situation:'架空の業者広告を友人と見比べます。',turns:[
{line:'Which service do you recommend?',choices:['I recommend the one that is open on Saturday.','I recommends one.','I recommend yesterday Saturday done.'],correct:0,explain:'recommend + 対象。'},
{line:'Why do you prefer it?',choices:['Because I’m free on Saturday.','Because the Saturday is cheaper than the repair.','Or I free Saturday.'],correct:0,explain:'because + 理由。'},
{line:'Should we call them?',choices:['Yes, let’s call and ask for an estimate.','Yes, let’s calling.','Yes, let’s called.'],correct:0,explain:'Let’s + 原形で提案。'}
]});
D.speaking.push({unit:'9',title:'問題と依頼を伝える',model:'The kitchen sink is clogged. Could you please send someone to check it?',ja:'台所の流し台が詰まっています。確認に来てくれる方を手配していただけますか。'},{unit:'9',title:'理由を添えて提案する',model:'Let’s call the repair service because it is open on Saturday. Let’s not buy a new appliance yet.',ja:'土曜日も営業しているので、その修理業者に電話しましょう。まだ新しい家電は買わないでおきましょう。'});
D.freewrite.push({unit:'9',title:'管理会社への修理依頼メール',prompt:'架空の住宅の問題を一つ選び、宛先・件名と3〜5文の依頼メールを書きましょう。実際の住所や電話番号は不要。',model:'To: Building Office\nSubject: Bedroom window\nHello,\nThe bedroom window does not close properly. Could you please send someone to check it? I am available tomorrow morning. Thank you for your help.\nBest regards,\nA tenant',checks:['宛先・件名','具体的な問題','丁寧な依頼','都合・お礼','個人情報を入れない']});
})();
