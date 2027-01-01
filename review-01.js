/* Original cumulative review after Units 1–2. */
(()=>{const {unit,D}=CONTENT;const U=unit('R1');
D.units.splice(D.units.findIndex(x=>x[0]==='2')+1,0,['R1','Review 1–2','Unit 1・2 総復習','pp. 30–31','現在形・進行形、want/need to、未来、音節・強勢']);
U.gram('Units 1–2 文法',[
['A ___ bag（小さな白いバッグ）','small white','white small','smallly white','white and smallly','大きさ→色→名詞。'],
['Look at Rosa! She ___ a blue hat.','is wearing','wear','wearing','are wearing','Look! は今の服装。is wearing。'],
['He usually ___ a shirt to work.','wears','wear','wearing','is wear','usually は習慣。he wears。'],
['I don’t drink soda, and Leo doesn’t ___.','either','too','but','also not','否定の一致は either。'],
['She ___ to take a class in September.','wants','want','wanting','is want','She の現在形は wants。'],
['Does he ___ to bring his laptop?','need','needs','needed','needing','Does の後は原形。'],
['I’ll ___ the form this evening.','finish','finishes','finishing','finished','will + 動詞原形。'],
['They ___ going to start the course tomorrow.','are','is','am','do','They are going to + 原形。']
]);
U.read('Units 1–2 生活',[
['注文票：Qty 3 / Unit price $12 / Shipping $4. What is the subtotal?','$36','$40','$16','$12','subtotal は商品代のみ。3×12=36。'],
['講座案内：English Conversation — Wed., 7–8 p.m. When is the class?','Wednesday evening','Wednesday morning','Thursday evening','Saturday morning','Wed. は水曜日、7–8 p.m. は夜。'],
['メール：My friend wears glasses. She wants to study computer skills. What does she want to study?','computer skills','fashion','math','music','want to study の後ろを確認。']
]);
U.listen('Units 1–2 聴解',[
['What color is the speaker’s coat?','I’m wearing a dark green coat today.','dark green','light blue','dark brown','white','dark green は濃い緑。'],
['When will the speaker meet the advisor?','I’ll meet my advisor next Friday.','next Friday','this Monday','last Friday','next Monday','next Friday＝次の金曜日。'],
['What is the speaker’s goal?','I want to get better at reading English.','read English better','learn to cook','buy new clothes','teach math','get better at reading＝読むのが上達する。']
]);
U.pron('音節・強勢',[
['「teacher」は何音節？','2','1','3','4','teach-er の2音節。強勢は最初の teach。'],
['「computer」の強く読む部分は？（com – pu – ter）','pu','com','ter','すべて同じ','com-PU-ter。2番目を強く、他は弱く発音。'],
['「classroom」の強く読む部分は？（class – room）','class','room','両方とも強勢なし','roomだけ短く切る','CLASS-room。一般的には1番目の音節に主強勢。'],
['「application」は何音節？（ap-pli-ca-tion）','4','2','3','5','ap-pli-CA-tion。4音節、主強勢は3番目。'],
['「register」の強く読む部分は？（reg – is – ter）','reg','is','ter','強勢なし','REG-is-ter。最初の音節が強い。'],
['「notebook」は何音節？','2','1','3','4','note-book の2音節。主強勢は最初。']
]);
D.notes.R1=[['日課と今の行動','日課は現在形、今は am / is / are + -ing。','I wear glasses every day. I’m wearing a hat now.'],['目標・予定','want / need to + 原形、未来は will または be going to。','I want to study. I’ll practice tonight.'],['英語の音節と強勢','音節は母音を中心とした音のまとまり。強勢の音節は長め・はっきり、ほかは弱く。発音は模範音声を聞いて確かめましょう。','teacher, computer, application, register']];
D.scenarios.push({unit:'R1',title:'初対面のクラスメートと会話（総復習）',situation:'英語講座の休憩中、新しいクラスメートと話します。',turns:[
{line:'I like your jacket! Where do you usually shop?',choices:['Thanks! I usually shop at the mall.','I am usually shop.','I shopped tomorrow.'],correct:0,explain:'usually は習慣の現在形。'},
{line:'What do you want to learn here?',choices:['I want to learn useful phrases.','I want learning yesterday.','I want to learned phrases.'],correct:0,explain:'want to + learn。'},
{line:'Will you practice after class?',choices:['Yes, I’ll practice at home.','Yes, I’m practice at home.','Yes, I will practiced.'],correct:0,explain:'will + 原形。'}]});
D.speaking.push({unit:'R1',title:'音節と強勢：学習の単語',model:'Teacher. Computer. Application. Register. Notebook.',ja:'TEACH-er / com-PU-ter / ap-pli-CA-tion / REG-is-ter / NOTE-book。大文字の音節に強勢。'});
D.freewrite.push({unit:'R1',title:'日課と今後の学習計画',prompt:'普段の習慣、今の行動、今後の目標をそれぞれ1文で書きましょう。',model:'I study English every morning. I’m reading a book now. I want to speak English with my neighbors.',checks:['習慣は現在形','今は現在進行形','目標は want to + 原形']});
})();
