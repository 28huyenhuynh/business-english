// More grammar topics (g26-g33), same format as data-grammar.js, plus their applied practice.
window.GRAMMAR.push(
{
 id: "g26", title: "Complete sentences & joining ideas", vi: "Viết câu hoàn chỉnh và nối câu",
 notes: [
  { h: "Câu nào cũng cần chủ ngữ + động từ chính", b: [
   "Mỗi câu phải có <b>chủ ngữ</b> và <b>động từ đã chia</b>: <i>The view is amazing.</i>",
   "Lỗi hay gặp: <s>The fact that you can't see the whole picture.</s> Câu này mới có chủ ngữ dài, chưa có động từ chính. Sửa: <i>The problem is that you can't see the whole picture.</i>",
   "Tiếng Anh không bỏ chủ ngữ: <s>Is very hot today.</s> → <i><b>It</b> is very hot today.</i>",
   "Nói có cái gì ở đâu dùng <b>there is / there are</b>: <i>There are many cafés in my city.</i> (không nói <s>In my city have many cafés</s>)"
  ]},
  { h: "Không nối hai câu chỉ bằng dấu phẩy", b: [
   "<s>The food is great, the price is low.</s> → <i>The food is great <b>and</b> the price is low.</i>",
   "<b>also, besides, however, therefore, then</b> không nối hai câu thay cho and/but/so. Dùng dấu chấm: <i>The food is great. <b>Also</b>, the price is low.</i>",
   "<b>and, but, so, or, because, although, when</b> nối được hai câu thành một."
  ]},
  { h: "Mỗi ý chỉ một từ nối", b: [
   "Đã có <b>although</b> thì không thêm <b>but</b>: <i>Although it was late, we stayed.</i>",
   "Đã có <b>because</b> thì không thêm <b>so</b>: <i>Because I was tired, I went to bed.</i>"
  ]}
 ],
 quiz: [
  {"t":"mc","q":"Which is a complete sentence?","o":["The film that we saw.","The film was too long.","Because the film was long."],"a":1,"e":"Chỉ câu này có đủ chủ ngữ và động từ chính, và không phụ thuộc câu khác."},
  {"t":"mc","q":"___ a big park near my house.","o":["There is","It has","Have"],"a":0,"e":"Nói có cái gì ở đâu → There is/are."},
  {"t":"mc","q":"Although it was raining, ___ football.","o":["but we played","so we played","we played"],"a":2,"e":"Đã có although thì không thêm but."},
  {"t":"mc","q":"The hotel was cheap ___ it was very clean.","o":["and","also","besides"],"a":0,"e":"and nối được hai câu; also và besides thì không."},
  {"t":"fill","q":"___ is very cold in Sa Pa in January.","a":["It"],"e":"Nói về thời tiết phải có chủ ngữ It."},
  {"t":"mc","q":"I missed the bus, ___ I was late for class.","o":["therefore","so","then"],"a":1,"e":"so nối hai câu sau dấu phẩy. therefore phải đứng đầu câu mới."},
  {"t":"fill","q":"There ___ many interesting places in my city.","a":["are"],"e":"many places = số nhiều → There are."},
  {"t":"mc","q":"Because the shop was closed, ___ home.","o":["so we went","and we went","we went"],"a":2,"e":"Đã có because thì không thêm so."}
 ]
},
{
 id: "g27", title: "would: imaginary situations & polite requests", vi: "would: tưởng tượng, mong muốn và lịch sự",
 notes: [
  { h: "would cho điều tưởng tượng", b: [
   "Kể điều không có thật ở hiện tại hoặc điều mình mơ ước: <i>My perfect weekend <b>would be</b> quiet. I <b>would go</b> to the beach with my friends.</i>",
   "Đề Writing hỏi <i>What would your perfect... be like?</i> thì <b>cả bài</b> dùng would, đừng quay về hiện tại đơn giữa chừng.",
   "Rút gọn: I'd, you'd, she'd, we'd. Phủ định: <b>wouldn't</b>. Sau would luôn là động từ nguyên mẫu."
  ]},
  { h: "would like / would rather / would prefer", b: [
   "<b>would like to</b> + V: <i>I'd like to join the club.</i> Khác với <i>I like joining clubs</i> (sở thích chung).",
   "<b>would rather</b> + V (không to): <i>I'd rather stay at home than go out.</i>",
   "<b>would prefer to</b> + V: <i>I'd prefer to meet on Sunday.</i>"
  ]},
  { h: "Lời mời và đề nghị lịch sự", b: [
   "<i><b>Would you like to</b> come with us?</i> (mời)",
   "<i><b>Would you mind</b> + V-ing: Would you mind opening the window?</i> (nhờ)",
   "<i>It <b>would be</b> great if you could come.</i>"
  ]}
 ],
 quiz: [
  {"t":"mc","q":"My perfect holiday ___ two weeks on a quiet island.","o":["is being","would be","was"],"a":1,"e":"Điều tưởng tượng → would be."},
  {"t":"mc","q":"Would you like ___ to the cinema tonight?","o":["to go","going","go"],"a":0,"e":"would like + to V."},
  {"t":"mc","q":"I'd rather ___ at home this evening.","o":["to stay","staying","stay"],"a":2,"e":"would rather + V nguyên mẫu, không to."},
  {"t":"mc","q":"Would you mind ___ the door, please?","o":["to close","closing","close"],"a":1,"e":"Would you mind + V-ing."},
  {"t":"fill","q":"In my dream job, I would ___ (travel) all over the world.","a":["travel"],"e":"Sau would dùng động từ nguyên mẫu."},
  {"t":"mc","q":"I ___ like to book a table for four, please.","o":["would","do","will"],"a":0,"e":"Yêu cầu lịch sự → I would like to."},
  {"t":"fill","q":"I'd prefer ___ meet on Sunday, if that's OK with you.","a":["to"],"e":"would prefer to + V."},
  {"t":"mc","q":"It ___ great if you could come to my party.","o":["will being","is being","would be"],"a":2,"e":"It would be great if you could..."}
 ]
},
{
 id: "g28", title: "make, let, allow, want someone to do", vi: "Động từ + người + động từ",
 notes: [
  { h: "Không có to: make, let, help", b: [
   "<b>let</b> + người + V (cho phép): <i>My parents let me stay out late.</i>",
   "<b>make</b> + người + V (bắt, khiến): <i>The film made me cry.</i>",
   "<b>help</b> + người + (to) V: <i>She helped me (to) find my keys.</i>"
  ]},
  { h: "Có to: allow, want, ask, tell, encourage...", b: [
   "<b>allow, want, would like, ask, tell, invite, teach, encourage, remind, advise</b> + người + <b>to</b> V.",
   "<i>I want you <b>to come</b>.</i> (không nói <s>I want that you come</s>)",
   "Phủ định: <b>not to</b> V. <i>She told us not to be late.</i>"
  ]},
  { h: "Coi chừng suggest và recommend", b: [
   "<b>suggest</b> không đi với người + to V: <s>He suggested me to go</s>.",
   "Dùng <i>He suggested <b>going</b> by train</i> hoặc <i>He suggested <b>that we go</b> by train.</i>",
   "<b>recommend</b>: <i>I recommend trying the soup. I'd recommend it to everyone.</i>"
  ]}
 ],
 quiz: [
  {"t":"mc","q":"My parents don't let me ___ my phone at dinner.","o":["to use","using","use"],"a":2,"e":"let + người + V."},
  {"t":"mc","q":"The teacher asked us ___ our books.","o":["to open","open","opening"],"a":0,"e":"ask + người + to V."},
  {"t":"mc","q":"That song always makes me ___ happy.","o":["to feel","feel","feeling"],"a":1,"e":"make + người + V."},
  {"t":"mc","q":"I want you ___ my best friend.","o":["meet","to meet","that you meet"],"a":1,"e":"want + người + to V."},
  {"t":"fill","q":"We aren't allowed ___ eat in the library.","a":["to"],"e":"be allowed to V."},
  {"t":"mc","q":"Minh suggested ___ a taxi.","o":["taking","to take","us to take"],"a":0,"e":"suggest + V-ing."},
  {"t":"fill","q":"My mum told me ___ to forget my keys. (phủ định)","a":["not"],"e":"tell + người + not to V."},
  {"t":"mc","q":"My brother taught me how ___.","o":["swim","swimming","to swim"],"a":2,"e":"how to + V."}
 ]
},
{
 id: "g29", title: "Countable, uncountable & agreement", vi: "Danh từ đếm được và hòa hợp chủ ngữ, động từ",
 notes: [
  { h: "Danh từ không đếm được hay sai", b: [
   "Không có số nhiều, đi với động từ số ít: <b>advice, information, news, homework, furniture, equipment, luggage, money, traffic, weather, progress, work</b>.",
   "<s>an advice, many informations</s> → <i><b>some</b> advice, <b>a lot of</b> information</i>.",
   "Muốn đếm: <i>a <b>piece</b> of advice, two pieces of luggage</i>."
  ]},
  { h: "Chủ ngữ và động từ phải khớp", b: [
   "Tìm danh từ chính: <i>The <b>students</b> in my class <b>are</b> friendly.</i>",
   "Mệnh đề which/who/that: nhìn danh từ đứng trước. <i>a restaurant which <b>has</b> good reviews</i>, <i>restaurants which <b>have</b> good reviews</i>.",
   "<b>everyone, someone, nobody, each, every</b> + động từ số ít: <i>Everyone <b>likes</b> her.</i>",
   "<b>people, children, the police</b> + động từ số nhiều: <i>People <b>are</b> kind here.</i>"
  ]},
  { h: "one of + danh từ số nhiều", b: [
   "<i>one of the best <b>cafés</b> in town</i>, động từ theo <b>one</b>: <i>One of my friends <b>lives</b> in Hue.</i>"
  ]}
 ],
 quiz: [
  {"t":"mc","q":"Can you give me ___ advice?","o":["some","an","many"],"a":0,"e":"advice không đếm được."},
  {"t":"mc","q":"The news ___ very good today.","o":["are","is","were"],"a":1,"e":"news trông như số nhiều nhưng dùng động từ số ít."},
  {"t":"mc","q":"Everyone in my family ___ coffee.","o":["love","are loving","loves"],"a":2,"e":"everyone + động từ số ít."},
  {"t":"mc","q":"I know a café which ___ live music.","o":["have","has","having"],"a":1,"e":"which thay cho a café (số ít) → has."},
  {"t":"fill","q":"People ___ (be) very friendly in this town.","a":["are"],"e":"people là số nhiều."},
  {"t":"mc","q":"She's one of my best ___.","o":["friends","friend","friend's"],"a":0,"e":"one of + danh từ số nhiều."},
  {"t":"mc","q":"How ___ luggage have you got?","o":["many","few","much"],"a":2,"e":"luggage không đếm được → how much."},
  {"t":"fill","q":"Let me give you a ___ of advice: start early!","a":["piece","bit"],"e":"a piece of advice = một lời khuyên."}
 ]
},
{
 id: "g30", title: "Word order: adjectives & adverbs", vi: "Trật tự từ trong câu",
 notes: [
  { h: "Trạng từ chỉ mức độ thường xuyên", b: [
   "<b>always, usually, often, sometimes, never, also, just, already</b> đứng <b>trước động từ thường</b>: <i>I usually get up at six.</i>",
   "Đứng <b>sau be</b>: <i>She is always late.</i>",
   "Đứng <b>giữa trợ động từ và động từ chính</b>: <i>I have never been there. You can also swim.</i>"
  ]},
  { h: "Động từ + tân ngữ đi liền nhau", b: [
   "<s>I like very much this song.</s> → <i>I like this song <b>very much</b>.</i>",
   "Thứ tự cuối câu: <b>cách thức, nơi chốn, thời gian</b>. <i>We played well at school yesterday.</i>"
  ]},
  { h: "Trật tự tính từ", b: [
   "Ý kiến → kích thước → tuổi → màu → nguồn gốc → chất liệu + danh từ: <i>a <b>lovely small old</b> café, a <b>beautiful long red silk</b> dress</i>.",
   "Tính từ đứng <b>trước</b> danh từ: <i>the city centre, a shopping mall in the city centre</i> (không nói <s>the centre shopping mall</s>).",
   "Mẹo nhớ: <i>a cup of <b>hot coffee</b></i>, tính từ đứng sát vật nó tả."
  ]}
 ],
 quiz: [
  {"t":"mc","q":"Choose the correct sentence.","o":["I have always breakfast at home.","I always have breakfast at home.","Always I have breakfast at home."],"a":1,"e":"Trạng từ tần suất đứng trước động từ thường."},
  {"t":"mc","q":"He ___ late for class.","o":["is never","never is","never be"],"a":0,"e":"Sau be: is never."},
  {"t":"mc","q":"I like ___.","o":["very much this film","very this film much","this film very much"],"a":2,"e":"Động từ và tân ngữ đi liền nhau."},
  {"t":"mc","q":"She bought a ___ bag.","o":["leather beautiful black","black leather beautiful","beautiful black leather"],"a":2,"e":"Ý kiến, màu, chất liệu."},
  {"t":"mc","q":"I have ___ to Japan.","o":["never been","been never","never be"],"a":0,"e":"Giữa have và V3."},
  {"t":"mc","q":"We went ___.","o":["yesterday to the beach","to the beach yesterday","the beach to yesterday"],"a":1,"e":"Nơi chốn trước, thời gian sau."},
  {"t":"mc","q":"They live in a ___ house.","o":["old big lovely","lovely big old","big old lovely"],"a":1,"e":"Ý kiến, kích thước, tuổi."},
  {"t":"mc","q":"You can ___ borrow my bike.","o":["also","too","as well"],"a":0,"e":"also đứng giữa can và động từ; too, as well đứng cuối câu."}
 ]
},
{
 id: "g31", title: "Question forms", vi: "Cách đặt câu hỏi",
 notes: [
  { h: "Trật tự câu hỏi", b: [
   "(Từ hỏi) + <b>trợ động từ</b> + <b>chủ ngữ</b> + động từ: <i>Where <b>do you</b> live? What <b>did she</b> say? When <b>are they</b> coming?</i>",
   "Sau do/does/did là động từ nguyên mẫu: <i>Did you <b>go</b>?</i> (không nói <s>Did you went</s>)"
  ]},
  { h: "Hỏi về chủ ngữ: không có do/does/did", b: [
   "<b>Who called</b> you? (ai gọi bạn: who là chủ ngữ)",
   "<b>Who did you call?</b> (bạn gọi ai: who là tân ngữ)",
   "<i>What happened? How many people came?</i>"
  ]},
  { h: "Các từ hỏi hay gặp", b: [
   "<b>How long</b> (bao lâu), <b>how far</b> (bao xa), <b>how often</b> (bao lâu một lần), <b>how much / many</b>.",
   "<b>What ... like?</b> = trông thế nào, ra sao: <i>What's the weather like?</i> Khác với <i>What do you like?</i>",
   "Giới từ thường đứng cuối: <i>Who are you waiting <b>for</b>? What are you talking <b>about</b>?</i>"
  ]},
  { h: "Câu gợi ý trong email", b: [
   "<b>Why don't we / Shall we / Let's</b> + V: <i>Shall we go swimming?</i>",
   "<b>What about / How about</b> + V-ing hoặc danh từ: <i>What about meeting on Sunday?</i>"
  ]}
 ],
 quiz: [
  {"t":"mc","q":"Where ___ your sister work?","o":["do","is","does"],"a":2,"e":"your sister = số ít → does."},
  {"t":"mc","q":"Who ___ this cake? It's delicious!","o":["made","did make","did made"],"a":0,"e":"who là chủ ngữ → không dùng did."},
  {"t":"mc","q":"What ___ at the party last night?","o":["did happen","happened","was happen"],"a":1,"e":"What là chủ ngữ → What happened?"},
  {"t":"mc","q":"What's your new teacher ___?","o":["look","as","like"],"a":2,"e":"What is ... like? = như thế nào."},
  {"t":"fill","q":"How ___ is it from here to the station? About two kilometres.","a":["far"],"e":"Hỏi khoảng cách → How far."},
  {"t":"mc","q":"What about ___ a film tonight?","o":["to watch","watching","watch"],"a":1,"e":"What about + V-ing."},
  {"t":"mc","q":"Why ___ go to the beach?","o":["don't we","we don't","not we"],"a":0,"e":"Why don't we + V? = gợi ý."},
  {"t":"fill","q":"Who are you waiting ___?","a":["for"],"e":"wait for: giới từ đứng cuối câu hỏi."}
 ]
},
{
 id: "g32", title: "used to, be used to, get used to", vi: "Phân biệt used to, be used to, get used to",
 notes: [
  { h: "used to + V: ngày xưa", b: [
   "Thói quen hoặc trạng thái ngày xưa, <b>nay không còn</b>: <i>I <b>used to live</b> in Da Lat.</i>",
   "Phủ định và câu hỏi bỏ <b>d</b>: <i>I didn't <b>use to</b> like fish. Did you <b>use to</b> play football?</i>"
  ]},
  { h: "be used to + V-ing / danh từ: đã quen", b: [
   "<i>I'<b>m used to getting</b> up early.</i> = Tôi quen dậy sớm rồi, không thấy khó.",
   "<i>She isn't used to spicy food.</i>"
  ]},
  { h: "get used to + V-ing / danh từ: dần quen", b: [
   "Quá trình trở nên quen: <i>It took me a month to <b>get used to living</b> alone.</i>",
   "Mẹo: thấy <b>be/get</b> trước used to thì sau đó là <b>V-ing</b> hoặc danh từ. Không có be/get thì là <b>V nguyên mẫu</b>."
  ]}
 ],
 quiz: [
  {"t":"mc","q":"I ___ play the piano, but I stopped two years ago.","o":["am used to","get used to","used to"],"a":2,"e":"Thói quen ngày xưa → used to + V."},
  {"t":"mc","q":"She's a nurse, so she's used to ___ at night.","o":["work","working","worked"],"a":1,"e":"be used to + V-ing."},
  {"t":"mc","q":"Did you ___ have long hair?","o":["use to","used to","using to"],"a":0,"e":"Sau did bỏ d: use to."},
  {"t":"mc","q":"Don't worry, you'll soon ___ the new school.","o":["used to","be use to","get used to"],"a":2,"e":"Dần quen → get used to."},
  {"t":"fill","q":"My grandfather used to ___ (be) a teacher.","a":["be"],"e":"used to + V nguyên mẫu."},
  {"t":"mc","q":"I'm not used to ___ on the left.","o":["drive","drove","driving"],"a":2,"e":"be used to + V-ing."},
  {"t":"fill","q":"There didn't ___ to be a supermarket here.","a":["use"],"e":"didn't use to."},
  {"t":"mc","q":"It was hard to get used to the cold ___.","o":["weather","to live","live"],"a":0,"e":"get used to + danh từ."}
 ]
},
{
 id: "g33", title: "Adjectives & verbs + prepositions", vi: "Tính từ và động từ đi với giới từ",
 notes: [
  { h: "Tính từ + giới từ", b: [
   "<b>at</b>: good at, bad at, surprised at/by.",
   "<b>in</b>: interested in.",
   "<b>of</b>: afraid of, scared of, proud of, tired of, full of, fond of.",
   "<b>about</b>: worried about, excited about, sorry about, happy about.",
   "<b>with</b>: angry with (ai đó), pleased with, bored with, popular with.",
   "<b>for</b>: famous for, ready for, late for, responsible for.",
   "<b>to / from</b>: similar to, allergic to, different from."
  ]},
  { h: "Động từ + giới từ", b: [
   "<b>for</b>: wait for, look for, ask for, apply for, pay for.",
   "<b>to</b>: listen to, belong to, talk to, look forward to.",
   "<b>on</b>: depend on, spend (money) on, concentrate on.",
   "<b>about</b>: think about, worry about, complain about, dream about/of.",
   "<b>at</b>: look at, laugh at. <b>in</b>: believe in, succeed in. <b>with</b>: agree with."
  ]},
  { h: "Sau giới từ là V-ing", b: [
   "<i>I'm interested in <b>learning</b> Korean. She's good at <b>cooking</b>.</i>",
   "Không có giới từ: <b>discuss</b> a problem, <b>phone</b> someone, <b>enter</b> a room, <b>marry</b> someone. (không nói <s>discuss about</s>)"
  ]}
 ],
 quiz: [
  {"t":"mc","q":"Are you interested ___ joining our team?","o":["on","in","at"],"a":1,"e":"interested in."},
  {"t":"mc","q":"Da Lat is famous ___ its flowers.","o":["of","for","with"],"a":1,"e":"famous for."},
  {"t":"mc","q":"It depends ___ the weather.","o":["on","of","from"],"a":0,"e":"depend on."},
  {"t":"fill","q":"I'm really proud ___ my sister.","a":["of"],"e":"proud of."},
  {"t":"mc","q":"She's very good at ___ people laugh.","o":["make","to make","making"],"a":2,"e":"Sau giới từ dùng V-ing."},
  {"t":"fill","q":"Who does this bag belong ___?","a":["to"],"e":"belong to."},
  {"t":"mc","q":"Don't be late ___ the exam!","o":["for","to","at"],"a":0,"e":"late for."},
  {"t":"mc","q":"We ___ the project for an hour.","o":["discussed about","discussed","discussed on"],"a":1,"e":"discuss không có giới từ."}
 ]
}
);

