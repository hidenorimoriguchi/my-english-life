/* Original cumulative review after Units 9–10. */
(()=>{const {unit,D}=CONTENT;const U=unit('R5');
D.units.splice(D.units.findIndex(x=>x[0]==='10')+1,0,['R5','Review 9–10','Unit 9・10 総復習','pp. 134–135','依頼・申し出・贈答・三単現 -s の発音']);
U.gram('Units 9–10 文法',[
['Could you ___ the dryer, please?','check','checks','checked','checking','Could you + 原形。'],
['Which service ___ your neighbor recommend?','does','do','is','are','your neighbor は単数、does。'],
['Let’s not ___ a new refrigerator today.','buy','buys','bought','buying','Let’s not + 原形。'],
['Would you ___ some fruit?','like','likes','liked','liking','would + 原形。'],
['I bought a gift ___ my aunt.','for','to','at','on','buy + 物 + for + 人。'],
['He gave a card ___ me.','to','for a','at','on','give + 物 + to + 人。'],
['Yesterday there ___ twenty people at dinner.','were','was','is','are','過去・複数 were。'],
['Service A costs $60, service B costs $85. A is ___.','cheaper','more expensive','the most expensive of three','as expensive','60ドルは85ドルより安い。']
]);
U.read('Units 9–10 生活',[
['架空請求書：Window $90, Lock $60, Subtotal $150, Tax $10.50, Total $160.50. How much is the total?','$160.50','$150','$10.50','$90','Total 欄。'],
['架空招待状：Party June 10 at 4 p.m. RSVP by June 5. What is the reply deadline?','June 5','June 10','June 4','July 5','RSVP by の日付。'],
['架空お礼メモ：Thank you for the picture frame. It is perfect for my favorite photo. What did the writer receive?','a picture frame','a camera','a cookbook','a lamp','Thank you for の後。']
]);
U.listen('Units 9–10 聴解',[
['What does the tenant ask for?','Could you please send someone to repair the kitchen sink?','a sink repair','a new oven','a rent payment','a new carpet','repair the kitchen sink。'],
['What would the guest like?','I’d like some fruit and a glass of water, please.','fruit and water','cake and coffee','rice and tea','cheese and soda','some fruit and a glass of water。'],
['What did the speaker buy for her friend?','I bought my friend a gift card for her birthday.','a gift card','a bottle of perfume','a flower vase','a necklace','bought my friend a gift card。']
]);
U.pron('三単現 -s の発音',[
['helps の最後の -s の発音は？','/s/','/z/','/ɪz/','/t/','help の末尾 /p/ は無声音。-s は /s/。'],
['reads の最後の -s の発音は？','/z/','/s/','/ɪz/','/d/','read の末尾 /d/ は有声音。-s は /z/。'],
['washes の最後の -es の発音は？','/ɪz/','/z/','/s/','/ɪd/','wash の末尾 /ʃ/ の後は /ɪz/。'],
['walks の最後の -s の発音は？','/s/','/z/','/ɪz/','/d/','walk の末尾 /k/ は無声音。-s は /s/。'],
['plays の最後の -s の発音は？','/z/','/s/','/ɪz/','/t/','play の末尾は母音。-s は /z/。'],
['fixes の最後の -es の発音は？','/ɪz/','/z/','/s/','/ɪd/','fix の末尾 /s/ の後は /ɪz/。']
]);
D.notes.R5=[['依頼と申し出','Could you + 原形で依頼、Would you like で申し出。Which do/does ...? で選択・推薦。','Could you call the manager? Would you like some water?'],['贈り物・存在','give/send/write + to、buy + for。There is/are は現在、was/were は過去。','She bought a book for me. There were eight people.'],['三単現 -s の発音','/s, z, ʃ, ʒ, tʃ, dʒ/ の後は /ɪz/。それ以外の無声音の後は /s/、有声音・母音の後は /z/。最後の音に注目。','helps /s/, reads /z/, washes /ɪz/']];
D.scenarios.push({unit:'R5',title:'友人と集まりを準備する',situation:'架空の集まりについて友人と相談します。',turns:[{line:'Could you bring some fruit on Friday?',choices:['Yes, of course.','Yes, I did bring tomorrow.','Yes, I can brought.'],correct:0,explain:'丁寧に承諾。'},{line:'Which store do you recommend?',choices:['I recommend the cheaper one.','I recommends the cheaper than.','I recommend most cheap from two.'],correct:0,explain:'2店の比較は cheaper。'},{line:'Would you like to arrive early?',choices:['Yes, I’d love to.','Yes, I would likes.','No, I don’t arrived.'],correct:0,explain:'丁寧な申し出・承諾。'}]});
D.speaking.push({unit:'R5',title:'3種類の -s 語尾を練習する',model:'She helps her neighbors. He reads every day. She washes the dishes.',ja:'helps は /s/、reads は /z/、washes は /ɪz/。'});
D.freewrite.push({unit:'R5',title:'集まりへの招待とお礼',prompt:'架空の友人に集まりの日時を伝える2文と、贈り物を受け取った後のお礼を2文で書きましょう。',model:'Please come to my party on Saturday at four. Would you like to bring a snack? Thank you for the cookies you gave me. They were delicious.',checks:['日時','丁寧な申し出または依頼','具体的な贈り物','感謝']});
})();
