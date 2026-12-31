/* Original educational content, independent of any textbook text, images and recordings. */
(()=>{const qs=[];const add=(u,lesson,skill,kind,prompt,answers,options,explain,extra={})=>qs.push({id:u+'-'+String(qs.filter(x=>x.unit===u).length+1).padStart(3,'0'),unit:u,lesson,skill,kind,prompt,answers:Array.isArray(answers)?answers:[answers],options:options||[],explain,...extra});
const vocab=(u,lesson,rows)=>{rows.forEach(([en,ja,a,b,c,example])=>add(u,lesson,'語彙','choice','「'+ja+'」に合う英語は？',en,[en,a,b,c],en+' は「'+ja+'」という意味です。'+(example?' 例：'+example:''),{speak:en}))};
const gram=(u,lesson,rows)=>rows.forEach(([p,a,b,c,d,e])=>add(u,lesson,'文法','choice',p,a,[a,b,c,d],e));
vocab('W','単語',[
['introduce','紹介する','invite','leave','arrive','Let me introduce myself.'],['spell','つづる','speak','read','hear','Could you spell that?'],['repeat','繰り返す','remember','return','reply','Please repeat the question.'],['answer','答える','listen','ask','open','I can answer.'],['practice','練習する','finish','borrow','close','I practice English.'],['understand','理解する','stand','sit','wait','I understand now.'],['speak','話す','write','cook','learn','I speak Japanese.'],['read','読む','ride','rest','run','I read the signs.'],['write','書く','walk','wear','watch','I write my name.'],['listen','聞く（注意して）','look','learn','live','Listen carefully.'],['cook','料理する','clean','carry','call','I can cook.'],['drive','車を運転する','draw','drink','dance','I drive to the market.'],['swim','泳ぐ','sing','sleep','sit','Can you swim?'],['learn','学ぶ','leave','lend','lose','I learn new words.'],['neighbor','近所の人','teacher','tourist','doctor','My neighbor is kind.'],['classmate','クラスメート','customer','driver','manager','I talk to my classmate.'],['address','住所','phone','birthday','weekend','Write your address.'],['first name','名（下の名前）','last name','full address','middle school','My first name is Maya.'],['last name','姓','first name','nickname','street name','What is your last name?'],['weekend','週末','weekday','morning','evening','I rest on the weekend.']]);
gram('W','基礎文法',[
['I ___ from Japan.','am','is','are','be','I には am を使います。'],
['My neighbors ___ friendly.','are','am','is','be','複数の主語には are。'],
['She ___ at home yesterday.','was','were','is','be','yesterday なので be 動詞の過去形 was。'],
['We ___ at the store last night.','were','was','is','am','We の過去形は were。'],
['___ you speak English?','Do','Does','Is','Are','一般動詞の現在の疑問文は Do you ...?'],
['___ your friend live nearby?','Does','Do','Is','Are','単数の三人称は Does + 主語 + 原形。'],
['He ___ coffee every morning.','drinks','drink','drinking','drank','習慣。he の現在形は drinks。'],
['They ___ home on Sundays.','stay','stays','staying','stayed','They の現在形は原形。'],
['I ___ have a car.','don’t','doesn’t','am not','isn’t','一般動詞の否定は do not / don’t。'],
['She ___ eat meat.','doesn’t','don’t','isn’t','aren’t','she の否定は doesn’t + 原形。'],
['Yesterday I ___ to the bank.','went','go','goes','going','go の不規則過去形は went。'],
['Last week we ___ a new desk.','bought','buy','buys','buying','buy → bought。'],
['Did you ___ the notice?','read','reads','reading','have read','did の後は動詞原形 read。'],
['I ___ my room last Saturday.','cleaned','clean','cleans','cleaning','過去の完了した行動：cleaned。'],
['She can ___ a bicycle.','ride','rides','rode','riding','can の後は動詞の原形。'],
['___ he cook? Yes, he can.','Can','Does','Is','Did','can の質問は Can + 主語 + 原形。'],
['I can’t ___ this word.','spell','spells','spelled','spelling','can’t の後も原形。'],
['Were you tired? — Yes, I ___.','was','were','am','did','I の be 動詞の過去は was。'],
['Did they call? — No, they ___.','didn’t','don’t','weren’t','aren’t','Did の否定の短い答えは didn’t。'],
['Does Lena work here? — Yes, she ___.','does','do','is','did','Does の肯定の短い答えは does。']
]);
vocab('1','A/D 語彙',[
['jacket','上着・ジャケット','scarf','skirt','belt','I need a warm jacket.'],['sweater','セーター','shirt','shorts','socks','This sweater is soft.'],['coat','コート','hat','tie','purse','She has a winter coat.'],['pants','ズボン','coat','dress','jacket','These pants are blue.'],['jeans','ジーンズ','gloves','boots','earrings','I wear jeans often.'],['skirt','スカート','shirt','scarf','suit','Her skirt is green.'],['dress','ワンピース・ドレス','sweater','tie','belt','I like this dress.'],['shirt','シャツ','shorts','shoes','suit','This shirt is cotton.'],['boots','ブーツ','socks','pants','gloves','I have rain boots.'],['socks','靴下','shoes','shorts','scarves','I bought two pairs of socks.'],['striped','しま模様の','plain','curly','short','The striped shirt is on sale.'],['plaid','格子柄の（タータンなど）','solid','straight','long','He likes plaid jackets.'],['checked','市松・チェック柄の','curly','tall','plain','I see a checked tablecloth.'],['straight','まっすぐな（髪など）','curly','short','striped','She has straight hair.'],['curly','巻き毛の','straight','checked','blue','He has curly hair.'],['scarf','スカーフ・マフラー','ring','belt','coat','My scarf is warm.'],['bracelet','ブレスレット','necklace','hat','watch','I like this bracelet.'],['necklace','ネックレス','ring','bracelet','belt','She wears a necklace.'],['earrings','イヤリング・ピアス','gloves','sunglasses','boots','Those earrings are silver.'],['ring','指輪','tie','watch','purse','He wears a ring.'],['belt','ベルト','hat','scarf','shirt','I need a black belt.'],['gloves','手袋','socks','boots','earrings','Wear gloves outside.'],['sunglasses','サングラス','earrings','bracelet','scarf','I need sunglasses today.'],['quantity','数量','subtotal','size','color','The quantity is two.'],['shipping','送料・配送','price','payment','total','Is shipping free?']
]);
gram('1','B/C/F 文法',[
['a ___ coat（長い赤いコート）','long red','red long','longly red','red and longly','大きさ・長さ → 色 → 名詞。'],
['a ___ scarf（短い青のしま模様のマフラー）','short blue striped','blue short striped','striped short blue','short striped blue','長さ → 色 → 柄。'],
['a ___ skirt（長い緑のチェック柄スカート）','long green checked','checked green long','green long checked','long checked green','長さ・大きさ、色、柄の順。'],
['a ___ bag（小さな黒いバッグ）','small black','black small','smaller blackly','blackly small','大きさ small が色 black より先。'],
['a ___ jacket（大きい茶色の格子柄の上着）','large brown plaid','plaid brown large','large plaid brown','brown large plaid','size → color → pattern。'],
['I need ___ jeans.','new','a new','an new','one new','jeans は複数扱い。a は不要。'],
['These ___ are comfortable.','shoes','shoe','a shoe','a shoes','these は複数名詞と使います。'],
['She ___ a purple scarf today.','is wearing','wearing','wear','are wearing','today の今の服装は is wearing。'],
['Look! They ___ in the park.','are walking','walks','is walking','walking','They are + -ing。今進行中。'],
['My sister ___ to work every day.','drives','is drive','drive','driving','every day は習慣、drives。'],
['I usually ___ tea after breakfast.','drink','drinks','am drink','drinking','usually は習慣、I の現在形は原形。'],
['What ___ you doing now?','are','do','does','is','進行形の疑問文：What are you doing?'],
['What ___ Ben usually wear?','does','do','is','are','習慣を尋ねる Does + 主語 + 原形。'],
['My parents ___ TV right now.','are watching','watches','is watching','are watch','複数主語の現在進行形。'],
['On Mondays, Nora ___ a uniform.','wears','wear','is wear','wearing','習慣の三単現 wears。'],
['The baby ___ now.','is sleeping','sleeps every day','are sleeping','sleep','今の動作は is + -ing。'],
['They ___ breakfast at 7 every morning.','eat','eats','are eat','eating','every morning は日課。'],
['I like coffee, and my friend does, ___.','too','either','but','not','肯定の共通点には too。'],
['I don’t wear hats, and Kim doesn’t ___.','either','too','but','also not','否定の共通点には either。'],
['I wear glasses, ___ my sister doesn’t.','but','too','either','because','相違点をつなぐ but。'],
['Ava likes tea, and I ___, too.','do','does','am','like does','I の短い応答は do。'],
['I don’t drive, and Dan ___ either.','doesn’t','don’t','isn’t','does','Dan は三人称単数。doesn’t either。'],
['He is wearing ___ today.','a blue striped shirt','a striped blue shirt','blue a striped shirt','a shirt blue striped','色→柄→名詞。'],
['My aunt ___ short hair.','has','have','is having','are','髪の特徴は has。'],
['___ Mia have brown eyes?','Does','Do','Is','Has do','一般動詞 have の現在疑問文は Does + 原形。']
]);
const practical=[
['注文票：Size M / Quantity 2 / Unit price $15 / Shipping $5。What is the subtotal?','$30','$35','$15','$5','小計 subtotal は商品代のみ。2 × $15 = $30。'],
['注文票：Subtotal $30 / Shipping $5 / Tax $2。What is the total?','$37','$30','$35','$32','合計 total には送料・税も加えます。'],
['注文確認：Item: Green jacket / Size L / Qty 1。What size is the jacket?','L','M','S','XL','Size はサイズ、Qty は数量。'],
['Order: 3 blue scarves and 2 white hats. How many scarves?','3','2','5','1','scarves の個数だけを読む。'],
['Customer note: “Please exchange the medium coat for a large one.” What does the customer want?','a large coat','a medium coat','a small hat','a new scarf','exchange A for B＝AをBに交換。'],
['メール：“Lena has long dark hair. She wears glasses.” What does Lena wear?','glasses','a necklace','boots','a hat','wears glasses が明記されています。'],
['メール：“After work, I meet friends at the café. On Sundays, I stay home.” Where does the writer go after work?','the café','home','the library','the gym','after work の後に続く情報を探す。'],
['メール：“My cousin is 19. She loves tennis and practices on Saturday.” How old is she?','19','90','9','20','年齢の表現 is 19。'],
['商品一覧：A. small black bag $18 / B. large black bag $29 / C. large white bag $25。 Which is large and white?','C','A','B','none','サイズと色の両条件に合う行を探す。'],
['Shipping: Orders are mailed on Friday. When are orders mailed?','on Friday','on Sunday','on Monday','on Tuesday','on + 曜日。'],
['返品案内：“Keep your receipt. Bring it when you return an item.” What should you keep?','the receipt','the box only','the jacket','the shipping fee','receipt はレシート。'],
['紹介メール：“I have a new classmate. She works at a café and studies English at night.” What is the email mainly about?','a new classmate','a café menu','a sale','a bus schedule','冒頭の主題に着目する。']
];practical.forEach(([p,a,b,c,d,e])=>add('1','D/F 読解','読解・生活','choice',p,a,[a,b,c,d],e));
const listening=[
['What color is the jacket?','My new jacket is gray.','gray','green','black','white','gray は灰色。'],
['What is the person wearing?','I am wearing a yellow sweater today.','a yellow sweater','a yellow dress','a blue coat','a green shirt','yellow sweater と聞こえます。'],
['What is the woman doing now?','She is looking for her keys.','looking for her keys','driving to work','cooking dinner','reading a book','looking for は探している。'],
['When does the man walk?','I walk after dinner every day.','after dinner','before breakfast','after lunch','at noon','after dinner＝夕食後。'],
['What does the second speaker say?','I like apples. So do I!','The second speaker likes apples.','The second speaker dislikes apples.','They like oranges.','They are eating apples now.','So do I は肯定の同意。'],
['How many shirts does the customer need?','I need two white shirts, please.','two','three','four','one','two が数量。'],
['What size does she want?','Do you have this in a small?','small','medium','large','extra large','in a small＝Sサイズで。'],
['What is the total?','Your total is twenty-six dollars.','twenty-six dollars','sixty-two dollars','sixteen dollars','twenty dollars','twenty-six は26。'],
['What does the speaker describe?','My brother has curly black hair.','curly black hair','straight black hair','curly brown hair','short blond hair','curly black hair。'],
['What time does the speaker usually study?','I usually study English at eight in the evening.','8 p.m.','8 a.m.','7 p.m.','9 a.m.','in the evening＝夜、p.m.。']
];listening.forEach(([p,audio,a,b,c,d,e])=>add('1','A リスニング','リスニング','listen',p,a,[a,b,c,d],e,{audio}));
const writings=[
['私は毎朝コーヒーを飲みます。',['I drink coffee every morning.','Every morning, I drink coffee.'],'習慣は現在形。時間表現は文頭・文末どちらも可。'],
['彼女は今、電話で話しています。',['She is talking on the phone now.','She’s talking on the phone now.','She is talking on the phone right now.','She’s talking on the phone right now.'],'be + talking を使います。'],
['彼は短い茶色の髪です。',['He has short brown hair.'],'has ＋ 長さ・色・髪。'],
['私は長い青いコートを着ています。',['I am wearing a long blue coat.','I’m wearing a long blue coat.'],'am wearing ＋ 長さ→色。'],
['あなたは普段何を着ますか？',['What do you usually wear?'],'What do you usually + 原形。'],
['彼女は今何をしていますか？',['What is she doing now?','What’s she doing now?','What is she doing right now?','What’s she doing right now?'],'What is she doing ...?'],
['私は帽子をかぶりません。彼もかぶりません。',['I don’t wear hats, and he doesn’t either.','I do not wear hats, and he does not either.','I don’t wear a hat, and he doesn’t either.'],'否定の一致には either。'],
['彼女は英語を勉強します。私もです。',['She studies English, and I do, too.','She studies English, and I do too.','She studies English, and I study English, too.','She studies English, and I study English too.'],'肯定の一致には too。']
];writings.forEach(([p,a,e],i)=>add('1','E 英作文','英作文',i%2===1?'order':'text',p,a,[],e));
const units=[
['W','Welcome','英語の基礎・自己紹介','pp. 2–5','be動詞、現在・過去、can、基本の疑問・否定'],
['1','Personal Information','人や服装を表す','pp. 6–17','形容詞の順序、現在進行形と日課、too/either/but'],
['2','At School','学びと目標','pp. 18–29','want/need to、未来の表現'],
['3','Friends and Family','家族・日常・過去の出来事','pp. 32–43','過去形、make/do/play/go'],
['4','Health','健康・病院・事故','pp. 44–55','should、have to、must'],
['5','Around Town','交通・旅行','pp. 58–69','How often / How long、頻度副詞'],
['6','Time','人生の出来事','pp. 70–81','When did、時の表現、代名詞'],
['7','Shopping','買い物と比較','pp. 84–95','比較級・最上級、one/other'],
['8','Work','仕事・業務・勤怠','pp. 96–107','What/Where did、接続詞、can/could'],
['9','Daily Living','住まいの困りごと','pp. 110–121','丁寧な依頼、Which、Let’s'],
['10','Free Time','お祝い・招待・お礼','pp. 122–133','Would like、間接目的語、there is/was']
];
const notes={W:[['be 動詞','I am / he is / they are。過去は was / were。','I was at the library yesterday.'],['一般動詞','現在の習慣は原形、三単現は -s。疑問・否定は do / does。過去の疑問は did + 原形。','Does your friend live here?'],['can','can / can’t の後は動詞原形。','I can cook, but I can’t swim.']],1:[['形容詞の語順','大きさ・長さ → 色 → 柄 → 名詞。','a small green plaid bag'],['今の行動と習慣','今は be + 動詞-ing、習慣は現在形。','I am walking now. I walk every morning.'],['too / either / but','肯定同士は too、否定同士は either、相違は but。','I like tea, and she does, too.'],['読む・書く','紹介文は人物、特徴、日課を順に。注文票は品名・サイズ・数量・送料・合計を確認。','My friend has short hair. She studies English after dinner.']]};
const scenarios=[
{unit:'W',title:'初めて会う人と自己紹介',situation:'英語教室の初日。隣の人に挨拶しましょう。',turns:[
{line:'Hi! Nice to meet you. What’s your name?',choices:['Nice to meet you, too. I’m Mina.','I am go home.','No, it is a jacket.'],correct:0,explain:'名前は I’m ...。Nice to meet you, too. で応答。'},
{line:'Where are you from?',choices:['I’m from Japan.','I am Japan from.','I went yesterday.'],correct:0,explain:'出身地は from + 場所。'},
{line:'Can you repeat your first name, please?',choices:['Sure. It’s Mina.','No, I like pizza.','It is green.'],correct:0,explain:'Sure. は承諾。ゆっくり名前を言い直します。'}]},
{unit:'1',title:'衣料品店でサイズを尋ねる',situation:'上着を見つけました。店員にサイズと価格を尋ねましょう。',turns:[
{line:'Hello! Can I help you?',choices:['Yes, do you have this jacket in medium?','I am medium jacket.','Where I have jacket?'],correct:0,explain:'Do you have this in ...? はサイズや色を尋ねる定番。'},
{line:'Yes. Here’s a medium one. Would you like to try it on?',choices:['Yes, please. Where is the fitting room?','I try it yesterday.','No, I am fitting room.'],correct:0,explain:'try it on＝試着する、fitting room＝試着室。'},
{line:'How does it fit?',choices:['It fits well. How much is it?','It is fit yesterday.','I wear every Tuesday.'],correct:0,explain:'It fits well. でサイズが合うことを表現。'}]},
{unit:'1',title:'近所の人と日課について話す',situation:'散歩中、近所の人に会いました。',turns:[
{line:'Good morning! Do you walk here every day?',choices:['Yes, I usually walk here in the morning.','Yes, I walking every day.','Yes, I am yesterday.'],correct:0,explain:'usually + 一般動詞で習慣を表します。'},
{line:'I like this park.',choices:['I do, too.','I don’t either.','I am too park.'],correct:0,explain:'肯定の一致には too。'},
{line:'What are you doing after this?',choices:['I’m going home.','I usually home.','I are go home.'],correct:0,explain:'I’m going home. は自然な帰宅予定の表現。'}]}
];
const speaking=[{unit:'W',title:'自己紹介',model:'Hi, I’m Mina. I’m from Japan. I can cook, and I’m learning English.',ja:'こんにちは。ミナです。日本出身です。料理ができて、英語を勉強しています。'},{unit:'1',title:'服装を説明',model:'Today I’m wearing a green sweater and black pants.',ja:'今日は緑のセーターと黒いズボンを着ています。'},{unit:'1',title:'日課を説明',model:'I usually go to the grocery store on Saturday.',ja:'普段は土曜日にスーパーへ行きます。'}];
const freewrite=[{unit:'W',title:'自分の紹介',prompt:'名前（架空でも可）、出身地、できることを3文で。',model:'I’m Alex. I’m from Canada. I can play tennis.',checks:['I am / I’m を使った','from + 場所を書いた','can の直後が動詞の原形']},{unit:'1',title:'友達の紹介メール',prompt:'架空の友達について外見・服装・日課を3〜5文で書きましょう。',model:'My friend Emma has curly hair. Today she is wearing a yellow jacket. She works at a bakery. On Sundays, she takes a walk.',checks:['has で特徴を説明した','be + wearing で今の服装を表した','習慣には現在形を使った','文頭の時間表現には必要に応じてコンマを入れた']}];
window.DATA={qs,units,notes,scenarios,speaking,freewrite};
})();