Object.assign(window.GRAMMAR_ADV, {
 g26: [
  {"t":"mc","q":"Which sentence is correct?","o":["The café is small, also it's quite noisy.","The café is small also it's quite noisy.","The café is small. Also, it's quite noisy.","The café small, and it's quite noisy."],"a":2,"e":"also không nối hai câu bằng dấu phẩy: dùng dấu chấm rồi viết Also."},
  {"t":"mc","q":"Fix the sentence: \"The fact that the wall is very big.\"","o":["The problem is that the wall is very big.","The fact that the wall it is very big.","The fact is the wall very big.","That the fact the wall is very big."],"a":0,"e":"Câu gốc thiếu động từ chính. The problem is that... có động từ is."},
  {"t":"fill","q":"Find the extra word: \"Although I was nervous, but I enjoyed the show.\" → word to remove:","a":["but"],"e":"although và but không đi cùng nhau."},
  {"t":"fill","q":"Rewrite: \"My town has a famous market.\" → ___ is a famous market in my town.","a":["There"],"e":"There is + danh từ số ít."},
  {"t":"mc","q":"Email: \"My mum bought me a camera last week, ___ I'll bring mine.\"","o":["then","therefore","also","so"],"a":3,"e":"Kết quả của việc có máy ảnh → so."},
  {"t":"fill","q":"One word is missing at the start: \"___ takes a long time to finish the painting.\"","a":["It"],"e":"It takes + thời gian + to V."}
 ],
 g27: [
  {"t":"fill","q":"Article \"My perfect weekend\": \"I would go to a cosy café. Then I ___ (invite) my best friend to join me.\"","a":["would invite","'d invite"],"e":"Vẫn đang tưởng tượng nên giữ would."},
  {"t":"fill","q":"Find the mistake: \"I would to live near the sea.\" → word to remove:","a":["to"],"e":"would + V nguyên mẫu: I would live."},
  {"t":"mc","q":"\"Tea or coffee?\" \"___, please.\"","o":["I like tea","I'd like tea","I'm liking tea","I would tea"],"a":1,"e":"Đang chọn lúc này → I'd like. I like tea = sở thích chung."},
  {"t":"fill","q":"Rewrite: \"I want to walk. I don't want to take the bus.\" → I'd ___ walk than take the bus.","a":["rather"],"e":"would rather ... than ..."},
  {"t":"mc","q":"Which sentence is about something imaginary?","o":["We have a big garden with fruit trees.","We had a big garden with fruit trees.","We've got a big garden with fruit trees.","We'd have a big garden with fruit trees."],"a":3,"e":"We'd have = we would have: chưa có thật."},
  {"t":"fill","q":"Rewrite: \"Please help me with my homework.\" → Would you mind ___ me with my homework?","a":["helping"],"e":"Would you mind + V-ing."}
 ],
 g28: [
  {"t":"fill","q":"Find the mistake: \"My friend invited me join a painting club.\" → missing word:","a":["to"],"e":"invite + người + to V."},
  {"t":"fill","q":"Rewrite: \"My dad said I could borrow his bike.\" → My dad ___ me borrow his bike.","a":["let"],"e":"cho phép, sau đó là borrow không to → let (quá khứ vẫn là let)."},
  {"t":"fill","q":"Rewrite: \"We can't use phones in class.\" → We aren't ___ to use phones in class.","a":["allowed","permitted"],"e":"be allowed to = được phép."},
  {"t":"mc","q":"Which sentence is correct?","o":["I'd recommend visiting the old town.","I'd recommend you visiting the old town.","I'd recommend to visiting the old town.","I'd recommend visit the old town."],"a":0,"e":"recommend + V-ing."},
  {"t":"mc","q":"Message: \"Can you remind me ___ Grandma tonight?\"","o":["call","to call","calling","that I call to"],"a":1,"e":"remind + người + to V."},
  {"t":"fill","q":"Find the mistake: \"The rain made us to go home early.\" → word to remove:","a":["to"],"e":"make + người + V, không to."}
 ],
 g29: [
  {"t":"fill","q":"Find the mistake: \"I know a Chinese restaurant which have many good reviews.\" → correct verb:","a":["has"],"e":"which = a restaurant (số ít) → has."},
  {"t":"fill","q":"Find the mistake: \"The website has a lot of useful informations.\" → correct word:","a":["information"],"e":"information không có số nhiều."},
  {"t":"fill","q":"Find the mistake: \"One of my cousins live in Korea.\" → correct verb:","a":["lives"],"e":"Động từ theo one (số ít)."},
  {"t":"mc","q":"Which sentence is correct?","o":["The people who works here are helpful.","The people who work here is helpful.","The people who work here are helpful.","The people who works here is helpful."],"a":2,"e":"people số nhiều → who work, are."},
  {"t":"mc","q":"Notice: \"All sports equipment ___ returned by 5 pm.\"","o":["are","have to be","must be","are being"],"a":2,"e":"equipment không đếm được nên không dùng are/have; must be dùng cho mọi chủ ngữ."},
  {"t":"fill","q":"Rewrite: \"There were too many cars on the road.\" → There was too ___ traffic on the road.","a":["much"],"e":"traffic không đếm được → too much."}
 ],
 g30: [
  {"t":"mc","q":"Which sentence is correct?","o":["My sister speaks English very well.","My sister speaks very well English.","My sister very well speaks English.","My sister speaks English very good."],"a":0,"e":"speaks + English đi liền, very well đứng cuối."},
  {"t":"mc","q":"Put in order: often / at the weekend / we / go hiking","o":["We go often hiking at the weekend.","Often we go at the weekend hiking.","We go hiking often the weekend at.","We often go hiking at the weekend."],"a":3,"e":"often trước go, thời gian ở cuối."},
  {"t":"fill","q":"Find the extra word: \"My friends are also interested in reading too.\" → remove \"also\" or \"___\".","a":["too"],"e":"also và too cùng nghĩa, chỉ dùng một từ."},
  {"t":"mc","q":"Email: \"Let's meet at ___.\"","o":["the centre shopping mall","the shopping mall in the city centre","the shopping mall centre city","the mall shopping in centre"],"a":1,"e":"Nơi chốn đứng sau: ... in the city centre."},
  {"t":"mc","q":"Article: \"It's a ___ café on the second floor.\"","o":["French cosy little","little French cosy","French little cosy","cosy little French"],"a":3,"e":"Ý kiến (cosy), kích thước (little), nguồn gốc (French)."},
  {"t":"mc","q":"Which sentence is correct?","o":["I have already finished my homework.","I already have finish my homework.","I have finished my already homework.","Already I finished have my homework."],"a":0,"e":"already đứng giữa have và V3."}
 ],
 g31: [
  {"t":"fill","q":"Find the mistake: \"What time did the film started?\" → correct verb:","a":["start"],"e":"Sau did dùng động từ nguyên mẫu."},
  {"t":"fill","q":"Write the question word: \"___ often do you play tennis?\" \"Twice a week.\"","a":["How"],"e":"Hỏi mức độ thường xuyên → How often."},
  {"t":"mc","q":"\"___\" \"It was sunny but quite cold.\"","o":["How was the weather like?","What was the weather like?","What did the weather like?","What the weather was like?"],"a":1,"e":"What ... like? hỏi thời tiết ra sao."},
  {"t":"mc","q":"You want to know the name of the person who phoned Nam. You ask:","o":["Who did Nam phone?","Who Nam phoned?","Who phoned Nam?","Who did phone Nam?"],"a":2,"e":"Người gọi là chủ ngữ → Who phoned Nam?"},
  {"t":"fill","q":"Rewrite: \"Let's meet at six.\" → ___ we meet at six?","a":["Shall","Should","Can","Could"],"e":"Shall we + V? = gợi ý."},
  {"t":"mc","q":"Which question is correct?","o":["How long you have lived here?","How long do you have lived here?","How long have you lived here?","How long have you live here?"],"a":2,"e":"have + chủ ngữ + V3."}
 ],
 g32: [
  {"t":"fill","q":"Rewrite: \"I ate meat in the past, but I don't now.\" → I ___ to eat meat.","a":["used"],"e":"Ngày xưa có, nay không → used to."},
  {"t":"fill","q":"Find the mistake: \"I'm used to get up at six.\" → correct verb:","a":["getting"],"e":"be used to + V-ing."},
  {"t":"fill","q":"Find the mistake: \"We didn't used to have a car.\" → correct word:","a":["use"],"e":"Sau didn't: use to."},
  {"t":"mc","q":"\"My flat is near the airport.\" \"Isn't it noisy?\" \"Yes, but ___.\"","o":["I'm used to it","I used to it","I use to it","I'm use to it"],"a":0,"e":"Đã quen rồi → I'm used to it."},
  {"t":"mc","q":"Blog: \"Now I climb twice a week and I'm stronger than I ___.\"","o":["am used to be","used to being","use to be","used to be"],"a":3,"e":"So với ngày xưa → used to be."},
  {"t":"fill","q":"Rewrite: \"At first living in Seoul was strange, but it became normal.\" → I ___ used to living in Seoul.","a":["got","became"],"e":"Quá trình dần quen, quá khứ → got used to."}
 ],
 g33: [
  {"t":"fill","q":"Find the mistake: \"I'm looking forward to see you.\" → correct verb:","a":["seeing"],"e":"look forward to + V-ing."},
  {"t":"fill","q":"Rewrite: \"Heights frighten me.\" → I'm afraid ___ heights.","a":["of"],"e":"afraid of."},
  {"t":"fill","q":"Email: \"I'm so excited ___ the photography competition!\"","a":["about"],"e":"excited about."},
  {"t":"fill","q":"Find the extra word: \"We discussed about the plan for our trip.\" → word to remove:","a":["about"],"e":"discuss + tân ngữ, không có about."},
  {"t":"mc","q":"Article: \"This café is very popular ___ students.\"","o":["for","with","at","of"],"a":1,"e":"popular with + người."},
  {"t":"mc","q":"Which sentence is correct?","o":["He spends a lot of money for clothes.","He spends a lot of money to clothes.","He spends a lot of money in clothes.","He spends a lot of money on clothes."],"a":3,"e":"spend money on."}
 ]
});
