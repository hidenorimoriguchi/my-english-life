/* Original cumulative review after Units 7–8. */
(()=>{const {unit,D}=CONTENT;const U=unit('R4');
D.units.splice(D.units.findIndex(x=>x[0]==='8')+1,0,['R4','Review 7–8','Unit 7・8 総復習','pp. 108–109','比較・仕事・過去形 -ed の発音']);
U.gram('Units 7–8 文法',[
['This refrigerator is ___ than that one.（large）','larger','largest','more large','large','large → larger。'],
['Of these three chairs, this one is ___.（good）','the best','better','the goodest','the better','good の最上級 best。'],
['There are two tables. One is square, and ___ is round.','the other','the others','some','ones','2つの残り1つは the other。'],
['What did she ___ at work yesterday?','do','did','does','doing','did + 原形。'],
['Last Tuesday, he ___ the bus to work.','took','take','takes','taked','take → took。'],
['I like my coworkers, ___ I don’t like the night shift.','but','or','and not','than','対照を表す but。'],
['I couldn’t understand simple directions last year, but now I ___.','can','couldn’t','can to','could to','現在の能力 can。'],
['She works on Mondays ___ Fridays. Both days.','and','or','but','than','両日は and。']
]);
U.read('Units 7–8 生活',[
['架空レシート：Desk $75, Lamp $25, Subtotal $100, tax $7, Total $107. How much is the tax?','$7','$100','$107','$25','tax 欄を見る。'],
['架空勤務表：8:30–12:30 and 1:30–5:30. What are the total work hours?','8 hours','9 hours','4 hours','7 hours','4＋4＝8時間。'],
['架空職歴：2020–2023 cashier; 2023–present receptionist. Which job does the person have now?','receptionist','cashier','cook','driver','present＝現在。']
]);
U.listen('Units 7–8 聴解',[
['Which sofa does the speaker choose?','I like the gray sofa more. It is smaller and less expensive.','the gray sofa','the yellow chair','the blue sofa','the black table','gray sofa。'],
['What did the worker do first?','First I opened the office. Then I checked the voicemail.','opened the office','checked voicemail','went home','ate lunch','First の後を確認。'],
['Why did the speaker leave the old job?','I left my old job because I needed to work fewer hours.','to work fewer hours','to buy a desk','to move to another country','to earn a certificate','because の後に理由。']
]);
U.pron('過去形 -ed の発音',[
['washed の最後の -ed の発音は？','/t/','/d/','/ɪd/','/s/','wash の末尾 /ʃ/ は無声音。-ed は /t/。'],
['called の最後の -ed の発音は？','/d/','/t/','/ɪd/','/z/','call の末尾 /l/ は有声音。-ed は /d/。'],
['waited の最後の -ed の発音は？','/ɪd/','/d/','/t/','/s/','wait の末尾 /t/ の後は /ɪd/。'],
['fixed の最後の -ed の発音は？','/t/','/d/','/ɪd/','/z/','fix の末尾 /s/ の後は /t/。'],
['moved の最後の -ed の発音は？','/d/','/t/','/ɪd/','/s/','move の末尾 /v/ は有声音。-ed は /d/。'],
['added の最後の -ed の発音は？','/ɪd/','/d/','/t/','/z/','add の末尾 /d/ の後は /ɪd/。']
]);
D.notes.R4=[['比較と最上級','2つは -er / more、3つ以上は the -est / the most。good → better → best。','This chair is cheaper. That chair is the most comfortable.'],['過去の仕事・能力','What/Where did + 原形、過去形で答える。can は今、could は過去の能力。','Where did you work? I worked at a bakery.'],['-ed の発音','語末の音が /t/ または /d/ なら /ɪd/（1音節増える）、他の無声音なら /t/、他の有声音・母音なら /d/。つづりではなく直前の音に注目。','washed /t/, called /d/, waited /ɪd/']];
D.scenarios.push({unit:'R4',title:'職場で必要な備品を相談する',situation:'架空の店で仕事用の机を選びます。',turns:[{line:'Which desk do you prefer?',choices:['The smaller one.','The smallest than one.','The more small desk.'],correct:0,explain:'2つの比較。'},{line:'Why do you prefer it?',choices:['Because it fits in my office.','Or because yesterday.','Because it fit always yesterday.'],correct:0,explain:'because + 理由。'},{line:'What did you buy last week?',choices:['I bought a desk lamp.','I buy last week.','I did bought.'],correct:0,explain:'buy の過去形 bought。'}]});
D.speaking.push({unit:'R4',title:'3種類の -ed 語尾を練習する',model:'I washed the dishes. I called my manager. I waited for the bus.',ja:'washed は /t/、called は /d/、waited は /ɪd/。'});
D.freewrite.push({unit:'R4',title:'買い物と昨日の仕事・学習',prompt:'最近買ったものを比較する2文と、昨日の仕事・学習を説明する2文を書きましょう。架空の話で構いません。',model:'I bought a desk that was smaller than my old desk. It was the cheapest one in the store. Yesterday I studied English and checked my email. I also called a friend.',checks:['比較級・最上級','過去形','and/or/but の自然な使用']});
})();
