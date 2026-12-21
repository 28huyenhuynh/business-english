// Applied (harder) grammar practice: error correction, sentence transformation, real-life context.
// fill: accepted answers in a (case-insensitive). mc: a = index of correct option.
window.GRAMMAR_ADV = {
 g1: [
  { t: "fill", q: "Find the mistake and write the correct form: \"My sister is liking her new job very much.\"", a: ["likes"], e: "like là state verb → She likes..." },
  { t: "fill", q: "Find the mistake: \"Every morning I am taking the 7.15 bus to school.\" → correct verb:", a: ["take"], e: "Every morning = thói quen → present simple." },
  { t: "mc", q: "Email: \"Hi Tom, sorry I can't talk now. I ___ for my exam, so I'll call you tonight.\"", o: ["study", "am studying", "studies", "have study"], a: 1, e: "Đang làm lúc viết → present continuous." },
  { t: "fill", q: "Rewrite: \"Lan's usual habit is to cycle to school.\" → Lan usually ___ to school.", a: ["cycles"], e: "Thói quen → present simple, ngôi 3 thêm -s." },
  { t: "mc", q: "Which sentence is correct?", o: ["What are you thinking of the new teacher?", "What do you think of the new teacher?", "What do you thinking of the new teacher?", "What you think of the new teacher?"], a: 1, e: "think = có ý kiến → present simple: What do you think of...?" },
  { t: "fill", q: "Notice: \"The museum ___ (open) at 9 am and closes at 5 pm.\"", a: ["opens"], e: "Lịch, giờ mở cửa → present simple." }
 ],
 g2: [
  { t: "fill", q: "Find the mistake: \"I was seeing a strange light while I walked home.\" → correct the first verb:", a: ["saw"], e: "Hành động ngắn xảy ra trong lúc hành động dài → past simple saw; while I was walking." },
  { t: "mc", q: "Story: \"It ___ heavily, so we decided to stay in the café.\"", o: ["rained", "was raining", "has rained", "rains"], a: 1, e: "Bối cảnh đang diễn ra trong truyện → past continuous." },
  { t: "fill", q: "Rewrite: \"I started cooking. Then the phone rang in the middle of it.\" → I ___ cooking when the phone rang.", a: ["was"], e: "I was cooking when the phone rang." },
  { t: "fill", q: "Find the mistake: \"Did you went to the party last night?\" → correct verb:", a: ["go"], e: "Sau did dùng động từ nguyên mẫu." },
  { t: "mc", q: "Which sentence is correct?", o: ["When I arrived, everyone was dancing.", "When I was arriving, everyone danced.", "When I arrive, everyone was dancing.", "While I arrived, everyone dance."], a: 0, e: "Hành động ngắn (arrived) cắt ngang hành động dài (was dancing)." },
  { t: "fill", q: "Message: \"Sorry I didn't answer. I ___ (drive) when you called.\"", a: ["was driving"], e: "Đang lái xe lúc bạn gọi → past continuous." }
 ],
 g3: [
  { t: "fill", q: "Find the mistake: \"I have visited Hanoi last summer.\" → correct verb:", a: ["visited"], e: "Có thời gian xác định (last summer) → past simple." },
  { t: "fill", q: "Rewrite: \"I started learning English three years ago.\" → I have ___ English for three years.", a: ["learned", "learnt", "been learning", "studied", "been studying"], e: "have + V3 / have been + V-ing + for." },
  { t: "fill", q: "Rewrite: \"This is my first time on a plane.\" → I have ___ been on a plane before.", a: ["never"], e: "first time = never ... before." },
  { t: "mc", q: "Email: \"Thanks for the book! I ___ it yet, but I'll start it this weekend.\"", o: ["didn't read", "haven't read", "don't read", "hadn't read"], a: 1, e: "yet → present perfect phủ định." },
  { t: "fill", q: "Rewrite: \"The last time I saw Minh was in May.\" → I haven't seen Minh ___ May.", a: ["since"], e: "since + mốc thời gian." },
  { t: "mc", q: "Which sentence is correct?", o: ["How long are you living here?", "How long have you lived here?", "How long do you live here?", "How long did you live here now?"], a: 1, e: "Hỏi khoảng thời gian đến hiện tại → How long have you lived...?" }
 ],
 g4: [
  { t: "fill", q: "Rewrite: \"I don't play the piano any more, but I did when I was a child.\" → I ___ to play the piano.", a: ["used"], e: "used to = từng (nay không còn)." },
  { t: "fill", q: "Find the mistake: \"When we got to the cinema, the film already started.\" → correct verb phrase:", a: ["had already started"], e: "Phim bắt đầu trước khi đến → past perfect." },
  { t: "mc", q: "Story: \"She felt nervous because she ___ in front of so many people before.\"", o: ["never spoke", "had never spoken", "has never spoken", "never speaks"], a: 1, e: "Trước một thời điểm trong quá khứ → past perfect." },
  { t: "fill", q: "Find the mistake: \"Did you used to live in Da Nang?\" → correct word:", a: ["use"], e: "Sau did dùng use to." },
  { t: "mc", q: "\"I find it easy to get up at 5 now. I'm used to ___ early.\"", o: ["get up", "getting up", "got up", "have got up"], a: 1, e: "be used to + V-ing = quen với." },
  { t: "fill", q: "Rewrite: \"First I finished my homework. Then I went out.\" → After I ___ finished my homework, I went out.", a: ["had"], e: "After + past perfect." }
 ],
 g5: [
  { t: "mc", q: "A: \"I've lost my pen.\" B: \"Don't worry, I ___ you mine.\"", o: ["lend", "will lend", "am going to lend", "am lending"], a: 1, e: "Đề nghị ngay lúc nói → will." },
  { t: "fill", q: "Find the mistake: \"I'll call you when I will arrive.\" → correct verb after 'when':", a: ["arrive"], e: "Mệnh đề thời gian dùng hiện tại." },
  { t: "mc", q: "Email: \"I've already booked the tickets. We ___ the 8 am train on Saturday.\"", o: ["will take", "are taking", "take", "would take"], a: 1, e: "Kế hoạch đã sắp xếp → present continuous." },
  { t: "fill", q: "Rewrite: \"My plan is to study medicine.\" → I'm ___ to study medicine.", a: ["going"], e: "be going to = kế hoạch." },
  { t: "mc", q: "\"Look at that man on the ladder! He ___.\"", o: ["will fall", "is going to fall", "falls", "is falling down tomorrow"], a: 1, e: "Có dấu hiệu → going to." },
  { t: "fill", q: "Timetable: \"Hurry! The last bus ___ (leave) at 10.30.\"", a: ["leaves"], e: "Lịch trình → present simple." }
 ],
 g6: [
  { t: "fill", q: "Rewrite: \"Lan is taller than Mai.\" → Mai isn't as ___ as Lan.", a: ["tall"], e: "not as + adj + as." },
  { t: "fill", q: "Find the mistake: \"This is the most good café in town.\" → correct word(s):", a: ["best"], e: "good → best." },
  { t: "fill", q: "Rewrite: \"The box is too heavy for me to carry.\" → I'm not strong ___ to carry the box.", a: ["enough"], e: "adj + enough + to V." },
  { t: "mc", q: "Review: \"The new phone is ___ the old one. I really recommend it.\"", o: ["much better than", "more better than", "the best than", "as better as"], a: 0, e: "much + comparative + than." },
  { t: "fill", q: "Rewrite: \"I have never seen such a beautiful beach.\" → It's the ___ beautiful beach I have ever seen.", a: ["most"], e: "the most + adj + I have ever seen." },
  { t: "mc", q: "Which sentence is correct?", o: ["The test was too easy that everyone passed.", "The test was easy enough for everyone to pass.", "The test was enough easy for everyone.", "The test was very easy to everyone pass."], a: 1, e: "adj + enough + for sb + to V." }
 ],
 g7: [
  { t: "fill", q: "Rewrite: \"It isn't necessary to bring food. Lunch is provided.\" → You don't ___ to bring food.", a: ["have", "need"], e: "don't have to / don't need to = không cần." },
  { t: "fill", q: "Rewrite: \"Smoking is not allowed here.\" → You ___ smoke here.", a: ["mustn't", "must not", "can't", "cannot"], e: "Cấm → mustn't / can't." },
  { t: "mc", q: "Notice in a library: \"Students ___ return books within two weeks.\"", o: ["must", "should to", "can't", "don't have to"], a: 0, e: "Quy định → must." },
  { t: "fill", q: "Find the mistake: \"You should to see a doctor.\" → correct form:", a: ["should see"], e: "should + V nguyên mẫu (không to)." },
  { t: "fill", q: "Rewrite: \"Why don't you join the drama club?\" → You ___ join the drama club.", a: ["should", "could"], e: "Lời khuyên → should." },
  { t: "mc", q: "\"I ___ ride a bike when I was six, but now I can't remember how!\"", o: ["can", "could", "must", "should"], a: 1, e: "Khả năng trong quá khứ → could." }
 ],
 g8: [
  { t: "fill", q: "Rewrite: \"I'm sure he is at home. The lights are on.\" → He ___ be at home.", a: ["must"], e: "Chắc chắn đúng → must." },
  { t: "fill", q: "Rewrite: \"I'm sure that isn't Linh. She's in Japan.\" → That ___ be Linh.", a: ["can't", "cannot"], e: "Chắc chắn không → can't." },
  { t: "fill", q: "Rewrite: \"Perhaps it will rain later.\" → It ___ rain later.", a: ["might", "may", "could"], e: "Có thể → might/may." },
  { t: "mc", q: "A: \"Where's Nam?\" B: \"I'm not sure. He ___ be in the library.\"", o: ["must", "might", "can't", "has to"], a: 1, e: "Không chắc → might." },
  { t: "mc", q: "\"You've been travelling all day. You ___ be exhausted!\"", o: ["can't", "must", "mustn't", "might not"], a: 1, e: "Suy luận chắc chắn → must." }
 ],
 g9: [
  { t: "fill", q: "Rewrite: \"I don't have enough money, so I can't buy it.\" → If I ___ enough money, I could buy it.", a: ["had"], e: "Loại 2: If + past." },
  { t: "fill", q: "Rewrite: \"Hurry up or you'll miss the bus.\" → If you ___ hurry up, you'll miss the bus.", a: ["don't", "do not"], e: "Loại 1 phủ định." },
  { t: "fill", q: "Rewrite: \"You won't pass unless you study.\" → You won't pass if you ___ study.", a: ["don't", "do not"], e: "unless = if ... not." },
  { t: "fill", q: "Find the mistake: \"If it will rain tomorrow, we will stay home.\" → correct verb:", a: ["rains"], e: "Mệnh đề if loại 1 dùng hiện tại." },
  { t: "mc", q: "Advice email: \"If I ___ you, I'd take the job in Da Nang.\"", o: ["am", "was being", "were", "will be"], a: 2, e: "If I were you = lời khuyên." },
  { t: "mc", q: "Which sentence is correct?", o: ["If I would have time, I would help you.", "If I had time, I would help you.", "If I have time, I would help you.", "If I had time, I will help you."], a: 1, e: "Loại 2: If + past, would + V." }
 ],
 g10: [
  { t: "fill", q: "Rewrite: \"Someone stole my bike last night.\" → My bike ___ stolen last night.", a: ["was"], e: "Quá khứ bị động: was + V3." },
  { t: "fill", q: "Rewrite: \"They speak French in Quebec.\" → French ___ spoken in Quebec.", a: ["is"], e: "Hiện tại bị động: is + V3." },
  { t: "fill", q: "Find the mistake: \"The new library was build in 2020.\" → correct word:", a: ["built"], e: "was + V3 (built)." },
  { t: "fill", q: "Rewrite: \"They will announce the results tomorrow.\" → The results will ___ announced tomorrow.", a: ["be"], e: "will be + V3." },
  { t: "mc", q: "Notice: \"Bags ___ in the lockers before entering the exam room.\"", o: ["must leave", "must be left", "must left", "must leaving"], a: 1, e: "modal + be + V3." },
  { t: "fill", q: "Rewrite: \"Someone has repaired the lift.\" → The lift has ___ repaired.", a: ["been"], e: "has been + V3." }
 ],
 g11: [
  { t: "fill", q: "Combine: \"I met a girl. Her father is a famous chef.\" → I met a girl ___ father is a famous chef.", a: ["whose"], e: "Sở hữu → whose." },
  { t: "fill", q: "Combine: \"That's the hotel. We stayed there last year.\" → That's the hotel ___ we stayed last year.", a: ["where"], e: "Nơi chốn → where." },
  { t: "fill", q: "Find the mistake: \"The man which lives next door is a doctor.\" → correct word:", a: ["who", "that"], e: "Người → who/that." },
  { t: "mc", q: "Article: \"Hoi An, ___ is in central Vietnam, is famous for its lanterns.\"", o: ["that", "which", "where", "who"], a: 1, e: "Mệnh đề có dấu phẩy, chỉ vật → which (không dùng that)." },
  { t: "mc", q: "Which sentence is correct?", o: ["The book that I bought it is great.", "The book I bought is great.", "The book what I bought is great.", "The book who I bought is great."], a: 1, e: "Có thể bỏ that khi là tân ngữ; không lặp 'it'." }
 ],
 g12: [
  { t: "fill", q: "Find the mistake: \"I'm looking forward to see you next week.\" → correct form:", a: ["seeing"], e: "look forward to + V-ing." },
  { t: "fill", q: "Rewrite: \"Let's go to the beach,\" she said. → She suggested ___ to the beach.", a: ["going"], e: "suggest + V-ing." },
  { t: "mc", q: "Email: \"I've decided ___ a part-time job this summer.\"", o: ["getting", "to get", "get", "to getting"], a: 1, e: "decide + to V." },
  { t: "fill", q: "Rewrite: \"I don't like waiting for buses.\" → I can't stand ___ for buses.", a: ["waiting"], e: "can't stand + V-ing." },
  { t: "mc", q: "\"Sorry I'm late. I stopped ___ some flowers for you.\"", o: ["buying", "to buy", "buy", "bought"], a: 1, e: "stop to do = dừng lại để làm." },
  { t: "fill", q: "Find the mistake: \"She is good at draw animals.\" → correct form:", a: ["drawing"], e: "Sau giới từ → V-ing." }
 ],
 g13: [
  { t: "fill", q: "Report: \"I'm tired,\" said Mai. → Mai said that she ___ tired.", a: ["was"], e: "Lùi thì: am → was." },
  { t: "fill", q: "Report: \"Where do you live?\" he asked me. → He asked me where I ___.", a: ["lived"], e: "Không đảo ngữ, lùi thì." },
  { t: "fill", q: "Report: \"Don't be late,\" the teacher told us. → The teacher told us ___ be late.", a: ["not to"], e: "tell sb not to do." },
  { t: "fill", q: "Find the mistake: \"She said me that she was busy.\" → correct verb:", a: ["told"], e: "tell + người; say (to sb)." },
  { t: "mc", q: "\"Can you help me?\" she asked. → She asked ___ help her.", o: ["if I could", "could I", "that I can", "me can I"], a: 0, e: "Câu Yes/No gián tiếp: if + S + V." }
 ],
 g14: [
  { t: "fill", q: "Find the mistake: \"Can you give me some informations about the course?\" → correct word:", a: ["information"], e: "information không đếm được, không thêm -s." },
  { t: "mc", q: "\"Hurry up! We don't have ___ time.\"", o: ["many", "much", "a few", "few"], a: 1, e: "time (không đếm được) → much." },
  { t: "fill", q: "Find the mistake: \"She is a university student and she wants to be an teacher.\" → correct article:", a: ["a"], e: "teacher bắt đầu bằng phụ âm → a." },
  { t: "mc", q: "Email: \"I've got ___ good news: I passed my driving test!\"", o: ["a", "some", "many", "a few"], a: 1, e: "news không đếm được → some (không dùng a)." },
  { t: "fill", q: "Rewrite: \"There isn't much milk left.\" → There's only a ___ milk left.", a: ["little"], e: "a little + không đếm được." }
 ],
 g15: [
  { t: "fill", q: "Find the mistake: \"I'm interested on learning Korean.\" → correct preposition:", a: ["in"], e: "interested in." },
  { t: "fill", q: "Find the mistake: \"We arrived to Hanoi at midnight.\" → correct preposition:", a: ["in"], e: "arrive in + thành phố, arrive at + địa điểm nhỏ." },
  { t: "mc", q: "Notice: \"The shop is closed ___ Sunday afternoons.\"", o: ["in", "on", "at", "by"], a: 1, e: "on + ngày (kể cả Sunday afternoon)." },
  { t: "fill", q: "Find the mistake: \"This bag belongs for my sister.\" → correct preposition:", a: ["to"], e: "belong to." },
  { t: "mc", q: "\"Thanks ___ inviting me to your party!\"", o: ["to", "for", "about", "with"], a: 1, e: "thanks for + V-ing." }
 ],
 g16: [
  { t: "fill", q: "Rewrite: \"Although it was raining, we played football.\" → Despite ___ rain, we played football.", a: ["the"], e: "Despite + danh từ (the rain)." },
  { t: "fill", q: "Rewrite: \"I stayed at home because I was ill.\" → I stayed at home because ___ my illness.", a: ["of"], e: "because of + danh từ." },
  { t: "mc", q: "Article: \"Living in a city is exciting. ___, it can be very noisy.\"", o: ["Although", "However", "Despite", "Because"], a: 1, e: "However + dấu phẩy, nối 2 câu đối lập." },
  { t: "fill", q: "Find the mistake: \"Despite it was cold, she went swimming.\" → correct linking word:", a: ["although", "even though", "though"], e: "Trước mệnh đề dùng although." },
  { t: "mc", q: "\"I saved money every month ___ I could buy a new laptop.\"", o: ["so that", "because", "although", "however"], a: 0, e: "so that = để (mục đích)." }
 ],
 g17: [
  { t: "fill", q: "Rewrite: \"The match was cancelled because of the rain.\" → The match was called ___ because of the rain.", a: ["off"], e: "call off = huỷ." },
  { t: "fill", q: "Rewrite: \"Please continue with your work.\" → Please carry ___ with your work.", a: ["on"], e: "carry on = tiếp tục." },
  { t: "mc", q: "Message: \"We've ___ milk. Can you get some on your way home?\"", o: ["run out of", "run away from", "given up", "put off"], a: 0, e: "run out of = hết." },
  { t: "fill", q: "Rewrite: \"I discovered the truth yesterday.\" → I found ___ the truth yesterday.", a: ["out"], e: "find out = phát hiện." },
  { t: "mc", q: "\"My car ___ on the motorway, so I was late.\"", o: ["broke down", "broke up", "turned down", "set off"], a: 0, e: "break down = hỏng (xe)." }
 ],
 g18: [
  { t: "fill", q: "Find the mistake: \"I am waiting here since 9 o'clock.\" → correct verb phrase:", a: ["have been waiting"], e: "Kéo dài từ quá khứ đến giờ → present perfect continuous." },
  { t: "mc", q: "\"Your hands are dirty. What ___?\"", o: ["did you do", "have you been doing", "are you doing", "do you do"], a: 1, e: "Kết quả còn thấy được → present perfect continuous." },
  { t: "fill", q: "Rewrite: \"I started reading this book two hours ago and I'm still reading.\" → I have been ___ this book for two hours.", a: ["reading"], e: "have been + V-ing + for." }
 ],
 g19: [
  { t: "fill", q: "Find the mistake: \"I was very boring during the long flight.\" → correct word:", a: ["bored"], e: "Cảm xúc của người → bored." },
  { t: "fill", q: "Find the mistake: \"She sings very good.\" → correct word:", a: ["well"], e: "Bổ nghĩa động từ → well." },
  { t: "mc", q: "Review: \"The ending was really ___. I didn't expect it at all!\"", o: ["surprised", "surprising", "surprise", "surprisingly"], a: 1, e: "Cái kết gây bất ngờ → -ing." },
  { t: "fill", q: "Rewrite: \"He is a slow driver.\" → He drives ___.", a: ["slowly"], e: "Trạng từ bổ nghĩa drive." }
 ],
 g20: [
  { t: "fill", q: "Rewrite: \"The film was so good that I watched it twice.\" → It was ___ a good film that I watched it twice.", a: ["such"], e: "such a + adj + noun." },
  { t: "fill", q: "Rewrite: \"It was such a hot day that we stayed inside.\" → The day was ___ hot that we stayed inside.", a: ["so"], e: "so + adj." },
  { t: "mc", q: "\"There were ___ people at the concert that we couldn't see the stage.\"", o: ["such many", "so many", "so much", "such much"], a: 1, e: "so many + danh từ đếm được." }
 ],
 g21: [
  { t: "fill", q: "Make it polite: \"Where is the post office?\" → Could you tell me where the post office ___?", a: ["is"], e: "Câu hỏi gián tiếp: S + V." },
  { t: "fill", q: "Make it polite: \"Does this bus go to the airport?\" → Do you know ___ this bus goes to the airport?", a: ["if", "whether"], e: "Yes/No gián tiếp → if/whether." },
  { t: "mc", q: "\"You haven't seen my keys, ___?\"", o: ["haven't you", "have you", "did you", "don't you"], a: 1, e: "Phủ định → đuôi khẳng định." }
 ],
 g22: [
  { t: "fill", q: "Rewrite: \"I'm sorry I can't speak Japanese.\" → I wish I ___ speak Japanese.", a: ["could"], e: "wish + could." },
  { t: "fill", q: "Rewrite: \"I regret not studying harder.\" → I wish I ___ studied harder.", a: ["had"], e: "Hối tiếc quá khứ → had + V3." },
  { t: "fill", q: "Rewrite: \"It's a pity I don't live near the beach.\" → I wish I ___ near the beach.", a: ["lived"], e: "wish + past simple." }
 ],
 g23: [
  { t: "fill", q: "Rewrite: \"A mechanic is repairing my car.\" → I'm having my car ___.", a: ["repaired"], e: "have + vật + V3." },
  { t: "fill", q: "Rewrite: \"The hairdresser cut my hair yesterday.\" → I had my hair ___ yesterday.", a: ["cut"], e: "cut → cut." },
  { t: "mc", q: "\"Your photos look amazing! Where did you ___ them printed?\"", o: ["have", "make", "do", "take"], a: 0, e: "have something done." }
 ],
 g24: [
  { t: "fill", q: "Rewrite: \"Tom doesn't eat meat. Ben doesn't eat meat.\" → ___ Tom nor Ben eats meat.", a: ["neither"], e: "neither ... nor." },
  { t: "mc", q: "A: \"I can't swim.\" B: \"___. Let's take lessons together!\"", o: ["Me too", "Neither can I", "So can I", "Me either can"], a: 1, e: "Đồng ý câu phủ định với can → Neither can I." },
  { t: "fill", q: "Find the mistake: \"Every students have a locker.\" → correct noun:", a: ["student"], e: "Every + danh từ số ít (Every student has...)." }
 ],
 g25: [
  { t: "fill", q: "Find the mistake: \"Help yourselves to some cake, Lan!\" (nói với 1 người) → correct word:", a: ["yourself"], e: "Một người → yourself." },
  { t: "mc", q: "\"Lan and her sister always help ___ with homework.\"", o: ["themselves", "each other", "herself", "them"], a: 1, e: "Giúp nhau → each other." },
  { t: "fill", q: "Rewrite: \"He lives alone.\" → He lives by ___.", a: ["himself"], e: "by himself = một mình." }
 ]
};
