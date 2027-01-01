/* Original Unit 10: offers, celebrations, gifts, and invitations. */
(()=>{const {unit,D}=CONTENT;const U=unit('10');
U.vocab('A/D/F 語彙',[
['celebration','お祝い・祝典','appointment','interview','repair','We planned a celebration.'],
['graduation party','卒業祝いの会','baby shower','housewarming','wedding','They invited us to a graduation party.'],
['guest','招待客','host','salesperson','tenant','Each guest brought a card.'],
['host','主催者・もてなす人','guest','customer','passenger','The host welcomed everyone.'],
['present','贈り物','receipt','invoice','report','I wrapped the present.'],
['perfume','香水','balloons','flowers','cookies','She received some perfume.'],
['balloons','風船','napkins','flowers','plates','We put balloons by the door.'],
['bouquet','花束','a bottle of water','a box of cookies','a piece of cake','He bought a bouquet of flowers.'],
['gift card','ギフトカード','birthday card','receipt','time sheet','I gave her a gift card.'],
['a piece of cake','ケーキ一切れ','a cup of tea','a bottle of water','a bowl of soup','Would you like a piece of cake?'],
['a bottle of water','水のボトル1本','a cup of coffee','a piece of pie','a bowl of rice','I’d like a bottle of water.'],
['dessert','デザート','appetizer','breakfast','beverage','We had fruit for dessert.'],
['invitation','招待状','recommendation','receipt','complaint','I received an invitation.'],
['RSVP','出欠の返事をすること','receipt','subtotal','address only','Please RSVP by Friday.'],
['thank-you note','お礼の手紙・メモ','invitation','invoice','application','I wrote a thank-you note.'],
['housewarming','新居祝い','graduation party','baby shower','retirement party','We went to a housewarming.'],
['baby shower','赤ちゃんの誕生を前にしたお祝いの会','wedding','housewarming','birthday party','They held a baby shower.'],
['wedding','結婚式','graduation','job interview','appointment','We attended a wedding.'],
['Thanksgiving','感謝祭','Halloween','Independence Day','Valentine’s Day','Our friends invited us to Thanksgiving dinner.'],
['Independence Day','独立記念日','Thanksgiving','Mother’s Day','New Year’s Eve','People may watch fireworks on Independence Day.'],
['Halloween','ハロウィーン','Thanksgiving','Mother’s Day','New Year’s Eve','Children may wear costumes on Halloween.'],
['New Year’s Eve','大晦日','New Year’s Day','Mother’s Day','Valentine’s Day','We have dinner together on New Year’s Eve.'],
['Mother’s Day','母の日','Father’s Day','Thanksgiving','Independence Day','She sent a card on Mother’s Day.'],
['Valentine’s Day','バレンタインデー','Thanksgiving','Halloween','Mother’s Day','He gave his friend chocolates on Valentine’s Day.'],
['relative','親族','co-worker','cashier','landlord','Several relatives came to the party.']
]);
U.gram('B/C/F 文法',[
['___ you like some tea?','Would','Did yesterday','Does','Are','Would you like + 名詞で申し出。'],
['Would she ___ some coffee?','like','likes','liked','liking','would の後は原形 like。'],
['Would you like a sandwich? — Yes, ___.','please','I did yesterday','I am','I like to','Yes, please. は丁寧な承諾。'],
['Would you like some more juice?（いらない）','No, thank you.','Yes, please.','I didn’t yesterday.','No, I don’t to.','No, thank you. で丁寧に辞退。'],
['What ___ you like to drink?','would','does','are','did yesterday','What would you like ...?＝何がよいですか。'],
['What would he like? — ___ like some water.','He’d','He’s','His','He does to','He’d＝He would。'],
['What would they like? — ___ like some fruit.','They’d','They’re','Their','They does','They’d＝They would。'],
['What would you like? — ___ like a piece of pie.','I’d','I’m','My','Me would','I’d＝I would。'],
['I gave a book ___ my sister.','to','for a','at','on','give + 物 + to + 人。'],
['She bought flowers ___ her mother.','for','to','at','on','buy + 物 + for + 人。'],
['They sent an invitation ___ us.','to','for a','in','on','send + 物 + to + 人。'],
['He wrote a note ___ his friend.（相手に宛てて）','to','at','on','in','write + 物 + to + 人。'],
['Choose the sentence with two objects.','I gave her a card.','I gave she a card.','I gave to her a card.','I gave a her card.','give + 人 + 物。目的格 her。'],
['I bought a scarf for my dad. = I bought ___ a scarf.','him','he','his','they','人を目的格 him で表す。'],
['She sent a message to Leo and Hana. = She sent ___ a message.','them','they','their','him','複数人の目的格 them。'],
['Last week, I ___ my neighbor a plant.（give）','gave','give','gived','given','give → gave。'],
['She ___ a thank-you note yesterday.（write）','wrote','writed','writes','written','write → wrote。'],
['He ___ me a card last Monday.（send）','sent','sended','sends','sending','send → sent。'],
['They ___ a gift yesterday.（buy）','bought','buyed','buy','buys','buy → bought。'],
['There ___ one plate on the table now.','is','are','were','be','現在、単数は there is。'],
['There ___ six chairs in the room now.','are','is','was','be','現在、複数は there are。'],
['There ___ a large cake at the party yesterday.','was','is','were','are','過去、単数は there was。'],
['There ___ many guests at the party last night.','were','was','are','is','過去、複数は there were。'],
['There ___ any cookies on the table now.（ない）','aren’t','isn’t','wasn’t','weren’t','現在・複数の否定。'],
['There ___ any juice at yesterday’s party.（なかった）','wasn’t','weren’t','isn’t','aren’t','過去・不可算名詞 juice の否定は wasn’t。']
]);
U.read('D/E/F 架空投稿・お礼・招待状',[
['架空投稿：Last Saturday, we celebrated my sister’s graduation. Friends brought flowers and books. What is the main topic?','a graduation celebration','a job interview','a repair bill','a shopping trip','最初の文が主題。'],
['架空投稿：My uncle brought a cake. My friend gave me a photo frame. My neighbor brought flowers. Who brought flowers?','the neighbor','the uncle','the friend','the teacher','My neighbor brought flowers。'],
['架空投稿：After the party, I wrote cards to thank my guests. What did the writer do after the party?','wrote thank-you cards','bought a cake','sent invitations before the party','opened a store','After the party の行動。'],
['架空お礼メモ：Dear Ken, Thank you for the blue scarf. I love it because it keeps me warm. What was the gift?','a blue scarf','a cookbook','a bouquet','a cake','Thank you for の後。'],
['架空お礼メモ：Thank you for the recipe book. I like it because I can cook new meals. Why does the writer like the gift?','It helps the writer cook new meals.','It was the most expensive gift.','It is a ticket.','It arrived late.','because の後に理由。'],
['架空招待状：Saturday, May 6, 3–5 p.m. What time does the party start?','3 p.m.','5 p.m.','6 p.m.','3 a.m.','時間範囲の最初は3 p.m.。'],
['架空招待状：Location: Green Hall, 8 Lake Street. What is the party location?','Green Hall','Lake Park','the library','a restaurant','Location 欄。'],
['架空招待状：Please RSVP by May 1. When should guests reply?','by May 1','on May 6','after May 6','on May 10','RSVP by＝その日までに出欠返事。'],
['架空招待状：Bring a dessert to share. What should guests bring?','a dessert','a gift card','a chair','a photo album','Bring a dessert。'],
['架空招待状：Family picnic. Children are welcome. Can guests bring their children?','Yes, they can.','No, they cannot.','Only adults are invited.','The invitation has no information.','Children are welcome＝子どもも歓迎。'],
['架空比較：Last year: 20 guests, 2 cakes. This year: 12 guests, 1 cake. Which statement is true?','There were more guests last year.','There are more guests this year.','There were no cakes last year.','There are two cakes this year.','20人は12人より多い。過去形 were。'],
['架空招待状：Dinner at 6 p.m. Please tell the host if you cannot attend. What should a guest do if unavailable?','tell the host','bring extra food','arrive at noon','ignore the invitation','cannot attend なら主催者に伝える。']
]);
U.listen('A 聴解',[
['What would the guest like to drink?','I’d like a cup of tea, please.','a cup of tea','a cup of coffee','a glass of juice','a bottle of milk','I’d like a cup of tea。'],
['Does the guest want more food?','No, thank you. I’m full.','No','Yes','Only a sandwich','Only cake','I’m full＝お腹いっぱい。'],
['What event are the people celebrating?','Congratulations on your new apartment! Thanks for inviting me to your housewarming.','a housewarming','a wedding','a graduation','a birthday','housewarming＝新居祝い。'],
['Who gave the speaker a present?','My cousin gave me this beautiful picture frame.','the cousin','the manager','the cashier','the teacher','My cousin。'],
['What did the speaker send?','I sent an invitation to my neighbors last Tuesday.','an invitation','an invoice','a gift card','a receipt','sent an invitation。'],
['When does the party begin?','The birthday party starts at six thirty on Friday evening.','Friday at 6:30 p.m.','Friday at 6:30 a.m.','Saturday at 6:30 p.m.','Thursday at 6:00 p.m.','six thirty on Friday evening。'],
['What should guests bring?','Please bring something to drink. We have enough food.','something to drink','a main dish','a gift for every guest','a cake','Bring something to drink。'],
['How many guests were there last night?','There were twelve guests at dinner last night.','twelve','twenty','two','thirty','twelve＝12。'],
['What is on the table now?','There are three cups and a plate of cookies on the table.','three cups and cookies','three plates of cake','two cups and fruit','four glasses of juice','three cups and a plate of cookies。'],
['Why did the speaker write a note?','I wrote a thank-you note because my friends gave me a lovely gift.','to thank friends for a gift','to complain about a repair','to apply for a job','to invite friends to class','to thank friends＝お礼を言う。']
]);
U.write('B/C/E 制御英作文',[
['「お茶はいかがですか？」Would you like / some tea。',['Would you like some tea?'],'Would you like ...?'],
['「水を1本いただきたいです。」I’d like / a bottle of water / please。',['I’d like a bottle of water, please.'],'I’d＝I would。'],
['「私は彼女にカードをあげました。」give / her / a card（人→物の順）。',['I gave her a card.'],'gave + 人 + 物。'],
['「彼は母親のために花を買いました。」buy / flowers / for his mother。',['He bought flowers for his mother.'],'bought + 物 + for + 人。'],
['「彼女は私たちに招待状を送りました。」send / an invitation / to us。',['She sent an invitation to us.'],'sent + 物 + to + 人。'],
['「今テーブルの上に小さなケーキがあります。」There is / a small cake / on the table / now。',['There is a small cake on the table now.','Now there is a small cake on the table.'],'現在・単数 there is。'],
['「昨夜パーティーに多くの招待客がいました。」There were / many guests / at the party / last night。',['There were many guests at the party last night.','Last night, there were many guests at the party.'],'過去・複数 there were。'],
['「素敵な本をありがとう。」Thank you for / the lovely book。',['Thank you for the lovely book.'],'Thank you for + 贈り物。']
]);
D.notes['10']=[
['Would you like ...? / What would you like?','丁寧な申し出と希望。Yes, please. / No, thank you. で答える。I’d / He’d / She’d / They’d は would の短縮形。','Would you like some tea? I’d like some tea, please.'],
['直接目的語・間接目的語','give/send/write + 物 + to + 人、buy + 物 + for + 人。人→物の順も使える。目的格 me/him/her/us/them。','I gave a card to her. I gave her a card. I bought a gift for him.'],
['贈答の過去形','give → gave、buy → bought、send → sent、write → wrote。','She sent me a card. I wrote her a note.'],
['there is/are/was/were','現在単数 is、複数 are。過去単数 was、複数 were。不可算名詞は単数扱い。','There is a cake now. There were many guests last night.'],
['招待状とお礼の手紙','日時・場所・持ち物・RSVP期限・参加条件を確認。お礼は相手の名前、具体的な贈り物、理由、結びを含める。','Thank you for the lovely book. I like it because I can learn new things. Best wishes,']
];
D.scenarios.push({unit:'10',title:'友人の家で飲食物を勧められる',situation:'架空のパーティーで丁寧に希望を伝えます。',turns:[
{line:'Would you like something to drink?',choices:['Yes, please.','Yes, I did.','Yes, I like yesterday.'],correct:0,explain:'丁寧な承諾。'},
{line:'What would you like?',choices:['I’d like some water, please.','I’d likes water.','I am drink yesterday.'],correct:0,explain:'I’d like ... で希望。'},
{line:'Would you like more cake?',choices:['No, thank you. I’m full.','No, I don’t to.','No, I am cake.'],correct:0,explain:'丁寧な辞退。'}
]},{unit:'10',title:'パーティーの招待に返事をする',situation:'架空の招待を受け取った友人との会話です。',turns:[
{line:'Can you come to our party on Saturday?',choices:['Yes, I’d love to!','Yes, I did Saturday.','I’d loves to.'],correct:0,explain:'I’d love to!＝ぜひ参加したいです。'},
{line:'It starts at five. Can you bring a dessert?',choices:['Of course. I can bring some cookies.','Of course. I can brought.','I bringed yesterday.'],correct:0,explain:'can + 原形。'},
{line:'Thanks for coming!',choices:['Thank you for inviting me.','Thank you for invite me.','Thank you for invites yesterday.'],correct:0,explain:'Thank you for + -ing で感謝。'}
]});
D.speaking.push({unit:'10',title:'丁寧な申し出をする',model:'Would you like some tea or coffee? I’d like a cup of tea, please. No more cake, thank you.',ja:'紅茶かコーヒーはいかがですか。紅茶をお願いします。ケーキのおかわりは結構です。'},{unit:'10',title:'贈り物とパーティーを語る',model:'My friend gave me a book. There were ten guests at the party. After the party, I wrote a thank-you note.',ja:'友人が本をくれました。パーティーには10人の招待客がいました。パーティーの後、お礼の手紙を書きました。'});
D.freewrite.push({unit:'10',title:'友人へのお礼のメモ',prompt:'架空の贈り物をもらった場面を思い浮かべ、日付、Dear、贈り物、気に入った理由、感謝、結びを含む短いお礼のメモを書きましょう。',model:'May 12\nDear Alex,\nThank you for the lovely plant. I like it because it makes my room cheerful. Thank you for celebrating with me. I hope to see you soon.\nBest wishes,\nYour friend',checks:['日付・呼びかけ','具体的な贈り物','because で理由','感謝と結び','個人情報は不要']});
})();
