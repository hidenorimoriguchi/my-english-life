/* Original cumulative review after Units 3–4. */
(()=>{const {unit,D}=CONTENT;const U=unit('R2');
D.units.splice(D.units.findIndex(x=>x[0]==='4')+1,0,['R2','Review 3–4','Unit 3・4 総復習','pp. 56–57','過去形・日課・助言・必要性、文の強勢']);
U.gram('Units 3–4 文法',[
['Last night I ___ my neighbor a ride.','gave','give','gived','giving','give → gave。'],
['Did you ___ your car yesterday?','wash','washed','washes','washing','did + 原形。'],
['I usually walk, but yesterday I ___ the bus.','took','take','takes','taking','yesterday は過去。take → took。'],
['He didn’t ___ breakfast this morning.','make','made','makes','making','didn’t の後は原形。'],
['You should ___ the sign.','read','reads','reading','to read','should の後は原形。'],
['Does Tina ___ to sign in?','have','has','had','having','Does + 主語 + have to。'],
['The sign says visitors ___ enter the staff room.（禁止）','must not','don’t have to','must to','should to','must not＝禁止。'],
['We ___ bring a pen; one is provided.（任意）','don’t have to','must not','has to','must to','don’t have to＝必要はない。']
]);
U.read('Units 3–4 生活',[
['架空日記：First I washed the car. Then I went to the store. What happened second?','went to the store','washed the car','went to work','called the clinic','Then が次の出来事。'],
['架空報告：Date: June 4. Location: west door. Injury: ankle. What was injured?','ankle','wrist','head','shoulder','Injury 欄はけが。'],
['架空表示：Please enter through Door 1. Door 2 is closed. Which door is open for visitors?','Door 1','Door 2','Both doors','Neither door','Door 1 から入るよう案内。']
]);
U.listen('Units 3–4 聴解',[
['What did Ana do yesterday?','Ana made dinner yesterday and washed the dishes after dinner.','made dinner and washed the dishes','went shopping','called the doctor','visited a friend','made、washed は過去の行動。'],
['What is the speaker asking about?','Do I have to show my appointment card?','whether the card is required','the cost of a car','a bus schedule','a restaurant','have to は必要性の質問。'],
['What happened first?','First, I called a mechanic. Then, I took a taxi home.','called a mechanic','took a taxi home','went to the library','made coffee','First の行動。']
]);
U.pron('文の強勢',[
['「事故は月曜ではなく火曜」を特に強調するなら、I fell on Tuesday. のどの語？','Tuesday','I','on','fell','曜日の対比では Tuesday を強調。'],
['「私はバスではなく電車で行った」を強調：I took the train.','train','I','took','the','乗り物の対比は train に強勢。'],
['「電話をしたのは私自身」を強調：I called the office.','I','called','the','office','行為者の対比では I を強く。'],
['「昨日電話した、今日は違う」を強調：I called yesterday.','yesterday','I','called','すべて同じ','時間の対比は yesterday。'],
['通常の文では内容語と機能語のどちらを強く読むことが多い？','内容語（名詞・動詞など）','冠詞だけ','前置詞だけ','すべて必ず同じ','一般的には意味を担う内容語が強く、機能語は弱くなることが多い。'],
['「必須ではなく、禁止だ」を強調：You must not enter.','not','You','enter','すべて同じ','禁止を対比するとき not を強調。文脈によって強勢は変化します。']
]);
D.notes.R2=[['日課と過去の出来事','現在形で習慣、過去形で終わった出来事。did / didn’t の後は原形。','I usually make breakfast. I made breakfast yesterday.'],['助言・必要・禁止','should＝助言、have to / must＝必要、must not＝禁止、don’t have to＝任意。','You should ask. You must not enter.'],['文の強勢','伝えたい新情報や対比の語を強く読みます。例えば曜日を訂正する際は Tuesday を強調。','I fell on TUESDAY, not Monday.']];
D.scenarios.push({unit:'R2',title:'昨日の出来事と今日の確認',situation:'架空の職場の受付で、昨日の経緯と今日の書類を確認します。',turns:[{line:'What happened yesterday?',choices:['I slipped in the hallway.','I slip tomorrow.','I am slipped every day.'],correct:0,explain:'昨日なので過去形。'},{line:'Did you complete the report?',choices:['No, I didn’t.','No, I don’t yesterday.','No, I wasn’t complete.'],correct:0,explain:'Did の答えは did / didn’t。'},{line:'You have to sign the form today.',choices:['Do I have to write the date, too?','Does I have to?','I must to sign.'],correct:0,explain:'Do I have to ...? で必要性の確認。'}]});
D.speaking.push({unit:'R2',title:'対比する語を強く読む',model:'I called on Tuesday, not Monday. I took the train, not the bus.',ja:'Tuesday / Monday、train / bus の対比を意識して音読。'});
D.freewrite.push({unit:'R2',title:'昨日の出来事と今日の予定',prompt:'架空の昨日の行動を2文、今日必要なこと・任意のことを2文書いてみましょう。',model:'Yesterday, I went to the office. I signed a form. Today, I have to check in at the front desk. I don’t have to print the form.',checks:['過去形2文','have to で必須事項','don’t have to で任意事項']});
})();
