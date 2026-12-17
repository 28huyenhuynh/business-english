// Grammar for B1 Preliminary. Each topic: notes (h = heading, b = bullet list, HTML allowed) and quiz.
// Quiz: {"t":"mc","q":"...","o":["A","B","C"],"a":0,"e":"giải thích"} or {"t":"fill","q":"... ___ ...","a":["answer"],"e":"..."}
window.GRAMMAR = [
{
 id: "g1", title: "Present simple & present continuous", vi: "Hiện tại đơn và hiện tại tiếp diễn",
 notes: [
  { h: "Khi nào dùng", b: [
   "<b>Present simple</b>: thói quen, sự thật, lịch trình. <i>She works in a bank. The train leaves at 7.</i>",
   "<b>Present continuous</b>: đang xảy ra lúc nói hoặc tạm thời quanh thời điểm này. <i>I'm studying for PET this month.</i>",
   "Dấu hiệu: always, usually, every day → simple; now, at the moment, these days, this week → continuous."
  ]},
  { h: "Động từ trạng thái (state verbs)", b: [
   "Không chia tiếp diễn: like, love, hate, want, need, know, understand, believe, belong, seem, own.",
   "<i>I know the answer.</i> (không nói <s>I'm knowing</s>)",
   "<i>think</i> = nghĩ rằng (simple) nhưng <i>I'm thinking about my holiday</i> = đang suy nghĩ (continuous)."
  ]}
 ],
 quiz: [
  { t: "mc", q: "My brother ___ in a hotel this summer.", o: ["is working", "works", "work"], a: 0, e: "this summer = tạm thời → continuous." },
  { t: "mc", q: "Water ___ at 100 degrees.", o: ["boils", "is boiling", "boil"], a: 0, e: "Sự thật khoa học → simple." },
  { t: "mc", q: "I ___ what you mean.", o: ["understand", "am understanding", "understanding"], a: 0, e: "understand là state verb." },
  { t: "mc", q: "Be quiet! The baby ___.", o: ["sleeps", "is sleeping", "sleep"], a: 1, e: "Đang xảy ra lúc nói." },
  { t: "fill", q: "How often ___ you go to the gym?", a: ["do"], e: "Câu hỏi thói quen: How often do you...?" },
  { t: "fill", q: "She ___ (not like) spicy food.", a: ["doesn't like", "does not like"], e: "Ngôi 3 số ít, phủ định: doesn't + V." },
  { t: "mc", q: "Our class ___ at 8.30 every morning.", o: ["is starting", "starts", "start"], a: 1, e: "Lịch trình cố định → simple." },
  { t: "mc", q: "Look! It ___ again.", o: ["rains", "is raining", "rain"], a: 1, e: "Look! → đang xảy ra." }
 ]
},
{
 id: "g2", title: "Past simple & past continuous", vi: "Quá khứ đơn và quá khứ tiếp diễn",
 notes: [
  { h: "Cách dùng", b: [
   "<b>Past simple</b>: hành động đã xong trong quá khứ. <i>I visited Da Lat last year.</i>",
   "<b>Past continuous</b>: hành động đang diễn ra tại một thời điểm trong quá khứ. <i>At 9 pm I was watching TV.</i>",
   "Hành động dài bị hành động ngắn cắt ngang: <i>I was walking home when it started to rain.</i>",
   "<b>while</b> + continuous, <b>when</b> + simple (thường gặp)."
  ]},
  { h: "Động từ bất quy tắc hay gặp", b: [
   "go → went, buy → bought, take → took, see → saw, write → wrote, catch → caught, lose → lost, find → found, teach → taught, think → thought."
  ]}
 ],
 quiz: [
  { t: "mc", q: "I ___ my keys while I was running.", o: ["lost", "was losing", "lose"], a: 0, e: "Hành động ngắn cắt ngang → past simple." },
  { t: "mc", q: "What ___ you doing at 8 o'clock last night?", o: ["did", "were", "was"], a: 1, e: "Past continuous: were you doing." },
  { t: "fill", q: "We ___ (buy) a new sofa last weekend.", a: ["bought"], e: "buy → bought." },
  { t: "mc", q: "She was cooking dinner when the phone ___.", o: ["was ringing", "rang", "rings"], a: 1, e: "when + past simple cho hành động cắt ngang." },
  { t: "mc", q: "___ you see the match yesterday?", o: ["Did", "Were", "Have"], a: 0, e: "Câu hỏi quá khứ đơn: Did + S + V." },
  { t: "fill", q: "While I ___ (wait) for the bus, I met an old friend.", a: ["was waiting"], e: "while + past continuous." },
  { t: "mc", q: "He ___ to London in 2019.", o: ["has moved", "moved", "was moving"], a: 1, e: "Có mốc thời gian xác định (in 2019) → past simple." },
  { t: "fill", q: "Our teacher ___ (teach) us a new song yesterday.", a: ["taught"], e: "teach → taught." }
 ]
},
{
 id: "g3", title: "Present perfect vs past simple", vi: "Hiện tại hoàn thành và quá khứ đơn",
 notes: [
  { h: "Present perfect (have/has + V3)", b: [
   "Trải nghiệm, không nói thời gian: <i>Have you ever been to Japan?</i>",
   "Hành động bắt đầu trong quá khứ, còn tiếp tục: <i>I've lived here for three years / since 2023.</i>",
   "Kết quả ở hiện tại: <i>I've lost my phone.</i> (giờ không có điện thoại)",
   "Đi với: just, already, yet, ever, never, for, since, so far, recently."
  ]},
  { h: "So sánh với past simple", b: [
   "Có thời gian cụ thể (yesterday, last week, in 2020, ago) → <b>past simple</b>.",
   "<i>I've seen that film.</i> vs <i>I saw that film last Friday.</i>",
   "<b>for</b> + khoảng thời gian (for two weeks), <b>since</b> + mốc (since Monday)."
  ]}
 ],
 quiz: [
  { t: "mc", q: "I ___ this book three times.", o: ["have read", "read", "was reading"], a: 0, e: "Trải nghiệm, không có thời gian cụ thể." },
  { t: "mc", q: "She has worked here ___ 2021.", o: ["for", "since", "ago"], a: 1, e: "since + mốc thời gian." },
  { t: "mc", q: "We ___ to the beach last Sunday.", o: ["have gone", "went", "go"], a: 1, e: "last Sunday → past simple." },
  { t: "fill", q: "Have you finished your homework ___? (câu hỏi, cuối câu)", a: ["yet"], e: "yet dùng trong câu hỏi/phủ định, đứng cuối câu." },
  { t: "mc", q: "I've ___ had lunch, so I'm not hungry.", o: ["yet", "just", "ever"], a: 1, e: "just = vừa mới." },
  { t: "fill", q: "They have been friends ___ ten years.", a: ["for"], e: "for + khoảng thời gian." },
  { t: "mc", q: "___ you ever tried Indian food?", o: ["Did", "Have", "Are"], a: 1, e: "Have you ever...? hỏi trải nghiệm." },
  { t: "mc", q: "He left the company two years ___.", o: ["since", "ago", "for"], a: 1, e: "ago đi với past simple." }
 ]
},
{
 id: "g4", title: "Past perfect & used to", vi: "Quá khứ hoàn thành và used to",
 notes: [
  { h: "Past perfect (had + V3)", b: [
   "Hành động xảy ra <b>trước</b> một hành động khác trong quá khứ.",
   "<i>When we arrived, the film had already started.</i>",
   "Hay đi với: already, before, after, by the time, never... before."
  ]},
  { h: "used to + V", b: [
   "Thói quen/trạng thái trong quá khứ, nay không còn: <i>I used to play football every day.</i>",
   "Phủ định: <i>didn't use to</i>. Câu hỏi: <i>Did you use to...?</i>",
   "Đừng nhầm với <b>be used to + V-ing</b> = quen với: <i>I'm used to getting up early.</i>"
  ]}
 ],
 quiz: [
  { t: "mc", q: "When I got to the station, the train ___.", o: ["already left", "had already left", "has already left"], a: 1, e: "Tàu đi trước khi tôi đến → past perfect." },
  { t: "fill", q: "I ___ to have long hair, but now it's short.", a: ["used"], e: "used to + V: thói quen/trạng thái cũ." },
  { t: "mc", q: "She was nervous because she ___ on a plane before.", o: ["never flew", "had never flown", "has never flown"], a: 1, e: "Trước thời điểm trong quá khứ → past perfect." },
  { t: "mc", q: "Did you ___ live in Hanoi?", o: ["used to", "use to", "using to"], a: 1, e: "Trong câu hỏi với did: use to (không có d)." },
  { t: "mc", q: "After he ___ dinner, he went out.", o: ["had eaten", "has eaten", "eats"], a: 0, e: "After + past perfect cho hành động trước." },
  { t: "mc", q: "I'm used to ___ in a big city now.", o: ["live", "living", "lived"], a: 1, e: "be used to + V-ing." },
  { t: "fill", q: "By the time we arrived, everyone ___ (go) home.", a: ["had gone"], e: "By the time + past simple, mệnh đề chính past perfect." },
  { t: "mc", q: "There ___ to be a cinema here, but it closed.", o: ["used", "use", "was used"], a: 0, e: "There used to be... = trước đây từng có." }
 ]
},
{
 id: "g5", title: "Future forms", vi: "Các cách nói tương lai",
 notes: [
  { h: "will / going to / present continuous", b: [
   "<b>will</b>: quyết định ngay lúc nói, dự đoán, lời hứa, đề nghị. <i>It's cold. I'll close the window.</i>",
   "<b>be going to</b>: kế hoạch đã định, dự đoán có bằng chứng. <i>Look at those clouds. It's going to rain.</i>",
   "<b>Present continuous</b>: sắp xếp cố định (có giờ, có người). <i>I'm meeting Lan at 6 tomorrow.</i>",
   "<b>Present simple</b>: lịch trình, thời gian biểu. <i>The exam starts at 9.</i>"
  ]},
  { h: "Mệnh đề thời gian", b: [
   "Sau when, as soon as, before, after, until dùng <b>hiện tại</b>, không dùng will.",
   "<i>I'll call you when I arrive.</i> (không nói <s>when I will arrive</s>)"
  ]}
 ],
 quiz: [
  { t: "mc", q: "A: The phone's ringing. B: I ___ it.", o: ["'ll answer", "'m going to answer", "answer"], a: 0, e: "Quyết định ngay lúc nói → will." },
  { t: "mc", q: "We ___ to Phu Quoc next month. We've booked the tickets.", o: ["will go", "are going", "go"], a: 1, e: "Đã đặt vé → sắp xếp cố định." },
  { t: "mc", q: "Be careful! You ___ fall!", o: ["are going to", "will to", "are falling"], a: 0, e: "Dự đoán có dấu hiệu → going to." },
  { t: "mc", q: "I'll text you as soon as I ___ home.", o: ["will get", "get", "am going to get"], a: 1, e: "Sau as soon as dùng hiện tại." },
  { t: "fill", q: "The film ___ (start) at 7.30 tonight, so don't be late.", a: ["starts"], e: "Lịch chiếu → present simple." },
  { t: "mc", q: "I think Vietnam ___ win the match.", o: ["will", "is", "going"], a: 0, e: "I think + will cho dự đoán ý kiến." },
  { t: "fill", q: "What ___ you going to do after the exam?", a: ["are"], e: "be going to: are you going to." },
  { t: "mc", q: "Don't worry, I ___ tell anyone your secret.", o: ["won't", "am not", "don't"], a: 0, e: "Lời hứa → won't." }
 ]
},
{
 id: "g6", title: "Comparatives, superlatives, too & enough", vi: "So sánh, too và enough",
 notes: [
  { h: "So sánh", b: [
   "Tính từ ngắn: cheap → cheap<b>er</b> → the cheap<b>est</b>; big → bigger; happy → happier.",
   "Tính từ dài: <b>more</b> expensive, <b>the most</b> expensive.",
   "Bất quy tắc: good → better → best; bad → worse → worst; far → further → furthest.",
   "<b>as ... as</b>: <i>My bag is as heavy as yours.</i> <b>not as ... as</b>: kém hơn.",
   "Nhấn mạnh: <i>much / a lot / far</i> + comparative. <i>It's much easier.</i>"
  ]},
  { h: "too / enough", b: [
   "<b>too</b> + adj: quá (tiêu cực). <i>It's too hot to go out.</i>",
   "adj + <b>enough</b>: đủ. <i>He isn't old enough to drive.</i>",
   "<b>enough</b> + noun: <i>We don't have enough time.</i>"
  ]}
 ],
 quiz: [
  { t: "mc", q: "This is the ___ day of the year.", o: ["hotter", "hottest", "most hot"], a: 1, e: "the + superlative; hot → hottest." },
  { t: "mc", q: "My English is ___ than last year.", o: ["more good", "better", "best"], a: 1, e: "good → better." },
  { t: "fill", q: "The bus is not as fast ___ the train.", a: ["as"], e: "not as ... as." },
  { t: "mc", q: "He's not tall ___ to play basketball.", o: ["too", "enough", "very"], a: 1, e: "adj + enough." },
  { t: "mc", q: "The coffee is ___ hot to drink.", o: ["too", "enough", "so"], a: 0, e: "too + adj + to V." },
  { t: "mc", q: "This test is ___ more difficult than the last one.", o: ["very", "much", "most"], a: 1, e: "much + comparative." },
  { t: "fill", q: "Which is the ___ (expensive) restaurant in town?", a: ["most expensive"], e: "Tính từ dài: the most + adj." },
  { t: "mc", q: "The weather today is ___ than yesterday.", o: ["worse", "worst", "badder"], a: 0, e: "bad → worse." }
 ]
},
{
 id: "g7", title: "Modals: ability, obligation, advice", vi: "Động từ khuyết thiếu: khả năng, bắt buộc, lời khuyên",
 notes: [
  { h: "Các nghĩa chính", b: [
   "<b>can / could / be able to</b>: khả năng. <i>I could swim when I was five.</i>",
   "<b>must</b>: bắt buộc do người nói thấy cần. <b>have to</b>: bắt buộc do quy định.",
   "<b>mustn't</b> = cấm. <b>don't have to</b> = không cần (không bắt buộc).",
   "<b>should / ought to</b>: lời khuyên. <i>You should revise every day.</i>",
   "Xin phép: <i>Can / Could / May I...?</i>"
  ]},
  { h: "Lưu ý PET", b: [
   "Bài Reading Part 1 hay có biển báo: <i>You mustn't park here</i> vs <i>You don't have to pay</i>. Phân biệt kỹ!"
  ]}
 ],
 quiz: [
  { t: "mc", q: "You ___ smoke in the hospital. It's not allowed.", o: ["don't have to", "mustn't", "shouldn't to"], a: 1, e: "Cấm → mustn't." },
  { t: "mc", q: "Tomorrow is Sunday, so I ___ get up early.", o: ["mustn't", "don't have to", "can't"], a: 1, e: "Không cần → don't have to." },
  { t: "mc", q: "You look tired. You ___ go to bed.", o: ["should", "must to", "have"], a: 0, e: "Lời khuyên → should." },
  { t: "fill", q: "When I was young, I ___ run very fast. (khả năng trong quá khứ)", a: ["could"], e: "could = khả năng trong quá khứ." },
  { t: "mc", q: "Will you ___ come to the party on Saturday?", o: ["can", "be able to", "could"], a: 1, e: "Sau will dùng be able to." },
  { t: "mc", q: "All students ___ wear a uniform at my school.", o: ["have to", "has to", "should to"], a: 0, e: "Quy định → have to; chủ ngữ số nhiều." },
  { t: "mc", q: "___ I borrow your pen, please?", o: ["Must", "Could", "Should"], a: 1, e: "Xin phép lịch sự → Could I...?" },
  { t: "fill", q: "Entry is free. You don't ___ to pay.", a: ["have"], e: "don't have to = không cần." }
 ]
},
{
 id: "g8", title: "Modals of possibility", vi: "Khả năng xảy ra: might, may, must, can't",
 notes: [
  { h: "Mức độ chắc chắn", b: [
   "<b>must</b> = chắc chắn đúng (suy luận). <i>She's been working all day. She must be tired.</i>",
   "<b>might / may / could</b> = có thể. <i>It might rain later.</i>",
   "<b>can't</b> = chắc chắn không. <i>That can't be Tom. He's in Paris.</i>"
  ]}
 ],
 quiz: [
  { t: "mc", q: "He has three cars. He ___ be rich.", o: ["must", "can't", "might not"], a: 0, e: "Suy luận chắc chắn → must." },
  { t: "mc", q: "Take an umbrella. It ___ rain this afternoon.", o: ["must", "might", "can't"], a: 1, e: "Có thể → might." },
  { t: "mc", q: "That ___ be Linh's bag. Hers is red, and this is blue.", o: ["must", "can't", "may"], a: 1, e: "Chắc chắn không → can't." },
  { t: "fill", q: "I'm not sure. I ___ go to the party, or I might stay home.", a: ["might", "may", "could"], e: "Chưa chắc → might/may." },
  { t: "mc", q: "You've just eaten a big lunch. You ___ be hungry already!", o: ["can't", "must", "should"], a: 0, e: "Không thể nào → can't." },
  { t: "mc", q: "The lights are off. They ___ be out.", o: ["must", "can't", "mustn't"], a: 0, e: "Suy luận → must be." }
 ]
},
{
 id: "g9", title: "Conditionals 0, 1, 2", vi: "Câu điều kiện loại 0, 1, 2",
 notes: [
  { h: "Công thức", b: [
   "<b>Loại 0</b> (sự thật): If + present, present. <i>If you heat ice, it melts.</i>",
   "<b>Loại 1</b> (có thể xảy ra): If + present, will + V. <i>If it rains, we'll stay at home.</i>",
   "<b>Loại 2</b> (giả định, không thật ở hiện tại): If + past, would + V. <i>If I had more time, I would learn Japanese.</i>",
   "<i>If I were you, I'd...</i> = lời khuyên.",
   "<b>unless</b> = if ... not. <i>You'll fail unless you study.</i>"
  ]}
 ],
 quiz: [
  { t: "mc", q: "If you ___ hard, you'll pass the exam.", o: ["study", "will study", "studied"], a: 0, e: "Loại 1: If + present." },
  { t: "mc", q: "If I ___ a million dollars, I'd travel the world.", o: ["have", "had", "would have"], a: 1, e: "Loại 2: If + past." },
  { t: "fill", q: "If I ___ you, I'd tell her the truth.", a: ["were"], e: "If I were you: lời khuyên." },
  { t: "mc", q: "If you mix red and yellow, you ___ orange.", o: ["get", "will got", "would get"], a: 0, e: "Loại 0: sự thật." },
  { t: "mc", q: "We'll miss the bus ___ we hurry.", o: ["if", "unless", "when"], a: 1, e: "unless = if not." },
  { t: "fill", q: "What ___ you do if you lost your phone?", a: ["would"], e: "Loại 2: would." },
  { t: "mc", q: "If it ___ tomorrow, we'll have a picnic.", o: ["is sunny", "will be sunny", "was sunny"], a: 0, e: "Loại 1, mệnh đề if dùng hiện tại." },
  { t: "mc", q: "She would buy that dress if it ___ cheaper.", o: ["is", "were", "will be"], a: 1, e: "Loại 2: were/was." }
 ]
},
{
 id: "g10", title: "Passive voice", vi: "Câu bị động",
 notes: [
  { h: "be + V3", b: [
   "Hiện tại: <i>English is spoken all over the world.</i>",
   "Quá khứ: <i>The bridge was built in 1990.</i>",
   "Hiện tại hoàn thành: <i>My bike has been stolen.</i>",
   "Với modal: <i>The form must be completed in pen.</i>",
   "Dùng <b>by</b> khi cần nói ai làm: <i>The book was written by a teacher.</i>"
  ]}
 ],
 quiz: [
  { t: "mc", q: "This house ___ in 1950.", o: ["built", "was built", "is building"], a: 1, e: "Quá khứ bị động: was + V3." },
  { t: "fill", q: "Rice ___ (grow) in many Asian countries.", a: ["is grown"], e: "Hiện tại bị động: is + V3." },
  { t: "mc", q: "The results ___ next week.", o: ["will announce", "will be announced", "are announcing"], a: 1, e: "Tương lai bị động: will be + V3." },
  { t: "mc", q: "My wallet ___! I can't find it anywhere.", o: ["has stolen", "has been stolen", "stole"], a: 1, e: "Hiện tại hoàn thành bị động." },
  { t: "fill", q: "The Mona Lisa was painted ___ Leonardo da Vinci.", a: ["by"], e: "by + tác nhân." },
  { t: "mc", q: "Mobile phones must ___ off during the exam.", o: ["turn", "be turned", "been turned"], a: 1, e: "modal + be + V3." },
  { t: "mc", q: "The museum ___ by thousands of tourists every year.", o: ["visits", "is visited", "visited"], a: 1, e: "Hiện tại bị động." }
 ]
},
{
 id: "g11", title: "Relative clauses", vi: "Mệnh đề quan hệ",
 notes: [
  { h: "who / which / that / where / whose", b: [
   "<b>who</b>: người. <i>The man who lives next door is a doctor.</i>",
   "<b>which</b>: vật. <i>The book which I bought is great.</i>",
   "<b>that</b>: người hoặc vật (mệnh đề xác định).",
   "<b>where</b>: nơi chốn. <i>That's the café where we met.</i>",
   "<b>whose</b>: sở hữu. <i>She's the girl whose brother is famous.</i>",
   "Có thể bỏ who/which/that khi nó là tân ngữ: <i>The film (that) I saw was boring.</i>"
  ]}
 ],
 quiz: [
  { t: "mc", q: "The woman ___ teaches us English is from Australia.", o: ["which", "who", "where"], a: 1, e: "Người → who." },
  { t: "mc", q: "This is the hotel ___ we stayed last summer.", o: ["which", "where", "who"], a: 1, e: "Nơi chốn → where." },
  { t: "fill", q: "I have a friend ___ father is a pilot.", a: ["whose"], e: "Sở hữu → whose." },
  { t: "mc", q: "The phone ___ I bought last week is already broken.", o: ["who", "which", "where"], a: 1, e: "Vật → which/that." },
  { t: "mc", q: "Do you know anyone ___ can fix computers?", o: ["who", "which", "whose"], a: 0, e: "Người → who." },
  { t: "fill", q: "That's the shop ___ sells cheap shoes. (vật, dùng which hoặc that)", a: ["which", "that"], e: "which/that cho vật." }
 ]
},
{
 id: "g12", title: "Gerunds & infinitives", vi: "V-ing và to V",
 notes: [
  { h: "Theo sau bởi V-ing", b: [
   "enjoy, finish, mind, avoid, suggest, imagine, practise, keep, give up, can't stand, feel like.",
   "Sau giới từ luôn dùng V-ing: <i>interested in learning, good at swimming, before leaving</i>.",
   "Làm chủ ngữ: <i>Swimming is good for you.</i>"
  ]},
  { h: "Theo sau bởi to V", b: [
   "want, decide, hope, plan, agree, refuse, promise, learn, manage, afford, offer, would like.",
   "Sau tính từ: <i>It's easy to learn.</i> Chỉ mục đích: <i>I went out to buy milk.</i>"
  ]},
  { h: "Đổi nghĩa", b: [
   "<b>stop doing</b> = ngừng làm; <b>stop to do</b> = dừng lại để làm.",
   "<b>remember doing</b> = nhớ đã làm; <b>remember to do</b> = nhớ phải làm."
  ]}
 ],
 quiz: [
  { t: "mc", q: "I enjoy ___ to music in the evening.", o: ["to listen", "listening", "listen"], a: 1, e: "enjoy + V-ing." },
  { t: "mc", q: "She decided ___ a new job.", o: ["to look for", "looking for", "look for"], a: 0, e: "decide + to V." },
  { t: "fill", q: "He's interested in ___ (learn) Korean.", a: ["learning"], e: "Sau giới từ → V-ing." },
  { t: "mc", q: "Remember ___ the door when you leave.", o: ["locking", "to lock", "lock"], a: 1, e: "remember to do = nhớ phải làm." },
  { t: "mc", q: "Would you like ___ for a coffee?", o: ["going", "to go", "go"], a: 1, e: "would like + to V." },
  { t: "mc", q: "He stopped ___ two years ago. Now he's healthier.", o: ["smoking", "to smoke", "smoke"], a: 0, e: "stop doing = bỏ hẳn." },
  { t: "fill", q: "I can't afford ___ (buy) a new laptop.", a: ["to buy"], e: "afford + to V." },
  { t: "mc", q: "Do you mind ___ the window?", o: ["to open", "opening", "open"], a: 1, e: "mind + V-ing." }
 ]
},
{
 id: "g13", title: "Reported speech", vi: "Câu tường thuật",
 notes: [
  { h: "Lùi thì", b: [
   "present → past: <i>\"I am tired.\" → She said (that) she was tired.</i>",
   "will → would, can → could, past/present perfect → past perfect.",
   "Đổi đại từ và trạng từ: today → that day, tomorrow → the next day, here → there.",
   "<b>say</b> (something), <b>tell</b> + người: <i>He told me that...</i>"
  ]},
  { h: "Câu hỏi và mệnh lệnh", b: [
   "Câu hỏi: <i>She asked me where I lived.</i> (không đảo ngữ)",
   "Yes/No: <i>He asked if I liked coffee.</i>",
   "Mệnh lệnh: <i>The teacher told us to be quiet.</i>"
  ]}
 ],
 quiz: [
  { t: "mc", q: "\"I'm hungry,\" he said. → He said that he ___ hungry.", o: ["is", "was", "has been"], a: 1, e: "Lùi thì: am → was." },
  { t: "mc", q: "She ___ me that she would be late.", o: ["said", "told", "asked"], a: 1, e: "tell + người." },
  { t: "fill", q: "\"Where do you live?\" → He asked me where I ___.", a: ["lived"], e: "Không đảo ngữ, lùi thì." },
  { t: "mc", q: "\"I will call you.\" → She said she ___ call me.", o: ["will", "would", "can"], a: 1, e: "will → would." },
  { t: "mc", q: "The doctor told me ___ more water.", o: ["drink", "to drink", "drinking"], a: 1, e: "tell sb to do." },
  { t: "fill", q: "\"Do you like pizza?\" → She asked ___ I liked pizza.", a: ["if", "whether"], e: "Câu hỏi Yes/No → if/whether." }
 ]
},
{
 id: "g14", title: "Articles & quantifiers", vi: "Mạo từ và lượng từ",
 notes: [
  { h: "a / an / the / không mạo từ", b: [
   "<b>a/an</b>: lần đầu nhắc, một cái bất kỳ. <b>the</b>: đã biết, duy nhất (the sun).",
   "Không dùng mạo từ với: bữa ăn (have lunch), môn học, thể thao, nói chung (I like music).",
   "Cụm cố định: go to school/bed/work; at home; by bus; play the guitar."
  ]},
  { h: "Lượng từ", b: [
   "<b>many / a few / few</b> + danh từ đếm được số nhiều.",
   "<b>much / a little / little</b> + danh từ không đếm được (water, money, information, advice, homework).",
   "<b>some</b>: câu khẳng định, lời mời. <b>any</b>: phủ định, câu hỏi.",
   "<b>a lot of / lots of</b>: dùng cho cả hai."
  ]}
 ],
 quiz: [
  { t: "mc", q: "How ___ money do you need?", o: ["many", "much", "few"], a: 1, e: "money không đếm được → much." },
  { t: "mc", q: "There are only ___ students in the room.", o: ["a little", "a few", "much"], a: 1, e: "students đếm được → a few." },
  { t: "fill", q: "I saw a film last night. ___ film was really funny.", a: ["the"], e: "Đã nhắc rồi → the." },
  { t: "mc", q: "Can I have ___ advice?", o: ["an", "some", "many"], a: 1, e: "advice không đếm được → some." },
  { t: "mc", q: "She plays ___ piano very well.", o: ["a", "the", "(no article)"], a: 1, e: "play the + nhạc cụ." },
  { t: "mc", q: "We usually have ___ dinner at 7.", o: ["a", "the", "(no article)"], a: 2, e: "Bữa ăn không dùng mạo từ." },
  { t: "fill", q: "Is there ___ milk in the fridge?", a: ["any"], e: "Câu hỏi → any." },
  { t: "mc", q: "He's ___ honest man.", o: ["a", "an", "the"], a: 1, e: "honest phát âm bắt đầu bằng nguyên âm → an." }
 ]
},
{
 id: "g15", title: "Prepositions", vi: "Giới từ",
 notes: [
  { h: "Thời gian", b: [
   "<b>at</b> + giờ, at the weekend, at night. <b>on</b> + ngày/thứ (on Monday, on 5 May). <b>in</b> + tháng/năm/mùa/buổi (in July, in the morning)."
  ]},
  { h: "Tính từ + giới từ (hay ra thi)", b: [
   "good at, interested in, afraid of, proud of, tired of, famous for, different from, keen on, worried about, responsible for."
  ]},
  { h: "Động từ + giới từ", b: [
   "depend on, belong to, listen to, wait for, look for, agree with, apply for, pay for, arrive at/in, think about/of."
  ]}
 ],
 quiz: [
  { t: "mc", q: "The concert starts ___ 8 pm.", o: ["in", "on", "at"], a: 2, e: "at + giờ." },
  { t: "mc", q: "My birthday is ___ 12 March.", o: ["on", "in", "at"], a: 0, e: "on + ngày." },
  { t: "fill", q: "She is very good ___ drawing.", a: ["at"], e: "good at." },
  { t: "mc", q: "Hoi An is famous ___ its old town.", o: ["of", "for", "with"], a: 1, e: "famous for." },
  { t: "fill", q: "I'm afraid ___ spiders.", a: ["of"], e: "afraid of." },
  { t: "mc", q: "It depends ___ the weather.", o: ["of", "on", "in"], a: 1, e: "depend on." },
  { t: "mc", q: "We arrived ___ the airport late.", o: ["to", "at", "in"], a: 1, e: "arrive at + địa điểm nhỏ." },
  { t: "fill", q: "Who does this bag belong ___?", a: ["to"], e: "belong to." }
 ]
},
{
 id: "g16", title: "Linking words", vi: "Từ nối",
 notes: [
  { h: "Nhóm từ nối hay dùng trong Writing", b: [
   "Thêm ý: and, also, too, as well as, what's more.",
   "Đối lập: but, however (đầu câu + dấu phẩy), although + mệnh đề, despite + danh từ/V-ing.",
   "Nguyên nhân: because + mệnh đề, because of + danh từ, as, since.",
   "Kết quả: so, that's why. Mục đích: to V, in order to, so that.",
   "Trình tự (viết story): first, then, after that, suddenly, finally, in the end."
  ]}
 ],
 quiz: [
  { t: "mc", q: "___ it was raining, we went for a walk.", o: ["Despite", "Although", "However"], a: 1, e: "Although + mệnh đề." },
  { t: "mc", q: "We stayed inside ___ the rain.", o: ["because", "because of", "so"], a: 1, e: "because of + danh từ." },
  { t: "fill", q: "I was tired, ___ I went to bed early.", a: ["so"], e: "Kết quả → so." },
  { t: "mc", q: "The hotel was nice. ___, the food was terrible.", o: ["Although", "However", "Despite"], a: 1, e: "However đứng đầu câu, có dấu phẩy." },
  { t: "mc", q: "I went to the shop ___ buy some bread.", o: ["for", "to", "so"], a: 1, e: "Mục đích: to + V." },
  { t: "mc", q: "___ being tired, she finished her homework.", o: ["Although", "Despite", "But"], a: 1, e: "Despite + V-ing." },
  { t: "mc", q: "We waited for hours. ___, the bus arrived.", o: ["Finally", "Suddenly", "However"], a: 0, e: "Finally = cuối cùng." }
 ]
},
{
 id: "g17", title: "Phrasal verbs (B1)", vi: "Cụm động từ hay gặp",
 notes: [
  { h: "Danh sách nên thuộc", b: [
   "look after = chăm sóc; look for = tìm; look forward to + V-ing = mong chờ.",
   "find out = phát hiện; give up = từ bỏ; turn on/off = bật/tắt; turn up = xuất hiện.",
   "get on with = hòa hợp; set off = khởi hành; take off = cất cánh / cởi ra; put on = mặc vào.",
   "pick up = đón; fill in = điền (form); run out of = hết; come back = trở lại; grow up = lớn lên.",
   "<i>I'm looking forward to hearing from you.</i> (câu kết email kinh điển)"
  ]}
 ],
 quiz: [
  { t: "mc", q: "Could you ___ my cat while I'm on holiday?", o: ["look after", "look for", "look up"], a: 0, e: "look after = chăm sóc." },
  { t: "mc", q: "We ___ very early to avoid the traffic.", o: ["set off", "set up", "took off"], a: 0, e: "set off = khởi hành." },
  { t: "fill", q: "I'm looking forward ___ seeing you.", a: ["to"], e: "look forward to + V-ing." },
  { t: "mc", q: "We've ___ milk. Can you buy some?", o: ["run out of", "run away", "given up"], a: 0, e: "run out of = hết." },
  { t: "mc", q: "Please ___ this form and give it to the receptionist.", o: ["fill in", "fill up", "find out"], a: 0, e: "fill in a form." },
  { t: "mc", q: "I ___ in a small village near the sea.", o: ["grew up", "brought up", "got up"], a: 0, e: "grow up = lớn lên." },
  { t: "fill", q: "Don't give ___! You can do it.", a: ["up"], e: "give up = bỏ cuộc." },
  { t: "mc", q: "Do you get ___ well with your classmates?", o: ["on", "off", "in"], a: 0, e: "get on (well) with = hòa hợp." }
 ]
}
];
