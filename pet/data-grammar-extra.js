// Extra questions for every grammar topic: at least 12 per quiz and 8 per applied set.
(function () {
const EXTRA = {
 g1: {
  quiz: [
   {"t":"mc","q":"She usually ___ coffee, but today she's having tea.","o":["drinks","is drinking","drink"],"a":0,"e":"usually → thói quen → simple."},
   {"t":"mc","q":"Why ___ at me like that? Is something wrong?","o":["are you looking","do you look","you look"],"a":0,"e":"Đang xảy ra lúc nói → continuous."},
   {"t":"fill","q":"The train to Hue ___ (leave) at 6.15 every day.","a":["leaves"],"e":"Lịch trình → present simple, thêm -s."},
   {"t":"fill","q":"My parents ___ (not eat) meat. They're vegetarians.","a":["don't eat","do not eat"],"e":"Sự thật lâu dài → don't + V."}
  ],
  adv: [
   {"t":"fill","q":"Find the mistake: \"This bag is belonging to my cousin.\" → correct verb:","a":["belongs"],"e":"belong là state verb, không chia tiếp diễn."},
   {"t":"mc","q":"Message: \"I ___ with my aunt this week because my flat is being painted.\"","o":["stay","stays","have stay","am staying"],"a":3,"e":"Tạm thời trong tuần này → continuous."}
  ]
 },
 g2: {
  quiz: [
   {"t":"mc","q":"While my dad ___, I was doing my homework.","o":["cooked","cooks","was cooking"],"a":2,"e":"Hai việc cùng diễn ra song song → past continuous."},
   {"t":"mc","q":"I ___ my ankle when I was playing football.","o":["was hurting","hurt","hurted"],"a":1,"e":"Hành động ngắn; hurt giữ nguyên ở quá khứ."},
   {"t":"fill","q":"She ___ (find) a wallet in the street yesterday.","a":["found"],"e":"find → found."},
   {"t":"fill","q":"They ___ (not come) to school last Friday.","a":["didn't come","did not come"],"e":"didn't + V nguyên mẫu."}
  ],
  adv: [
   {"t":"fill","q":"Rewrite: \"During our walk, it started to snow.\" → While we ___ walking, it started to snow.","a":["were"],"e":"While + past continuous: we were walking."},
   {"t":"mc","q":"Story: \"I opened the door, ___ on the light and saw the cat.\"","o":["was turning","turn","turned","had turning"],"a":2,"e":"Các hành động nối tiếp nhau → past simple."}
  ]
 },
 g3: {
  quiz: [
   {"t":"mc","q":"We ___ in this flat since I was five.","o":["have lived","lived","live"],"a":0,"e":"since + mốc, còn tiếp diễn → present perfect."},
   {"t":"mc","q":"When ___ your phone?","o":["did you lose","have you lost","you lost"],"a":0,"e":"When hỏi thời điểm → past simple."},
   {"t":"fill","q":"I haven't finished my project ___.","a":["yet"],"e":"yet đứng cuối câu phủ định."},
   {"t":"fill","q":"She has never ___ (eat) Korean food.","a":["eaten"],"e":"eat, ate, eaten."}
  ],
  adv: [
   {"t":"fill","q":"Find the mistake: \"I know Lan since 2020.\" → correct verb phrase:","a":["have known","'ve known","I have known","I've known"],"e":"Kéo dài từ quá khứ đến nay → have known."},
   {"t":"mc","q":"\"Is Nam here?\" \"No, he ___ to the shop. He'll be back soon.\"","o":["has been","went been","is go","has gone"],"a":3,"e":"has gone = đã đi và chưa về; has been = đã đi và về rồi."}
  ]
 },
 g4: {
  quiz: [
   {"t":"mc","q":"I didn't watch the film because I ___ it before.","o":["had seen","have seen","see"],"a":0,"e":"Xảy ra trước một việc trong quá khứ → past perfect."},
   {"t":"mc","q":"He realised he ___ his keys at home.","o":["has left","had left","leaves"],"a":1,"e":"Bỏ quên trước, nhận ra sau → past perfect."},
   {"t":"fill","q":"My sister didn't ___ to like vegetables, but she does now.","a":["use"],"e":"didn't use to (bỏ d)."},
   {"t":"fill","q":"When I got home, my family had already ___ (eat) dinner.","a":["eaten"],"e":"had + V3: eaten."}
  ],
  adv: [
   {"t":"fill","q":"Rewrite: \"The shop closed at six. We got there at half past six.\" → When we got there, the shop had ___.","a":["closed","shut"],"e":"Đóng cửa trước → had closed."},
   {"t":"mc","q":"Which sentence means it happened in the past but not now?","o":["We're used to camping every summer.","We usually go camping every summer.","We've got used to camping.","We used to go camping every summer."],"a":3,"e":"used to + V = thói quen ngày xưa."}
  ]
 },
 g5: {
  quiz: [
   {"t":"mc","q":"What time ___ your flight leave tomorrow?","o":["does","is","will be"],"a":0,"e":"Lịch bay → present simple."},
   {"t":"mc","q":"I can't come tonight. I ___ dinner with my grandparents.","o":["have had","'ll have had","'m having"],"a":2,"e":"Kế hoạch đã sắp xếp → present continuous."},
   {"t":"mc","q":"Those bags look heavy. I ___ you with them.","o":["'m helping","'ll help","help"],"a":1,"e":"Quyết định, đề nghị ngay lúc nói → will."},
   {"t":"fill","q":"Look at those black clouds! It's ___ to rain.","a":["going"],"e":"Có dấu hiệu trước mắt → be going to."}
  ],
  adv: [
   {"t":"fill","q":"Find the mistake: \"When you will get to the station, call me.\" → word to remove:","a":["will"],"e":"Sau when chỉ tương lai dùng hiện tại đơn: When you get..."},
   {"t":"mc","q":"\"Why are you turning on the computer?\" \"I ___ my photos to Mai.\"","o":["'ll send","send","'m send","'m going to send"],"a":3,"e":"Ý định đã có từ trước → be going to."}
  ]
 },
 g6: {
  quiz: [
   {"t":"mc","q":"My new school is ___ from home than my old one.","o":["farer","more far","farther"],"a":2,"e":"far → farther/further."},
   {"t":"mc","q":"This is the ___ film I've ever seen!","o":["worse","most bad","worst"],"a":2,"e":"bad → worse → the worst."},
   {"t":"fill","q":"Ha is ___ (young) than her brother.","a":["younger"],"e":"Tính từ ngắn + -er."},
   {"t":"fill","q":"It's ___ cold to swim today. Let's stay inside.","a":["too"],"e":"too + tính từ + to V = quá... không thể."}
  ],
  adv: [
   {"t":"fill","q":"Rewrite: \"The blue bag is cheaper than the red one.\" → The red bag is more ___ than the blue one.","a":["expensive"],"e":"Trái nghĩa của cheaper: more expensive."},
   {"t":"mc","q":"Which sentence is correct?","o":["Today is more hotter than yesterday.","Today is hotter than yesterday.","Today is hoter as yesterday.","Today is the hotter than yesterday."],"a":1,"e":"hotter, không thêm more."}
  ]
 },
 g7: {
  quiz: [
   {"t":"mc","q":"You ___ bring your own towel. The hotel gives you one.","o":["mustn't","don't have to","can't"],"a":1,"e":"Không cần thiết → don't have to."},
   {"t":"mc","q":"___ you swim when you were five?","o":["Can","Could","Should"],"a":1,"e":"Khả năng trong quá khứ → could."},
   {"t":"fill","q":"You ___ not feed the animals. It's dangerous! (cấm)","a":["must"],"e":"mustn't = cấm."},
   {"t":"mc","q":"I ___ to finish this essay by tomorrow.","o":["have","must","should"],"a":0,"e":"have to + V; must và should không có to."}
  ],
  adv: [
   {"t":"fill","q":"Rewrite: \"It's a good idea to book early.\" → You ___ book early.","a":["should","ought to"],"e":"Lời khuyên → should."},
   {"t":"mc","q":"Sign: \"Helmets ___ be worn on this path.\"","o":["have","ought","need","must"],"a":3,"e":"Bắt buộc → must be worn. have, ought và need ở đây cần to."}
  ]
 },
 g8: {
  quiz: [
   {"t":"mc","q":"Whose phone is this? It ___ be Tam's. He was sitting here.","o":["might","can't","mustn't"],"a":0,"e":"Có khả năng → might."},
   {"t":"mc","q":"That ___ be the right answer. It's much too big!","o":["can't","must","may"],"a":0,"e":"Chắc chắn không → can't."},
   {"t":"mc","q":"She ___ know the way. She lives here!","o":["can't","might not","must"],"a":2,"e":"Suy luận chắc chắn → must."},
   {"t":"fill","q":"I ___ not come tomorrow. I'm not sure yet. (có lẽ)","a":["may","might"],"e":"may not / might not = có lẽ không."},
   {"t":"mc","q":"They might ___ at home. The lights are on.","o":["are","being","be"],"a":2,"e":"might + V nguyên mẫu."},
   {"t":"mc","q":"He's yawning. He ___ be tired.","o":["can't","must","needn't"],"a":1,"e":"Có dấu hiệu rõ → must."}
  ],
  adv: [
   {"t":"fill","q":"Rewrite: \"It's possible that Mai is at the gym.\" → Mai ___ be at the gym.","a":["may","might","could"],"e":"Có khả năng → may / might / could."},
   {"t":"fill","q":"Find the mistake: \"This mustn't be your coat. It's too small for you.\" → correct modal:","a":["can't","cannot"],"e":"Suy luận chắc chắn không → can't, không dùng mustn't."},
   {"t":"mc","q":"\"Is that Duy over there?\" \"No, it ___. He's in Hue this week.\"","o":["must be","can't be","might be","could be"],"a":1,"e":"Có bằng chứng ngược lại → can't be."}
  ]
 },
 g9: {
  quiz: [
   {"t":"mc","q":"If I see Linh, I ___ her your message.","o":["gave","would give","'ll give"],"a":2,"e":"Loại 1: If + hiện tại, will + V."},
   {"t":"mc","q":"Where would you live if you ___ choose any country?","o":["can","will","could"],"a":2,"e":"Loại 2: could."},
   {"t":"fill","q":"Plants die if they ___ (not get) water.","a":["don't get","do not get"],"e":"Loại 0: sự thật."},
   {"t":"fill","q":"I'd help you if I ___ (have) more time.","a":["had"],"e":"Loại 2: If + quá khứ đơn."}
  ],
  adv: [
   {"t":"fill","q":"Rewrite: \"I'm not tall, so I can't reach the shelf.\" → If I ___ taller, I could reach the shelf.","a":["were","was"],"e":"Loại 2: If I were/was."},
   {"t":"mc","q":"Which sentence talks about something unreal?","o":["If I had a dog, I'd walk it every day.","If I have time, I'll walk the dog.","If you don't walk a dog, it gets fat.","If it's sunny, we'll walk the dog."],"a":0,"e":"Loại 2 = không có thật ở hiện tại."}
  ]
 },
 g10: {
  quiz: [
   {"t":"mc","q":"Our school ___ painted at the moment.","o":["is been","is being","has being"],"a":1,"e":"Hiện tại tiếp diễn bị động: is being + V3."},
   {"t":"mc","q":"Lunch ___ from 12 to 2 pm every day.","o":["serves","is served","is serving"],"a":1,"e":"Bữa trưa được phục vụ → is served."},
   {"t":"fill","q":"The letters were ___ (write) by my grandfather.","a":["written"],"e":"were + V3: written."},
   {"t":"fill","q":"The match has ___ cancelled because of the storm.","a":["been"],"e":"has been + V3."},
   {"t":"mc","q":"Who ___ the telephone invented by?","o":["did","was","has"],"a":1,"e":"Câu hỏi bị động: was ... invented by?"}
  ],
  adv: [
   {"t":"fill","q":"Rewrite: \"They make these shoes in Italy.\" → These shoes ___ made in Italy.","a":["are"],"e":"Hiện tại đơn bị động, số nhiều → are."},
   {"t":"mc","q":"Sign: \"Dogs ___ on the beach.\"","o":["do not allow","are not allowing","not allow","are not allowed"],"a":3,"e":"Chó không được cho phép → bị động."}
  ]
 },
 g11: {
  quiz: [
   {"t":"mc","q":"The boy ___ bike was stolen called the police.","o":["who","which","whose"],"a":2,"e":"xe đạp của cậu bé → whose."},
   {"t":"mc","q":"Is that the café ___ you met Tom?","o":["which","where","who"],"a":1,"e":"Nơi chốn → where."},
   {"t":"fill","q":"My aunt, ___ lives in Paris, is visiting us next week.","a":["who"],"e":"Sau dấu phẩy, chỉ người → who."},
   {"t":"mc","q":"The book ___ on the table is mine.","o":["that is","who is","where is"],"a":0,"e":"Vật → that/which."},
   {"t":"mc","q":"Which sentence is correct?","o":["The cake you made was delicious.","The cake you made it was delicious.","The cake who you made was delicious."],"a":0,"e":"Bỏ được which/that khi là tân ngữ, và không lặp lại it."},
   {"t":"fill","q":"Sunday is the day ___ my family eats together. (chỉ thời gian)","a":["when","that"],"e":"Thời gian → when."}
  ],
  adv: [
   {"t":"fill","q":"Combine: \"I bought a jacket. It was too small.\" → The jacket ___ I bought was too small.","a":["that","which"],"e":"Vật → that/which."},
   {"t":"fill","q":"Find the mistake: \"This is the town where I was born in it.\" → words to remove (2 words):","a":["in it"],"e":"where đã thay cho nơi chốn, không lặp in it."},
   {"t":"mc","q":"Story: \"The old man, ___ name was Ba, smiled at me.\"","o":["who","whose","which","that"],"a":1,"e":"tên của ông → whose."}
  ]
 },
 g12: {
  quiz: [
   {"t":"mc","q":"I hope ___ you again soon.","o":["seeing","see","to see"],"a":2,"e":"hope + to V."},
   {"t":"mc","q":"He finished ___ the kitchen at noon.","o":["painting","to paint","paint"],"a":0,"e":"finish + V-ing."},
   {"t":"fill","q":"They agreed ___ (meet) at the station.","a":["to meet"],"e":"agree + to V."},
   {"t":"fill","q":"Thank you for ___ (help) me yesterday.","a":["helping"],"e":"Sau giới từ for → V-ing."}
  ],
  adv: [
   {"t":"fill","q":"Rewrite: \"I'm happy when I cook for my friends.\" → I enjoy ___ for my friends.","a":["cooking"],"e":"enjoy + V-ing."},
   {"t":"mc","q":"Which sentence is correct?","o":["I'm planning visit Hue.","I'm planning visiting to Hue.","I'm planning to visit Hue.","I'm planning for visit Hue."],"a":2,"e":"plan + to V."}
  ]
 },
 g13: {
  quiz: [
   {"t":"mc","q":"\"I can swim.\" → She said that she ___ swim.","o":["could","can","will"],"a":0,"e":"can → could."},
   {"t":"mc","q":"\"Close the window.\" → He asked me ___ the window.","o":["to close","close","closing"],"a":0,"e":"ask + người + to V."},
   {"t":"fill","q":"\"I have lost my key.\" → He said that he ___ lost his key.","a":["had"],"e":"present perfect → past perfect: had lost."},
   {"t":"mc","q":"\"Where is the bank?\" → She asked me where ___.","o":["the bank was","was the bank","is the bank"],"a":0,"e":"Trật tự câu thường, lùi thì."},
   {"t":"mc","q":"\"I saw Tom yesterday.\" → She said she had seen Tom ___.","o":["yesterday","tomorrow","the day before"],"a":2,"e":"yesterday → the day before."},
   {"t":"fill","q":"She ___ me a funny story. (tell)","a":["told"],"e":"tell + người."}
  ],
  adv: [
   {"t":"fill","q":"Report: \"I'll come to your party,\" said Nam. → Nam said he ___ come to my party.","a":["would"],"e":"will → would."},
   {"t":"fill","q":"Report: \"Have you seen my dog?\" she asked. → She asked ___ I had seen her dog.","a":["if","whether"],"e":"Câu hỏi Yes/No → if/whether."},
   {"t":"mc","q":"Which sentence is correct?","o":["He told us to wait outside.","He said us to wait outside.","He told to us wait outside.","He told us wait outside."],"a":0,"e":"tell + người + to V."}
  ]
 },
 g14: {
  quiz: [
   {"t":"mc","q":"There isn't ___ sugar left.","o":["many","a few","much"],"a":2,"e":"sugar không đếm được, phủ định → much."},
   {"t":"mc","q":"My brother is ___ engineer.","o":["an","a","the"],"a":0,"e":"Nghề nghiệp, bắt đầu bằng nguyên âm → an."},
   {"t":"mc","q":"___ sun is very strong today.","o":["A","The","-"],"a":1,"e":"Chỉ có một → the."},
   {"t":"fill","q":"I've got a ___ friends in Hanoi, so I won't be lonely. (một vài)","a":["few"],"e":"a few + danh từ đếm được số nhiều."}
  ],
  adv: [
   {"t":"fill","q":"Find the mistake: \"I go to the school by bus every day.\" → word to remove:","a":["the"],"e":"go to school = đi học, không có the."},
   {"t":"mc","q":"Email: \"There are ___ good restaurants near my house, so we can choose.\"","o":["much","a little","a lot of","any"],"a":2,"e":"Đếm được số nhiều, khẳng định → a lot of."},
   {"t":"fill","q":"Rewrite: \"There are only a small number of tickets left.\" → There are only a ___ tickets left.","a":["few"],"e":"tickets đếm được → a few."}
  ]
 },
 g15: {
  quiz: [
   {"t":"mc","q":"I was born ___ 2004.","o":["on","at","in"],"a":2,"e":"in + năm."},
   {"t":"mc","q":"We always go to the beach ___ summer.","o":["in","on","at"],"a":0,"e":"in + mùa."},
   {"t":"fill","q":"Please finish it ___ Friday at the latest.","a":["by","before","on"],"e":"by = trước hoặc đúng hạn."},
   {"t":"fill","q":"The café is ___ the bank and the post office. (ở giữa hai vật)","a":["between"],"e":"between A and B."}
  ],
  adv: [
   {"t":"fill","q":"Find the mistake: \"I'll see you in Monday.\" → correct preposition:","a":["on"],"e":"on + thứ trong tuần."},
   {"t":"mc","q":"Directions: \"Go ___ the bridge and turn left.\"","o":["across","between","at","among"],"a":0,"e":"go across the bridge = đi qua cầu."},
   {"t":"fill","q":"Find the mistake: \"I'm waiting the bus.\" → missing word:","a":["for"],"e":"wait for."}
  ]
 },
 g16: {
  quiz: [
   {"t":"mc","q":"Take a map ___ you don't get lost.","o":["because of","despite","so that"],"a":2,"e":"so that = để."},
   {"t":"mc","q":"I'll stay here ___ you come back.","o":["during","until","since"],"a":1,"e":"until = cho đến khi."},
   {"t":"fill","q":"He passed the exam ___ he studied hard.","a":["because","as","since"],"e":"because + mệnh đề."},
   {"t":"mc","q":"___ the film, we went for pizza.","o":["After","While","Although"],"a":0,"e":"After + danh từ."},
   {"t":"mc","q":"I like tea, ___ my sister prefers coffee.","o":["so","because","while"],"a":2,"e":"while = trong khi (đối lập)."}
  ],
  adv: [
   {"t":"fill","q":"Rewrite: \"It was noisy, but I slept well.\" → ___ it was noisy, I slept well.","a":["Although","Though","Even though"],"e":"Although + mệnh đề."},
   {"t":"fill","q":"Rewrite: \"I was ill, so I missed the trip.\" → I missed the trip ___ I was ill.","a":["because","as","since"],"e":"Đảo lại nguyên nhân → because."},
   {"t":"mc","q":"Article: \"First, choose a colour. ___, draw your picture on paper.\"","o":["But","Then","Because","Although"],"a":1,"e":"Trình tự các bước → Then."}
  ]
 },
 g17: {
  quiz: [
   {"t":"mc","q":"Can you turn ___ the music? I can't sleep.","o":["down","up","on"],"a":0,"e":"turn down = vặn nhỏ."},
   {"t":"mc","q":"Our plane ___ two hours late.","o":["took off","took up","got off"],"a":0,"e":"take off = cất cánh."},
   {"t":"fill","q":"I need to look ___ this word in the dictionary.","a":["up"],"e":"look up = tra từ."},
   {"t":"fill","q":"She takes ___ her mother. They have the same eyes. (giống)","a":["after"],"e":"take after = giống người thân."}
  ],
  adv: [
   {"t":"fill","q":"Rewrite: \"He stopped smoking last year.\" → He gave ___ smoking last year.","a":["up"],"e":"give up = từ bỏ."},
   {"t":"mc","q":"Email: \"Let's ___ on Saturday. I haven't seen you for ages!\"","o":["meet up","make up","grow up","give up"],"a":0,"e":"meet up = gặp nhau."},
   {"t":"fill","q":"Rewrite: \"I returned to Vietnam in May.\" → I came ___ to Vietnam in May.","a":["back"],"e":"come back = trở về."}
  ]
 },
 g18: {
  quiz: [
   {"t":"mc","q":"How long ___ English?","o":["are you learning","have you been learning","do you learn"],"a":1,"e":"How long + present perfect continuous."},
   {"t":"mc","q":"I'm tired because I ___ all morning.","o":["cleaned been","am clean","have been cleaning"],"a":2,"e":"Vừa làm xong, còn dấu hiệu."},
   {"t":"fill","q":"They've been playing chess ___ two hours.","a":["for"],"e":"for + khoảng thời gian."},
   {"t":"fill","q":"She has been working here ___ March.","a":["since"],"e":"since + mốc thời gian."},
   {"t":"mc","q":"I ___ my homework. Can I go out now?","o":["have finished","have been finishing","am finishing"],"a":0,"e":"Nhấn mạnh kết quả → simple."}
  ],
  adv: [
   {"t":"fill","q":"Find the mistake: \"He has been play football since he was six.\" → correct verb:","a":["playing"],"e":"has been + V-ing."},
   {"t":"mc","q":"Email: \"Sorry for the late reply. I ___ for my exams.\"","o":["study","was study","have study","have been studying"],"a":3,"e":"Việc kéo dài gần đây → have been studying."},
   {"t":"fill","q":"Rewrite: \"It started raining this morning and it hasn't stopped.\" → It has been ___ since this morning.","a":["raining"],"e":"has been + V-ing."},
   {"t":"mc","q":"\"You're all wet!\" \"Yes, I ___ in the rain.\"","o":["have been walking","walk","have walk","am walked"],"a":0,"e":"Dấu hiệu còn lại → present perfect continuous."},
   {"t":"fill","q":"Rewrite: \"I started living here five years ago.\" → I have been living here ___ five years.","a":["for"],"e":"for + khoảng thời gian."}
  ]
 },
 g19: {
  quiz: [
   {"t":"mc","q":"The instructions were very ___. I didn't understand them.","o":["confused","confuse","confusing"],"a":2,"e":"Tính chất của vật → -ing."},
   {"t":"mc","q":"My brother runs very ___.","o":["fastly","fast","quick"],"a":1,"e":"Trạng từ của fast vẫn là fast."},
   {"t":"fill","q":"I felt really ___ (relax) after the holiday.","a":["relaxed"],"e":"Cảm xúc của người → -ed."},
   {"t":"fill","q":"The children were playing ___ (happy) in the garden.","a":["happily"],"e":"Bổ nghĩa động từ → happily."}
  ],
  adv: [
   {"t":"fill","q":"Rewrite: \"The match excited us.\" → We were ___ by the match.","a":["excited"],"e":"Cảm xúc của người → excited."},
   {"t":"mc","q":"Review: \"The hotel looks ___, but the rooms are dirty.\"","o":["nicely","nicer than","beautifully","nice"],"a":3,"e":"look + tính từ."},
   {"t":"fill","q":"Rewrite: \"Mai is a good singer.\" → Mai sings ___.","a":["well"],"e":"good → well."},
   {"t":"mc","q":"Which sentence is correct?","o":["I was tiring because the walk was tired.","I was tired because the walk was tired.","I was tiring because the walk was tiring.","I was tired because the walk was tiring."],"a":3,"e":"Người: tired; vật: tiring."}
  ]
 },
 g20: {
  quiz: [
   {"t":"mc","q":"Why are you ___ sad?","o":["such","so","such a"],"a":1,"e":"so + tính từ."},
   {"t":"mc","q":"We had ___ good time in Hue.","o":["so","such a","such"],"a":1,"e":"such a + tính từ + danh từ đếm được số ít."},
   {"t":"mc","q":"It was ___ terrible weather that we went home.","o":["such","so","such a"],"a":0,"e":"weather không đếm được → such, không có a."},
   {"t":"fill","q":"He speaks so quickly ___ I can't understand him.","a":["that"],"e":"so ... that."},
   {"t":"fill","q":"There was so ___ noise that I couldn't sleep.","a":["much"],"e":"noise không đếm được → so much."},
   {"t":"mc","q":"They were ___ friendly people that we stayed longer.","o":["so","such","such a"],"a":1,"e":"people số nhiều → such."}
  ],
  adv: [
   {"t":"fill","q":"Rewrite: \"The bag was so heavy that I couldn't lift it.\" → It was ___ a heavy bag that I couldn't lift it.","a":["such"],"e":"such a + tính từ + danh từ."},
   {"t":"fill","q":"Rewrite: \"It was such an interesting book that I read it twice.\" → The book was ___ interesting that I read it twice.","a":["so"],"e":"so + tính từ + that."},
   {"t":"fill","q":"Find the mistake: \"It was so a boring lesson.\" → correct word for \"so\":","a":["such"],"e":"such a + tính từ + danh từ."},
   {"t":"mc","q":"Email: \"Thank you for ___ lovely present!\"","o":["such a","so","so a","such"],"a":0,"e":"such a + tính từ + danh từ số ít."},
   {"t":"mc","q":"Which sentence is correct?","o":["I was such tired that I fell asleep.","I was so tired what I fell asleep.","I was so tired that I fell asleep.","I was such a tired that I fell asleep."],"a":2,"e":"so + tính từ + that."}
  ]
 },
 g21: {
  quiz: [
   {"t":"mc","q":"She's from Hue, ___?","o":["doesn't she","is she","isn't she"],"a":2,"e":"is → isn't she?"},
   {"t":"mc","q":"You won't forget, ___?","o":["won't you","do you","will you"],"a":2,"e":"won't → will you?"},
   {"t":"fill","q":"Tom plays the guitar, ___ he?","a":["doesn't","does not"],"e":"Khẳng định, hiện tại đơn → doesn't he?"},
   {"t":"mc","q":"Let's go home, ___?","o":["will we","shall we","do we"],"a":1,"e":"Let's → shall we?"},
   {"t":"mc","q":"Can you tell me what time the film ___?","o":["starts","does start","start"],"a":0,"e":"Câu hỏi gián tiếp không có does."}
  ],
  adv: [
   {"t":"fill","q":"Make it polite: \"Where did you buy it?\" → Can you tell me where you ___ it?","a":["bought"],"e":"Không dùng did → bought."},
   {"t":"fill","q":"Find the mistake: \"Do you know where is the station?\" → correct order: Do you know where the station ___?","a":["is"],"e":"Trật tự câu thường: the station is."},
   {"t":"mc","q":"\"You've met my sister, ___?\"","o":["didn't you","haven't you","have you","don't you"],"a":1,"e":"You've met → haven't you?"},
   {"t":"fill","q":"Make it polite: \"Is the pool open?\" → Could you tell me ___ the pool is open?","a":["if","whether"],"e":"Câu hỏi Yes/No → if/whether."},
   {"t":"mc","q":"Which question is correct?","o":["Could you tell me how much does this cost?","Could you tell me how much this costs?","Could you tell me how much costs this?","Could you tell me how much this cost is?"],"a":1,"e":"Không dùng does trong câu hỏi gián tiếp."}
  ]
 },
 g22: {
  quiz: [
   {"t":"mc","q":"I wish I ___ to the party last night. It sounds great!","o":["went","go","had gone"],"a":2,"e":"Tiếc chuyện quá khứ → had + V3."},
   {"t":"mc","q":"I wish my room ___ bigger.","o":["is","has been","were"],"a":2,"e":"Ước ở hiện tại → were/was."},
   {"t":"fill","q":"I wish I ___ (know) her phone number.","a":["knew"],"e":"Ước ở hiện tại → quá khứ đơn."},
   {"t":"mc","q":"If only it ___ raining! I want to go out.","o":["stops","would stop","will stop"],"a":1,"e":"Muốn tình huống thay đổi → would + V."},
   {"t":"mc","q":"I wish I ___ have to get up so early.","o":["don't","wouldn't to","didn't"],"a":2,"e":"Hiện tại: don't → didn't."},
   {"t":"fill","q":"I wish we ___ (have) a garden. We live in a small flat.","a":["had"],"e":"Ước ở hiện tại → had."},
   {"t":"mc","q":"He wishes he ___ that old car. It breaks down every week.","o":["hadn't bought","didn't bought","doesn't buy"],"a":0,"e":"Tiếc việc đã làm → hadn't + V3."}
  ],
  adv: [
   {"t":"fill","q":"Rewrite: \"I don't have a bike and I'd like one.\" → I wish I ___ a bike.","a":["had"],"e":"Hiện tại → had."},
   {"t":"fill","q":"Rewrite: \"I forgot my camera. What a pity!\" → I wish I hadn't ___ my camera.","a":["forgotten","left"],"e":"Quá khứ → hadn't + V3."},
   {"t":"fill","q":"Find the mistake: \"I wish I can come with you.\" → correct word:","a":["could"],"e":"can → could."},
   {"t":"mc","q":"\"I wish I lived in Da Nang\" means:","o":["I don't live in Da Nang now.","I lived in Da Nang before.","I'm going to live in Da Nang.","I live in Da Nang now."],"a":0,"e":"wish + quá khứ đơn = trái với hiện tại."},
   {"t":"mc","q":"Email: \"The concert was amazing! I wish you ___ there.\"","o":["are","will be","have been","had been"],"a":3,"e":"Chuyện đã qua → had been."}
  ]
 },
 g23: {
  quiz: [
   {"t":"mc","q":"My sister had her nails ___.","o":["paint","painting","painted"],"a":2,"e":"have + vật + V3."},
   {"t":"mc","q":"We ___ our house painted every five years.","o":["make","do","have"],"a":2,"e":"have something done."},
   {"t":"fill","q":"I'm going to have my bike ___ (repair).","a":["repaired"],"e":"have + vật + V3."},
   {"t":"mc","q":"Did you ___ your photo taken at the party?","o":["had","having","have"],"a":2,"e":"Sau did dùng nguyên mẫu have."},
   {"t":"fill","q":"She had her bag ___ (steal) on the bus.","a":["stolen"],"e":"have + vật + V3 cũng dùng cho chuyện không may."},
   {"t":"mc","q":"You should ___ your eyes checked.","o":["get","got","getting"],"a":0,"e":"should + get something done."},
   {"t":"mc","q":"How often do you have your hair ___?","o":["cut","cutted","cutting"],"a":0,"e":"cut, cut, cut."}
  ],
  adv: [
   {"t":"fill","q":"Rewrite: \"Someone is going to clean our carpets.\" → We're going to have our carpets ___.","a":["cleaned"],"e":"have + vật + V3."},
   {"t":"fill","q":"Find the mistake: \"I had cut my hair at a salon.\" → I had my hair ___ at a salon.","a":["cut"],"e":"Thợ cắt cho mình → had my hair cut."},
   {"t":"mc","q":"Which sentence means Lan fixed it herself?","o":["Lan had her laptop fixed.","Lan got her laptop fixed.","Lan is having her laptop fixed.","Lan fixed her laptop."],"a":3,"e":"Tự làm → fixed her laptop."},
   {"t":"fill","q":"Rewrite: \"The dentist checked my teeth.\" → I ___ my teeth checked.","a":["had","got"],"e":"had/got something done."},
   {"t":"mc","q":"Email: \"I can't drive you tomorrow. I ___.\"","o":["'m having my car serviced","'m having serviced my car","have serviced my car been","'m servicing had my car"],"a":0,"e":"have + vật + V3, kế hoạch ngày mai → continuous."}
  ]
 },
 g24: {
  quiz: [
   {"t":"mc","q":"___ of my brothers can cook. They always order pizza! (hai người)","o":["Both","Every","Neither"],"a":2,"e":"Cả hai đều không → Neither."},
   {"t":"mc","q":"There are shops on ___ sides of the street.","o":["either","every","both"],"a":2,"e":"both + danh từ số nhiều."},
   {"t":"fill","q":"We can go on Saturday ___ on Sunday. I don't mind.","a":["or"],"e":"hoặc: (either) ... or ..."},
   {"t":"mc","q":"I go running ___ day.","o":["every","each of","both"],"a":0,"e":"every day."},
   {"t":"mc","q":"A: I haven't seen it. B: ___ have I.","o":["Neither","So","Either"],"a":0,"e":"Đồng ý với câu phủ định → Neither have I."},
   {"t":"fill","q":"Both Lan ___ Mai like dancing.","a":["and"],"e":"both ... and ..."}
  ],
  adv: [
   {"t":"fill","q":"Rewrite: \"Nam likes tennis. Hoa likes tennis too.\" → ___ Nam and Hoa like tennis.","a":["Both"],"e":"both A and B."},
   {"t":"fill","q":"Find the mistake: \"Neither my mum or my dad can drive.\" → correct word for \"or\":","a":["nor"],"e":"neither ... nor ..."},
   {"t":"mc","q":"\"I went to bed late.\" \"___.\"","o":["So I did go","Neither did I","So was I","So did I"],"a":3,"e":"Khẳng định, quá khứ đơn → So did I."},
   {"t":"mc","q":"\"Tea or coffee?\" \"___. I'm not thirsty, thanks.\"","o":["Neither","Both","Either","Each"],"a":0,"e":"Không cái nào trong hai → Neither."},
   {"t":"fill","q":"Rewrite: \"All the rooms have a balcony.\" → ___ room has a balcony.","a":["Every","Each"],"e":"every/each + danh từ số ít + động từ số ít."}
  ]
 },
 g25: {
  quiz: [
   {"t":"mc","q":"The cat is washing ___.","o":["it","itself","himself"],"a":1,"e":"Con vật → itself."},
   {"t":"mc","q":"We've known ___ for ten years.","o":["ourselves","each other","us"],"a":1,"e":"Quen nhau → each other."},
   {"t":"fill","q":"Did Tom make this table ___? (he, tự làm)","a":["himself"],"e":"Nhấn mạnh tự làm → himself."},
   {"t":"mc","q":"The children enjoyed ___ at the zoo.","o":["them","each others","themselves"],"a":2,"e":"enjoy oneself."},
   {"t":"mc","q":"I looked at ___ in the mirror.","o":["me","myself","mine"],"a":1,"e":"Chủ ngữ và tân ngữ là một → myself."},
   {"t":"fill","q":"They haven't spoken to ___ other since the argument.","a":["each"],"e":"each other = nhau."},
   {"t":"mc","q":"Lan taught ___ to play the piano.","o":["her","herself","hers"],"a":1,"e":"Tự học → herself."}
  ],
  adv: [
   {"t":"fill","q":"Rewrite: \"Nobody helped me with the cake.\" → I made the cake ___.","a":["myself","by myself"],"e":"Tự làm → (by) myself."},
   {"t":"fill","q":"Find the mistake: \"We send messages to us every day.\" → correct: We send messages to each ___ every day.","a":["other"],"e":"Gửi cho nhau → each other."},
   {"t":"mc","q":"\"Would you like some more?\" \"Yes, please.\" \"___!\"","o":["Help yourself","Help you","Help each other","Help by yourself"],"a":0,"e":"Mời tự lấy → Help yourself."},
   {"t":"mc","q":"Which sentence means Mai looked at Nam and Nam looked at Mai?","o":["They looked at each other.","They looked at themselves.","They looked at them.","They looked themselves."],"a":0,"e":"each other = nhau."},
   {"t":"fill","q":"Find the mistake: \"He hurt hisself at the gym.\" → correct word:","a":["himself"],"e":"himself, không có hisself."}
  ]
 },
 g26: {
  quiz: [
   {"t":"mc","q":"___ took us three hours to get there.","o":["It","There","We"],"a":0,"e":"It takes/took + người + thời gian."},
   {"t":"mc","q":"I love this park ___ it's quiet and green.","o":["because","also","besides"],"a":0,"e":"because nối nguyên nhân."},
   {"t":"fill","q":"There ___ a small lake behind my school.","a":["is","was"],"e":"There is + danh từ số ít."},
   {"t":"mc","q":"Which is a complete sentence?","o":["When I arrived at the station.","The man sleeping on the bus.","When I arrived, he was sleeping."],"a":2,"e":"Có mệnh đề chính: he was sleeping."}
  ],
  adv: [
   {"t":"fill","q":"Rewrite as one sentence: \"I was hungry. I made a sandwich.\" → I was hungry, ___ I made a sandwich.","a":["so"],"e":"Kết quả → so."},
   {"t":"mc","q":"Which sentence is correct?","o":["In my city have many museums.","In my city, there are many museums.","My city there are many museums.","In my city are having many museums."],"a":1,"e":"Có cái gì ở đâu → there are."}
  ]
 },
 g27: {
  quiz: [
   {"t":"mc","q":"In my ideal school, students ___ choose their own lessons.","o":["would","will to","are"],"a":0,"e":"Tưởng tượng → would."},
   {"t":"mc","q":"What would you ___ if you won a holiday?","o":["did","do","to do"],"a":1,"e":"would + V nguyên mẫu."},
   {"t":"fill","q":"I ___ like to say thank you for your help.","a":["would","'d"],"e":"would like to."},
   {"t":"mc","q":"I'd rather ___ go out tonight. I'm tired.","o":["not","don't","to not"],"a":0,"e":"would rather not + V."}
  ],
  adv: [
   {"t":"fill","q":"Rewrite: \"Can you turn down the TV, please?\" → Would you mind ___ down the TV?","a":["turning"],"e":"Would you mind + V-ing."},
   {"t":"mc","q":"Email: \"___ like to come to my house for dinner?\"","o":["Do you","Would you","Will you","Are you"],"a":1,"e":"Lời mời → Would you like to...?"}
  ]
 },
 g28: {
  quiz: [
   {"t":"mc","q":"She doesn't want us ___ late.","o":["to be","be","being"],"a":0,"e":"want + người + to V."},
   {"t":"mc","q":"Let me ___ you a story.","o":["to tell","tell","telling"],"a":1,"e":"let + người + V."},
   {"t":"fill","q":"He encouraged me ___ (apply) for the job.","a":["to apply"],"e":"encourage + người + to V."},
   {"t":"mc","q":"The doctor advised him ___ more exercise.","o":["do","doing","to do"],"a":2,"e":"advise + người + to V."}
  ],
  adv: [
   {"t":"fill","q":"Rewrite: \"'Don't touch it,' Dad said to me.\" → Dad told me ___ to touch it.","a":["not"],"e":"tell + người + not to V."},
   {"t":"mc","q":"Which sentence is correct?","o":["He made me to laugh.","He made me laughing.","He made me laugh.","He made to laugh me."],"a":2,"e":"make + người + V."}
  ]
 },
 g29: {
  quiz: [
   {"t":"mc","q":"My jeans ___ too long.","o":["are","is","was"],"a":0,"e":"jeans luôn số nhiều."},
   {"t":"mc","q":"There ___ some milk in the fridge.","o":["is","are","were"],"a":0,"e":"milk không đếm được → is."},
   {"t":"fill","q":"Nobody ___ (know) the answer.","a":["knows","knew"],"e":"nobody + động từ số ít."},
   {"t":"mc","q":"I have a lot of ___ to do tonight.","o":["homework","homeworks","a homework"],"a":0,"e":"homework không đếm được."}
  ],
  adv: [
   {"t":"fill","q":"Find the mistake: \"My hair are very long.\" → correct verb:","a":["is"],"e":"hair không đếm được → is."},
   {"t":"mc","q":"Review: \"The staff who work there ___ very kind, and each of them speaks English.\"","o":["are","is","was","be"],"a":0,"e":"The staff who work (nhiều người) → are."}
  ]
 },
 g30: {
  quiz: [
   {"t":"mc","q":"Choose the correct sentence.","o":["She has just left.","She just has left.","She has left just."],"a":0,"e":"just đứng giữa has và V3."},
   {"t":"mc","q":"It's a ___ table.","o":["wooden small round","small round wooden","round wooden small"],"a":1,"e":"Kích thước, hình dáng, chất liệu."},
   {"t":"mc","q":"Do you ___ eat out?","o":["usual","most time","often"],"a":2,"e":"often đứng trước động từ thường."},
   {"t":"mc","q":"Choose the correct sentence.","o":["He drives carefully his car.","He drives his car carefully.","He carefully his car drives."],"a":1,"e":"Động từ + tân ngữ đi liền nhau."}
  ],
  adv: [
   {"t":"mc","q":"Which sentence is correct?","o":["She now is being a famous singer.","She is now a famous singer.","She a famous singer is now.","Now is she a famous singer."],"a":1,"e":"now đứng sau be."},
   {"t":"mc","q":"Which sentence is correct?","o":["I met my friends at the park on Sunday.","I met on Sunday my friends at the park.","I met at the park my friends on Sunday.","I my friends met at the park on Sunday."],"a":0,"e":"Tân ngữ, nơi chốn, thời gian."}
  ]
 },
 g31: {
  quiz: [
   {"t":"mc","q":"How ___ does this jacket cost?","o":["many","much","long"],"a":1,"e":"Hỏi giá → How much."},
   {"t":"mc","q":"Who ___ the window? It was closed before.","o":["opened","did open","did opened"],"a":0,"e":"Who là chủ ngữ → không có did."},
   {"t":"fill","q":"What ___ you do last weekend?","a":["did"],"e":"Quá khứ đơn → did."},
   {"t":"mc","q":"How ___ have you been waiting?","o":["far","much","long"],"a":2,"e":"Hỏi khoảng thời gian → How long."}
  ],
  adv: [
   {"t":"fill","q":"Write the question word: \"___ bag is this?\" \"It's Mai's.\"","a":["Whose"],"e":"Hỏi của ai → Whose."},
   {"t":"fill","q":"Find the mistake: \"Where you are going?\" → Where ___ you going?","a":["are"],"e":"Đảo trợ động từ lên trước chủ ngữ."}
  ]
 },
 g32: {
  quiz: [
   {"t":"mc","q":"There ___ be a cinema here, but now it's a shop.","o":["is used to","used to","gets used to"],"a":1,"e":"Ngày xưa có, nay không."},
   {"t":"mc","q":"Are you used to ___ in a big city?","o":["living","live","lived"],"a":0,"e":"be used to + V-ing."},
   {"t":"fill","q":"I never ___ to drink coffee, but now I love it.","a":["used"],"e":"never used to + V."},
   {"t":"mc","q":"I can't get used ___ the noise.","o":["with","to","at"],"a":1,"e":"get used to + danh từ."}
  ],
  adv: [
   {"t":"fill","q":"Rewrite: \"Waking up early is normal for me.\" → I'm used to ___ up early.","a":["waking"],"e":"be used to + V-ing."},
   {"t":"mc","q":"Which sentence is about the past only?","o":["I'm used to wearing glasses.","I'm getting used to wearing glasses.","I used to wear glasses.","I'll get used to wearing glasses."],"a":2,"e":"used to + V = ngày xưa."}
  ]
 },
 g33: {
  quiz: [
   {"t":"mc","q":"He apologised ___ being late.","o":["about","for","of"],"a":1,"e":"apologise for + V-ing."},
   {"t":"mc","q":"This town is very different ___ my home town.","o":["with","from","of"],"a":1,"e":"different from."},
   {"t":"fill","q":"I don't agree ___ you.","a":["with"],"e":"agree with + người."},
   {"t":"mc","q":"She's allergic ___ seafood.","o":["with","to","of"],"a":1,"e":"allergic to."}
  ],
  adv: [
   {"t":"fill","q":"Rewrite: \"She sings really well.\" → She's really good ___ singing.","a":["at"],"e":"good at + V-ing."},
   {"t":"fill","q":"Find the mistake: \"He married with a doctor.\" → word to remove:","a":["with"],"e":"marry + người, không có with."}
  ]
 }
};
window.GRAMMAR.forEach((g) => {
 const x = EXTRA[g.id]; if (!x) return;
 g.quiz.push(...x.quiz);
 (window.GRAMMAR_ADV[g.id] = window.GRAMMAR_ADV[g.id] || []).push(...x.adv);
});
})();
