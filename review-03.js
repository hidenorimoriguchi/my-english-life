/* Original cumulative review after Units 5–6. */
(()=>{const {unit,D}=CONTENT;const U=unit('R3');
D.units.splice(D.units.findIndex(x=>x[0]==='6')+1,0,['R3','Review 5–6','Unit 5・6 総復習','pp. 82–83','頻度・時間・過去形・疑問文のイントネーション']);
U.gram('Units 5–6 文法',[
['___ do you go on vacation? — Once a year.','How often','How long','When did','How much','頻度は How often。'],
['___ did the trip take? — Three hours.','How long','How often','How many','How old','所要時間は How long。'],
['Choose the usual neutral word order.','I often take the train.','I take often the train.','I the train often take.','I ofter take the train.','一般動詞の前に頻度副詞。'],
['Last summer we ___ downtown.','went','go','goes','going','過去形 went、downtown の前に to 不要。'],
['When did you ___ here?','move','moved','moves','moving','When did + 原形。'],
['They got married ___ 2020.','in','on','at','ago','年は in。'],
['I graduated two years ___.','ago','on','in','at','期間 + ago。'],
['All four people speak English. ___ speaks English.','Everyone','No one','Some one not','Any','everyone＝全員、単数。']
]);
U.read('Units 5–6 生活',[
['架空時刻表：Train A leaves 8:05 / B leaves 9:15 / C leaves 12:30. How many leave before noon?','two','one','three','none','正午前は8:05と9:15。'],
['架空年表：2015 graduated / 2017 found a job / 2021 moved. What happened after graduation and before the move?','found a job','graduated','moved','retired','2015と2021の間は2017。'],
['架空旅のメール：I traveled by train, and my friend drove home. Who drove home?','the writer’s friend','the writer','both people','no one','my friend drove home。']
]);
U.listen('Units 5–6 聴解',[
['How often does the speaker fly?','I fly to visit my family twice a year.','twice a year','for two hours','twice a week','once a year','twice a year。'],
['How long did the speaker stay?','We stayed for four nights in a small hotel.','four nights','four weeks','one night','two days','for four nights。'],
['When did the speaker finish school?','I finished school in May, twenty fifteen.','May 2015','March 2015','May 2016','June 2020','May、twenty fifteen。']
]);
U.pron('疑問文のイントネーション',[
['普通の情報を求める Wh疑問文：Where did you go? 語尾の基本的なイントネーションは？','下がる ↘','上がる ↗','必ず平ら →','全ての語で上がる','情報を求める Wh疑問文は典型的に語尾が下降。文脈により変わる場合があります。'],
['選択疑問文：Do you want tea or coffee? 二択の選択を求めるときは？','tea ↗ / coffee ↘','tea ↘ / coffee ↗','両方 ↗','両方 →','典型的な選択疑問文では最初の選択肢が上昇、最後は下降。'],
['普通の情報を求める When did you arrive? の語尾は？','下降 ↘','上昇 ↗','すべて同じ高さ','語尾を発音しない','Wh疑問文の基本は下降。'],
['選択を求める Did you walk or drive? は？','walk ↗ / drive ↘','walk ↘ / drive ↗','両方 ↗','両方 →','二択の前半を上げ、最後を下げる。'],
['普通の情報を求める How long did it take? は？','take の語尾で下降 ↘','take の語尾で必ず上昇 ↗','すべて平ら →','最初の一語だけ発音','Wh疑問文の基本は下降。'],
['選択を求める Is the meeting on Monday or Tuesday? は？','Monday ↗ / Tuesday ↘','Monday ↘ / Tuesday ↗','両方 ↗','両方 →','選択肢を提示し最後を下降させる基本パターン。']
]);
D.notes.R3=[['頻度と所要時間','How often＝頻度、How long＝期間。現在の習慣と過去の出来事を区別。','How often do you travel? How long did the trip take?'],['人生の時期','When did + 原形、at/in/on/ago、before/after。','When did you move? I moved in 2020.'],['質問のイントネーション','情報を求めるWh疑問文は一般に語尾が下降。選択を求める or 疑問文は前の選択肢が上昇し、最後が下降するのが典型的。実際は意図により変わります。','Where did you go? Did you take a bus or a train?']];
D.scenarios.push({unit:'R3',title:'友人と旅行について話す',situation:'架空の旅行を振り返ります。',turns:[{line:'How often do you visit your family?',choices:['Twice a year.','For two hours.','At ten.'],correct:0,explain:'How often には頻度。'},{line:'When did you visit them last?',choices:['Last October.','Once a year.','Two hours.'],correct:0,explain:'When は時期の質問。'},{line:'Did you go by bus or by train?',choices:['By train.','For three days.','At nine o’clock.'],correct:0,explain:'or で選択を尋ねています。'}]});
D.speaking.push({unit:'R3',title:'疑問文の語尾を練習',model:'Where did you go? Did you go by bus or by train?',ja:'Where ... go ↘。bus ↗ / train ↘。問いかける意図によって変わります。'});
D.freewrite.push({unit:'R3',title:'旅行と人生の出来事',prompt:'最近の旅行（架空で可）と人生の出来事について、時期・頻度・所要時間を含む4文を書きましょう。',model:'I travel once a year. Last May, I went to a museum by train. It took two hours. I started English classes in 2022.',checks:['頻度・所要時間の区別','過去形','in/on/ago などの時間表現']});
})();
