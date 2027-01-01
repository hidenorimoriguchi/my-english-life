/* Original Unit 6: life events, dates, timelines, and forms. */
(()=>{const {unit,D}=CONTENT;const U=unit('6');
U.vocab('A/D/F 語彙',[
['photo album','写真アルバム','address book','calendar','notebook','We looked at a photo album.'],
['family portrait','家族の集合写真','class schedule','birth certificate','job application','This is our family portrait.'],
['graduate','卒業する','register','retire','immigrate','She graduated in May.'],
['graduation','卒業・卒業式','retirement','wedding','birth','We celebrated his graduation.'],
['get engaged','婚約する','get married','get divorced','get promoted','They got engaged last spring.'],
['get married','結婚する','get engaged','get divorced','get a job','They got married in June.'],
['get divorced','離婚する','get married','get engaged','get promoted','They got divorced two years ago.'],
['fall in love','恋に落ちる','find a job','start school','move abroad','They fell in love in college.'],
['wedding ceremony','結婚式','job interview','graduation party','birth date','Their wedding ceremony was in July.'],
['have a baby','子どもが生まれる・出産する','start a business','get a degree','move to a city','They had a baby in April.'],
['be born','生まれる','be married','be retired','be promoted','I was born in a small town.'],
['birthplace','出生地','current address','workplace','birth date','What is your birthplace?'],
['date of birth','生年月日','place of birth','wedding date','appointment time','Write the date of birth on the form.'],
['immigrate','他国へ移住する','graduate','retire','travel','They immigrated to the United States.'],
['citizen','市民・国民','tourist','passenger','customer','She became a citizen.'],
['find a job','仕事を見つける','quit a job','take a class','get married','He found a job last year.'],
['get promoted','昇進する','get engaged','get hired','get divorced','She got promoted in March.'],
['retire','退職する・引退する','graduate','immigrate','enroll','My uncle retired last year.'],
['start a business','事業を始める','leave school','buy a gift','take a vacation','They started a small business.'],
['vocational school','職業訓練校','elementary school','city hall','library','He studied at a vocational school.'],
['timeline','年表・時系列表','timetable','receipt','invoice','Make a timeline of the events.'],
['marriage license','婚姻許可証','driver’s license','boarding pass','insurance card','They applied for a marriage license.'],
['previous','以前の・過去の','next','current','future','Write your previous address.'],
['middle name','ミドルネーム','last name','first name','nickname','Does the form require a middle name?'],
['spouse','配偶者','coworker','neighbor','classmate','Her spouse came with her.']
]);
U.gram('B/C/F 文法',[
['When ___ you move here?','did','do yesterday','were','are','過去の質問 When did + 主語 + 原形。'],
['When did she ___ college?','start','started','starts','starting','did の後は原形。'],
['I ___ my friend in 2019.（meet）','met','meet','meets','meeting','meet → met。'],
['He ___ his first job last summer.（find）','found','find','finded','finding','find → found。'],
['They ___ school in May.（finish）','finished','finish','finishes','finishing','finish の規則過去形。'],
['She ___ a baby in 2020.（have）','had','has','have','having','have → had。'],
['When did Luis ___ his hometown?','leave','left','leaves','leaving','did の後は原形 leave。'],
['I was born ___ 1987.','in','on','at','ago','年は in。'],
['We met ___ September.','in','on','at','ago','月は in。'],
['My class starts ___ 9:15 a.m.','at','in','on','ago','時刻は at。'],
['The interview was ___ Thursday.','on','in','at','ago','曜日は on。'],
['They moved here ___ March 10, 2022.','on','in','at','ago','具体的な日付は on。'],
['We arrived two weeks ___.','ago','on','in','at','期間 + ago＝～前。'],
['I graduated ___ year.（昨年）','last','in last','on last','at last','last year の前に前置詞不要。'],
['We met ___ week.（今週）','this','in this','on this','at this','this week の前に前置詞不要。'],
['She finished school in 2018 and started work in 2019. She finished school ___ she started work.','before','after','ago','on','2018が2019より前。before＝～より前に。'],
['He moved here in 2020 and started classes in 2021. He started classes ___ he moved here.','after','before','ago','at','2021は2020の後。after。'],
['In 2020 I moved to Albany. 文頭の時を表す句にコンマを置くなら、どの語の直後？','2020','In','I','moved','In 2020, I moved to Albany. 文頭の時を表す句の後にコンマ。'],
['___ is at the door.（誰か）','Someone','No one','Everyone','Any','someone＝誰か一人。'],
['Is ___ here from Canada?（誰か）','anyone','no one','everyone','some','不特定の人についての質問は anyone。'],
['There are three people. All three live here. ___ lives here.','Everyone','No one','Someone not','Some one not','everyone＝全員、単数扱い。'],
['Nobody has a ticket. ___ has a ticket.','No one','Everyone','Some','Anyone','no one＝誰も～ない、単数扱い。'],
['Two of the five students work. ___ work.','Some','Everyone','No one','Someone','some＝一部の人々、複数扱い。'],
['Everyone ___ a form.（everyone の動詞）','has','have','having','are having a','everyone は単数扱い。'],
['Someone ___ my name on the list.（現在形）','knows','know','knowing','are know','someone は単数扱い。']
]);
U.read('B/D/E/F 架空年表・書類',[
['架空年表：2011 started college / 2015 graduated / 2016 found a job. When did the person graduate?','in 2015','in 2011','in 2016','in 2020','graduated の年を見る。'],
['架空年表：2012 moved / 2014 started a business / 2022 retired. What happened first?','moved','started a business','retired','got married','最も早い年は2012。'],
['架空年表：2017 got engaged / 2018 got married / 2020 had a baby. How many years after the wedding did they have a baby?','two years','one year','three years','four years','2020−2018＝2年。'],
['架空インタビュー：Q: When did you come here? A: I moved here in 2016. What is the question about?','the time of the move','the reason for moving','the cost of travel','the person’s job','When は時期を質問。'],
['架空インタビュー：I studied at a college in my hometown. After I graduated, I worked at a bank. What did the speaker do after college?','worked at a bank','went to high school','opened a restaurant','retired','After I graduated の後を確認。'],
['架空インタビュー：Q: What did you do after you retired? A: I started painting. What did the speaker start?','painting','cooking','a business','a job','started painting＝絵を描き始めた。'],
['架空書類の練習：First name: Lina / Middle name: Rose / Last name: Park. What is the middle name?','Rose','Lina','Park','Lina Park','Middle name 欄。架空人物です。'],
['架空書類：Date of birth: 04/19/1992 (MM/DD/YYYY). Which year was the person born?','1992','2019','2004','1994','YYYY の4桁が年。'],
['架空書類：Place of birth: Toronto / Current city: Newark. Where was the person born?','Toronto','Newark','Boston','Seattle','出生地と現在の都市を区別。'],
['架空婚姻申請書（言語練習）：Previous marriages: 0 / Ceremony date: 09/14/2028 (MM/DD/YYYY). What date is the ceremony?','September 14, 2028','April 9, 2028','September 14, 2027','January 9, 2028','月・日・年の順に読む。実際の制度案内ではありません。'],
['架空人物紹介：First, I studied art. Then, I moved to a new city. Finally, I started a business. What did the writer do last?','started a business','studied art','moved to a new city','retired','Finally は最後。'],
['架空教室：Five students answered. Two have middle names. Which statement is true?','Some have middle names.','Everyone has a middle name.','No one has a middle name.','Only one has a middle name.','5人中2人は some（一部）。']
]);
U.listen('A 聴解',[
['When did the speaker move?','I moved to Albany in June of twenty nineteen.','June 2019','July 2019','June 2020','January 2019','June、twenty nineteen。'],
['Where did the speaker meet her spouse?','I met my spouse at a college in my hometown.','at a college','at a bank','at the airport','at a museum','at a college。'],
['When did they get married?','We got married on October fifth, twenty sixteen.','October 5, 2016','October 15, 2016','November 5, 2016','October 5, 2020','fifth は5日。'],
['What happened in 2021?','I found my first job in twenty twenty-one.','The speaker found a job.','The speaker retired.','The speaker got married.','The speaker moved abroad.','found my first job。'],
['How long ago did he retire?','My father retired four years ago.','four years ago','four weeks ago','last month','five years ago','four years ago＝4年前。'],
['What happened first?','I graduated before I moved to a new city.','graduated','moved to a new city','started a job','got married','graduated before moved。'],
['When is the ceremony?','The wedding ceremony is on Saturday at two in the afternoon.','Saturday at 2 p.m.','Sunday at 2 p.m.','Saturday at 2 a.m.','Friday at noon','Saturday、afternoon＝午後。'],
['How many people have children?','In our group of four, everyone has children.','four','one','two','none','everyone＝全員の4人。'],
['When did she begin classes?','I began English classes last September.','last September','last December','this week','next September','last September＝昨年9月（または直近の9月）。'],
['What did the speaker do after retirement?','After I retired, I started volunteering at the library.','started volunteering','got married','started college','moved overseas','After I retired の後の行動。']
]);
U.write('B/C/E 制御英作文',[
['「あなたはいつ大学を卒業しましたか？」When did / graduate from college。',['When did you graduate from college?'],'did + 原形。'],
['「私は2018年に初めての仕事を見つけました。」find my first job / in 2018。',['I found my first job in 2018.'],'find → found、年は in。'],
['「私たちは3年前にここに引っ越しました。」move here / three years ago。',['We moved here three years ago.','Three years ago, we moved here.'],'期間の後に ago。'],
['「彼女は6月12日に結婚しました。」get married / June 12。',['She got married on June 12.'],'日付は on。'],
['「彼は引っ越す前に学校を卒業しました。」finish school / before he moved。',['He finished school before he moved.'],'before で前後関係。'],
['「私は退職した後に英語のクラスを始めました。」After I retired から始める。started English classes。',['After I retired, I started English classes.'],'文頭の after 節の後にコンマ。'],
['「誰かがドアのところにいます。」Someone / at the door。',['Someone is at the door.'],'someone は単数扱い。'],
['「誰もここには住んでいません。」No one / live here。',['No one lives here.'],'no one 自体が否定の意味、動詞は lives。']
]);
D.notes['6']=[
['When did と過去形','When did + 主語 + 動詞原形で過去の時期を質問。答えは規則過去形または不規則過去形。','When did you start school? I started in September.'],
['at / in / on / ago','時刻 at、月・年 in、曜日・日付 on、期間 + ago。last year / this week は前置詞なし。','at 7:00, in July, in 2010, on Monday, two years ago'],
['before / after と年表','before は前、after は後。年表の順序を確認して話す。文頭の時を示す句・節の後にコンマを使う。','In 2018, I graduated. After I graduated, I found a job.'],
['someone / anyone / everyone / no one / some','someone は誰か、anyone は疑問などで誰か、everyone は全員、no one は誰も～ない。いずれも単数扱い。some は複数の人を指す場合は複数扱い。','Is anyone here from Canada? Yes, some are. No one is from Brazil.'],
['人生の出来事・申請欄','birth date、place of birth、previous marriages、ceremony date など、ラベルから必要情報を探す。米国の日付 MM/DD/YYYY は月・日・年。架空書類の言語練習であり、実際の手続き案内ではありません。','I was born in May. I graduated in 2016.']
];
D.scenarios.push({unit:'6',title:'写真を見ながら友人と話す',situation:'架空の写真アルバムを見て人生の出来事を話します。個人情報の入力は不要。',turns:[
{line:'When did you graduate?',choices:['I graduated in 2018.','I graduate in 2018.','I did graduated.'],correct:0,explain:'過去形 graduated、in + 年。'},
{line:'When did you start working?',choices:['I started work after I graduated.','I start after yesterday.','I did started tomorrow.'],correct:0,explain:'after で出来事の順序。'},
{line:'What happened next?',choices:['I moved to a new city.','I moving next yesterday.','I am move.'],correct:0,explain:'moved の過去形。'}
]},{unit:'6',title:'架空書類の欄について確認する',situation:'架空の窓口で書類の英語を確認します。実際の手続き要件の案内ではありません。',turns:[
{line:'Please enter your date of birth.',choices:['Does that mean the month, day, and year I was born?','Does that mean my job?','I write the city here.'],correct:0,explain:'date of birth＝生年月日。'},
{line:'Yes. This next field is place of birth.',choices:['Okay. That is the city or place where I was born.','That is my current job.','That is my wedding day.'],correct:0,explain:'place of birth＝出生地。'},
{line:'Do you have any questions?',choices:['No, thank you. I understand the fields now.','I have everyone is.','I did married now.'],correct:0,explain:'質問がない時は No, thank you. と答える。'}
]});
D.speaking.push({unit:'6',title:'人生の出来事を尋ねる',model:'When did you move here? I moved here in September, three years ago.',ja:'いつ引っ越しましたか。3年前の9月です。'}, {unit:'6',title:'出来事の順序を話す',model:'Before I started work, I finished college. After I moved, I started English classes.',ja:'働く前に大学を卒業しました。引っ越した後に英語のクラスを始めました。'});
D.freewrite.push({unit:'6',title:'自分または架空人物の年表',prompt:'人生の出来事を5つ架空の年月で年表にして、4〜6文で紹介しましょう。in / on / ago / before / after のうち3種類を使う。実際の個人情報を書く必要はありません。',model:'I was born in a small town in 1995. In 2013, I started college. I graduated in 2017. After I graduated, I found a job. Three years ago, I started English classes.',checks:['時系列が明確','過去形で書いた','時間表現3種類','文頭の時の句・節にコンマ','架空の年月でよい']});
})();
