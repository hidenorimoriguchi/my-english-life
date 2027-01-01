/* Original Unit 7: shopping, comparisons, and gifts. */
(()=>{const {unit,D}=CONTENT;const U=unit('7');
U.vocab('A/D/F 語彙',[
['sofa','ソファ','desk','bookcase','stove','The sofa seats three people.'],
['armchair','肘掛け椅子','coffee table','mirror','dresser','I read in the armchair.'],
['recliner','背もたれを倒せる椅子','bench','dining table','aquarium','This recliner is comfortable.'],
['sofa bed','ソファベッド','floor lamp','bookcase','end table','We need a sofa bed for guests.'],
['coffee table','ローテーブル','dining table','computer desk','bookcase','Put your cup on the coffee table.'],
['end table','ソファなどの横に置く小型テーブル','dining table','refrigerator','dresser','The end table is next to the couch.'],
['computer desk','パソコン用の机','floor lamp','recliner','mirror','The computer desk has two drawers.'],
['entertainment center','テレビなどを置く収納家具','dining table','sofa bed','aquarium','The TV is in the entertainment center.'],
['bookcase','本棚','recliner','oven','floor lamp','The bookcase is full of books.'],
['mirror','鏡','aquarium','rug','curtain','There is a mirror in the hallway.'],
['aquarium','水槽','mirror','bookcase','refrigerator','There are fish in the aquarium.'],
['floor lamp','床に置く照明','desk lamp','ceiling fan','light switch','The floor lamp is beside the chair.'],
['appliances','家電製品','clothing','groceries','jewelry','The store sells kitchen appliances.'],
['refrigerator','冷蔵庫','oven','washing machine','dishwasher','Keep the milk in the refrigerator.'],
['stove','コンロ・調理用レンジ','refrigerator','mirror','washer','She cooks on the stove.'],
['secondhand','中古の','brand-new','expensive','free','I bought a secondhand desk.'],
['price tag','値札','gift card','shopping bag','receipt','Check the price tag.'],
['salesperson','販売員','customer','plumber','driver','Ask the salesperson about the lamp.'],
['discount','割引','sales tax','subtotal','refund','There is a ten percent discount.'],
['receipt','レシート・領収書','invitation','price tag','application','Please keep your receipt.'],
['refund','返金','exchange','discount','subtotal','Can I get a refund?'],
['exchange','交換する','deliver','repair','borrow','Can I exchange this shirt?'],
['subtotal','税などを加える前の小計','total','refund','change','The subtotal is forty dollars.'],
['sales tax','売上税・小売売上税','discount','refund','price tag','Sales tax is listed separately.'],
['gift certificate','商品券','receipt','price tag','bill','I received a gift certificate.']
]);
U.gram('B/C/F 比較級・最上級・代名詞',[
['This stool is ___ than the chair.（small）','smaller','smallest','more small','small','短い形容詞は -er + than。'],
['The large sofa is ___ than the loveseat.（wide）','wider','widest','more wide','wide','e で終わる wide は -r。'],
['This suitcase is ___ than mine.（big）','bigger','biger','biggest','more big','big は g を重ねて -er。'],
['The wooden table is ___ than the plastic table.（heavy）','heavier','heavyer','heaviest','more heavy','子音＋y は y を i に変えて -er。'],
['This chair is ___ than that bench.（comfortable）','more comfortable','comfortabler','most comfortable','comfortable','長い形容詞は more + 形容詞。'],
['That rug is ___ than this one.（expensive）','more expensive','expensiver','most expensive','expensive','more expensive than。'],
['This coffee is ___ than the coffee I had yesterday.（good）','better','gooder','best','more good','good → better → best。'],
['The old oven works ___ than the new one.（badly）','worse','badder','worst','more bad','badly → worse。'],
['Of the three chairs, this one is ___.（cheap）','the cheapest','cheaper','the most cheap','cheap','3つ以上の最上級は the + -est。'],
['Of all the lamps, this one is ___.（tall）','the tallest','taller','most tall','the tall','tall → the tallest。'],
['This is ___ room in the house.（big）','the biggest','the bigger','the bigest','more big','big → biggest（gを重ねる）。'],
['Which of these four bags is ___?（heavy）','the heaviest','heavier','the heavyest','most heavy','heavy → heaviest。'],
['That is ___ seat in the room.（comfortable）','the most comfortable','the more comfortable','the comfortablest','the comfortable','the most + 長い形容詞。'],
['Of all the desks, this one is ___.（good）','the best','the better','the goodest','gooder','good の最上級は best。'],
['Which of the three TVs is ___?（bad）','the worst','the worse','the badest','more bad','bad の最上級は worst。'],
['Which is cheaper, this desk ___ that desk?','or','than','but','because','二択で which ... A or B?'],
['This chair costs $40. That chair costs $60. This chair is ___ than that chair.','cheaper','more expensive','the cheapest of three','as expensive','40ドルは60ドルより安い。'],
['A table costs $95, another costs $80, and a third costs $120. The $120 table is ___.','the most expensive','cheaper','the cheapest','less expensive than both','3つの中で最も高い。'],
['There are two lamps. One is white, and ___ is black.','the other','the others','some','another ones','2つの残り1つ＝the other。'],
['There are six mugs. Some are blue, and ___ are green.','the others','the other','one is','some is','残りすべての複数＝the others。'],
['There are two bookcases. ___ is small, and the other is large.','One','Some','The others','Both are','2つのうち1つは One。'],
['Four of the nine blankets are wool. ___ are cotton.（残り全部）','The others','The other','One','Other is','残り5枚すべて＝the others。'],
['I like the blue jacket. I want the blue ___.','one','ones is','other are','some is','one は単数名詞 jacket の代わり。'],
['I kept the gift ___ it reminded me of my friend.','because','but why','than','or','because + 理由の節。'],
['Why do you prefer this store? — ___ it has lower prices.','Because','Than','Or','When','Why? への理由は Because ...。']
]);
U.read('D/E/F 架空レシート・案内・読解',[
['架空レシート：Desk $120 / Lamp $35 / Chair $75. Which item is the cheapest?','the lamp','the desk','the chair','the three items','35ドルが最も安い。'],
['架空レシート：Chair $82 / Table $160 / Mirror $48. Which item is the most expensive?','the table','the chair','the mirror','the lamp','160ドルが最も高い。'],
['架空レシート：Subtotal $200 / Sales tax $14 / Total $214. What is the total?','$214','$200','$14','$186','Total は税込み合計。'],
['架空レシート：3 items / Subtotal $150 / Sales tax $9 / Total $159. How much is the sales tax?','$9','$150','$159','$141','Sales tax は9ドル。'],
['架空店内表示：All lamps 25% off. Regular price $80. What is the sale price?','$60','$20','$100','$80','80×0.75＝60ドル。'],
['架空店内表示：Exchange within 14 days with receipt. What do you need for an exchange?','a receipt','a membership card','a new address','a delivery truck','with receipt＝レシートを持参。架空の店の条件。'],
['架空レシート：Returns accepted within 10 days. A customer visits 12 days after purchase. Is it within the stated return period?','No, it is not.','Yes, it is.','The period is 12 days.','The policy gives no period.','12日後は10日以内ではない。架空条件。'],
['架空案内：Northside Home — sofas and tables. City Electric — refrigerators and dryers. Where can you find a dryer?','City Electric','Northside Home','both stores','neither store','dryer は City Electric の取扱商品。'],
['架空店舗一覧：Two shoe stores: one sells boots, the other sells running shoes. Which statement is correct?','One store sells boots.','Both stores sell boots.','Neither store sells boots.','There are three shoe stores.','one ... the other は2店舗を区別。'],
['短文：I bought a used bicycle last summer. It was inexpensive, and now I ride it to the library every week. What is one reason it was a good purchase?','The writer uses it often.','It was the most expensive bike.','The writer never rides it.','It is a new car.','every week から頻繁に使っていると分かる。'],
['短文：My sister gave me a cookbook when I moved. I love it because I can make meals from my hometown. Why does the writer love the gift?','It helps the writer make familiar meals.','It was a very expensive book.','It was a bicycle.','It was bought last week.','because の後が理由。'],
['架空レシート：Payment: credit card / Total $86.40 / Items 2. How did the customer pay?','by credit card','in cash','by check','with a gift certificate','Payment 欄を見る。']
]);
U.listen('A 聴解',[
['Which item does the customer prefer?','I prefer the smaller desk. It fits in my room.','the smaller desk','the larger desk','the red sofa','the floor lamp','smaller desk。'],
['How much is the coffee table?','The coffee table is ninety-five dollars.','ninety-five dollars','nineteen dollars','fifty-nine dollars','nine dollars','ninety-five＝95。'],
['Which lamp is cheaper?','The floor lamp is fifty dollars, and the desk lamp is thirty dollars.','the desk lamp','the floor lamp','both are the same price','neither lamp has a price','30ドルと50ドルを比較。'],
['Why does the customer like the chair?','I like this chair because it is more comfortable than the other one.','It is more comfortable.','It is wider than the table.','It is the most expensive.','It is green.','because の後に理由。'],
['What is on sale?','Today all dining tables are on sale, but the chairs are not.','dining tables','chairs','refrigerators','mirrors','but the chairs are not で対象を区別。'],
['How much is the discount?','We are offering fifteen percent off all used furniture today.','fifteen percent','fifty percent','five percent','twenty percent','fifteen と fifty を聞き分ける。'],
['What does the customer ask for?','This bookshelf is too tall for my room. Can I exchange it for a smaller one?','an exchange','a delivery','a refund','a new receipt','exchange it＝交換する。'],
['Which TV is the newest?','We have three TVs. The one on the left is the newest.','the one on the left','the one on the right','the one in the middle','all three','on the left＝左側。'],
['Who gave the speaker the gift?','My neighbor gave me this plant when I moved into my apartment.','the neighbor','the salesperson','the teacher','the sister','My neighbor gave me ...。'],
['What does the speaker need to bring?','Please bring your receipt if you want to return the lamp.','the receipt','a photo album','a gift card','a shopping list','bring your receipt。']
]);
U.write('B/C/E 制御英作文',[
['「この机はあの机より小さいです。」This desk / small / than that desk。',['This desk is smaller than that desk.'],'small → smaller。'],
['「この椅子はあの椅子より快適です。」This chair / comfortable / than that chair。',['This chair is more comfortable than that chair.'],'more comfortable than。'],
['「これは最も安いランプです。」This / cheap / lamp。',['This is the cheapest lamp.'],'the + cheapest。'],
['「これは最も良いテーブルです。」This / good / table。',['This is the best table.'],'good → best。'],
['「片方は赤で、もう片方は青です。」One / the other。',['One is red, and the other is blue.'],'2つのうち片方ともう片方。'],
['「いくつかは安く、残りは高価です。」Some / cheap / the others / expensive。',['Some are cheap, and the others are expensive.'],'複数 are、残りすべて the others。'],
['「私はその贈り物が便利なので好きです。」I like the gift / because / useful。',['I like the gift because it is useful.','I like the gift because it’s useful.'],'because の後に主語＋動詞。'],
['「このシャツを交換できますか？」Can I / exchange / this shirt。',['Can I exchange this shirt?'],'Can I + 動詞原形。']
]);
D.notes['7']=[
['比較級：2つを比べる','短い形容詞は -er、子音＋y は -ier、長い形容詞は more。比較対象は than。','small → smaller; heavy → heavier; more expensive than'],
['最上級：3つ以上から選ぶ','the + -est または the most + 形容詞。不規則形も覚える。','cheap → the cheapest; good → the best; bad → the worst'],
['one / the other / some / the others','2つなら one ... the other。複数の一部と残り全部なら some ... the others。one は直前の単数名詞の代わりにも使う。','One is black, and the other is white. Some are cheap, and the others are expensive.'],
['レシートと値段','subtotal（小計）、sales tax（税）、total（合計）、refund（返金）、exchange（交換）。返品条件は店ごとに異なる。','Could I get a receipt, please?'],
['because で理由を説明','Why? の答えに because + 主語 + 動詞を使って理由を加える。','I like this gift because it is useful.']
];
D.scenarios.push({unit:'7',title:'家具店で比較して選ぶ',situation:'架空の家具店。小さい机を探しています。',turns:[
{line:'How can I help you?',choices:['I’m looking for a small desk.','I am desk small.','I buy yesterday desk.'],correct:0,explain:'I’m looking for ...＝～を探しています。'},
{line:'This one is $90. That one is $140.',choices:['Is this one cheaper than that one?','Is this the more cheap?','This one is cheapest than that.'],correct:0,explain:'cheaper than で2つを比較。'},
{line:'Yes. Would you like to buy it?',choices:['Yes, please. Could I get a receipt?','Yes, I receipt yesterday.','No, I bought future.'],correct:0,explain:'Could I get a receipt?＝レシートをいただけますか。'}
]},{unit:'7',title:'購入した商品を交換する',situation:'架空の店で、サイズが合わなかった商品について尋ねます。',turns:[
{line:'What seems to be the problem?',choices:['This lamp is too tall for my desk.','This lamp is tall than.','I am the lamp.'],correct:0,explain:'too tall＝高すぎる。'},
{line:'Would you like a different lamp?',choices:['Yes. Do you have a smaller one?','Yes. Do you have a smallest than?','Yes. I am smaller.'],correct:0,explain:'a smaller one＝より小さい商品。'},
{line:'We can check your purchase. Do you have the receipt?',choices:['Yes, here it is.','Yes, here they is.','It is more receipt.'],correct:0,explain:'Here it is. と渡す。'}
]});
D.speaking.push({unit:'7',title:'商品の比較をする',model:'This table is smaller than that one, and it is cheaper, too. I think it is the best choice.',ja:'このテーブルはあちらより小さくて安いです。これが一番良い選択だと思います。'},{unit:'7',title:'好きな贈り物を説明する',model:'My favorite gift is a cookbook because I enjoy cooking with my family.',ja:'お気に入りの贈り物は料理本です。家族と料理することが好きだからです。'});
D.freewrite.push({unit:'7',title:'お気に入りの贈り物',prompt:'実際または架空の贈り物を選び、何を、誰から、いつ受け取り、なぜ好きかを4〜5文で書きましょう。because と過去形を使う。',model:'My favorite gift was a warm blanket. My friend gave it to me last winter. I use it every evening. I love it because it reminds me of my friend.',checks:['贈り物の名前','誰から・いつ','過去形','because で理由','読みやすい文']});
})();
