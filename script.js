const $  = s => document.querySelector(s);        // $("#id")      -> one element
const $$ = s => [...document.querySelectorAll(s)]; // $$(".class") -> list of elements

const mod     = (i, n) => (i + n) % n;                    // wraps numbers: mod(-1, 4) = 3
const clamp01 = x => Math.max(0, Math.min(1, x));         // keeps a number between 0 and 1

// Random order (Fisher-Yates). Returns a NEW array.
function shuffled(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Saves small things (feedback, wall posts, language) in the browser.
// try/catch because some browsers/editors block storage.
const store = {
  get(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v === null ? fallback : JSON.parse(v);
    } catch (e) { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  }
};


/* =====================================================================
   [2] LANGUAGE  (English = "en", Tagalog = "tl")
   - To change a word on the website, edit it here.
   - In index.html, text with data-i="key" is replaced with UI[lang][key].
   - {n}, {field}, ... are placeholders filled in by t("key", { n: 3 }).
   ===================================================================== */

const UI = {
  en: {
    // menu bar
    home: "HOME", about: "ABOUT", contact: "CONTACT",
    searchPh: "Search a field…",
    searchErr: "No field found. Try Science, Leadership, Arts or Technology.",
    language: "LANGUAGE", games: "GAMES",
    gJigsaw: "JIGSAW PUZZLE", gStory: "SHARE YOUR STORY", gBuster: "BIAS BUSTER",

    // start + landing
    start: "START", welcome: "WELCOME.", to: "to",

    // HER IN
    herA: "HER", herB: "IN...", hint: "Click a field to open its page",

    // quotes + myth vs fact
    quotesT: "QUOTE WORTH TO SHARE", mythT: "Myth vs. Fact",
    MYTH: "MYTH", FACT: "FACT",
    clickFact: "Click to reveal the fact", clickMyth: "Click to see the myth",

    // about / creators / contact
    aboutT: "ABOUT",
    aboutP1: "HERizon is a space that celebrates women across science, leadership, the arts, and technology. Each field page introduces the women shaping it and the numbers behind their work.",
    aboutP2: "Women have always been part of these fields, yet they are still underrepresented: about a third of the world's researchers are women, and fewer than three in ten parliament seats are held by women. We built HERizon to make these gaps visible, and to show that behind every number are real people and real stories.",
    aboutP3: "The name says it all. HERizon joins \"her\" and \"horizon\": the idea that a woman's future should have no limit in sight. Every section of the website is built around that idea, from the stories of women who broke through, to the facts that challenge the myths holding others back.",
    aboutP4: "We also share quotes worth passing on, and we take on common myths with plain facts, so that the next person can see a path that looks like theirs.",
    aboutP5: "Beyond reading, you can take part. Piece together a jigsaw of women in their fields, test your instincts in Bias Buster, and leave a story, a nomination, or an encouraging note on the Digital Freedom Wall. Every contribution helps make the space more welcoming for the next visitor.",
    aboutP6: "We want HERizon to be easy for everyone to use. The site is available in English and Tagalog, works on phones and computers, and uses clear text and simple navigation so that students, teachers, and families can all explore it comfortably.",
    aboutP7: "Our mission is simple: to inspire girls and women to dream without limits, and to help everyone question the stereotypes that tell them what they can or cannot be.",
    aboutP8: "This project was built by a team of students as part of our research. Use the arrows to explore a field, flip the cards to check a myth, and come back whenever you need a reminder of what is possible.",
    creatorsT: "THE CREATORS OF",
    contactT: "CONTACT US",
    contactP: "Questions, ideas, or a story to share? Email us at:",
    sendMail: "SEND AN EMAIL", copy: "COPY EMAIL",
    copied: "Email address copied!", copyFail: "Could not copy. Please select the address above and copy it.",

    // footer
    explore: "Explore HERizon", feedback: "Feedback",
    rights: "© 2026 HERizon. All Rights Reserved.",

    // field page
    back: "← Back to HER IN...", backHome: "← Back to home", others: "Explore other fields",
    women: "Women", men: "Men", source: "Source",
    pieAria: "Pie chart: {w}% women, {m}% men",

    // jigsaw
    pzT: "JIGSAW PUZZLE",
    pzHelp: "Click a piece, then click another piece to swap them. Rebuild the picture of a woman in {field}.",
    pzNext: "NEXT", pzShuffle: "SHUFFLE",
    pzMoves: "Moves: {n}",
    pzSolved: "Solved in {n} moves! Press NEXT for a new picture.",
    pzCap: "Complete the picture: Women in {field}",

    // share your story
    stT: "SHARE YOUR STORY", stSub: "Digital Freedom Wall",
    stHelp: "Share your own story, nominate a woman you know in a male-dominated role, or leave an encouraging note.",
    lblType: "What do you want to post?",
    tStory: "My story", tNom: "Nominate a woman", tNote: "Encouraging note",
    lblNom: "Who are you nominating?", lblNomField: "Her field",
    fOther: "Other", lblName: "Your name (optional)", lblMsg: "Your message",
    post: "POST TO THE WALL", posted: "Posted! Thank you for sharing.",
    all: "ALL", anon: "Anonymous", nomBy: "Nominated by", nomFor: "Nominee",
    wallNote: "Posts are saved in this browser only (demo). Please keep every post kind and respectful.",
    empty: "No posts yet.", teamTag: "HERizon Team", del: "Delete",

    // bias buster
    bbT: "BIAS BUSTER",
    bbHelp: "Drag the card: LEFT = Myth / Stereotype, RIGHT = Fact / Reality. You have 60 seconds!",
    bbStart: "START", bbMythBtn: "← MYTH", bbFactBtn: "FACT →",
    bbTime: "Time: {n}s", bbScore: "Score: {n}",
    bbRight: "Correct!", bbWrong: "Not quite.", bbIs: "It is a {x}.",
    bbEndTime: "Time's up!", bbEndAll: "All done!",
    bbResult: "You scored {s} out of {n}.",
    bbReview: "Review these:", bbAgain: "PLAY AGAIN",

    // feedback
    fbTitle: "How satisfied are you with HERizon?",
    fb1: "Very unsatisfied", fb2: "Unsatisfied", fb3: "Neutral", fb4: "Satisfied", fb5: "Very satisfied",
    fbPh: "Leave a comment (optional)", fbSend: "SUBMIT",
    fbPick: "Please choose a star rating first.", fbThanks: "Thank you for your feedback!",
    fbShowT: "WHAT VISITORS SAY", fbAnon: "Visitor"
  },

  tl: {
    home: "HOME", about: "TUNGKOL", contact: "CONTACT",
    searchPh: "Maghanap ng larangan…",
    searchErr: "Walang nahanap. Subukan ang Agham, Pamumuno, Sining o Teknolohiya.",
    language: "WIKA", games: "MGA LARO",
    gJigsaw: "JIGSAW PUZZLE", gStory: "IBAHAGI ANG KUWENTO MO", gBuster: "BIAS BUSTER",

    start: "SIMULAN", welcome: "MALIGAYANG PAGDATING.", to: "sa",

    herA: "SIYA", herB: "SA...", hint: "Pindutin ang larangan para buksan ang pahina nito",

    quotesT: "MGA SIPING DAPAT IBAHAGI", mythT: "Mito vs. Katotohanan",
    MYTH: "MITO", FACT: "KATOTOHANAN",
    clickFact: "Pindutin para makita ang katotohanan", clickMyth: "Pindutin para makita ang mito",

    aboutT: "TUNGKOL SA",
    aboutP1: "Ang HERizon ay espasyong nagdiriwang sa mga babae sa agham, pamumuno, sining, at teknolohiya. Ipinakikilala ng bawat pahina ng larangan ang mga babaeng humuhubog dito at ang mga numero sa likod ng kanilang gawa.",
    aboutP2: "Palaging bahagi ang mga babae ng mga larangang ito, ngunit kulang pa rin ang kanilang bilang: halos isa sa tatlong mananaliksik sa mundo ay babae, at wala pang tatlo sa bawat sampung upuan sa parlamento ang hawak ng mga babae. Itinayo namin ang HERizon para gawing nakikita ang mga puwang na ito, at ipakitang sa likod ng bawat numero ay may mga tunay na tao at tunay na kuwento.",
    aboutP3: "Nasa pangalan na ang lahat. Pinagsasama ng HERizon ang \"her\" at \"horizon\": ang ideyang walang hangganang natatanaw sa kinabukasan ng isang babae. Nakabatay sa ideyang iyon ang bawat bahagi ng website, mula sa mga kuwento ng mga babaeng nagtagumpay, hanggang sa mga katotohanang sumasagot sa mga mitong pumipigil sa iba.",
    aboutP4: "Nagbabahagi rin kami ng mga siping dapat ipasa, at sinasagot namin ang mga karaniwang mito ng malilinaw na katotohanan, para makita ng susunod na tao ang landas na kahawig ng sa kanya.",
    aboutP5: "Higit pa sa pagbabasa, maaari kang makilahok. Buuin ang jigsaw ng mga babae sa kani-kanilang larangan, subukin ang iyong pakiramdam sa Bias Buster, at mag-iwan ng kuwento, nominasyon, o nakapagpapalakas na mensahe sa Digital Freedom Wall. Ang bawat ambag ay nakatutulong para maging mas malugod ang espasyong ito sa susunod na bisita.",
    aboutP6: "Gusto naming madaling gamitin ng lahat ang HERizon. Makukuha ang site sa Ingles at Tagalog, gumagana sa telepono at kompyuter, at gumagamit ng malinaw na teksto at simpleng nabigasyon para makapag-explore nang maayos ang mga estudyante, guro, at pamilya.",
    aboutP7: "Simple ang aming misyon: magbigay-inspirasyon sa mga babae at batang babae na mangarap nang walang hangganan, at tulungan ang lahat na kuwestiyunin ang mga stereotype na nagsasabi kung ano ang puwede o hindi nila maging.",
    aboutP8: "Ang proyektong ito ay gawa ng isang pangkat ng mga estudyante bilang bahagi ng aming pananaliksik. Gamitin ang mga arrow para tuklasin ang isang larangan, baliktarin ang mga card para suriin ang mito, at bumalik anumang oras na kailangan mo ng paalala kung ano ang posible.",
    creatorsT: "ANG MGA LUMIKHA NG",
    contactT: "MAKIPAG-UGNAYAN",
    contactP: "May tanong, ideya, o kuwentong ibabahagi? Mag-email sa:",
    sendMail: "MAG-EMAIL", copy: "KOPYAHIN ANG EMAIL",
    copied: "Nakopya na ang email address!", copyFail: "Hindi makopya. Piliin ang address sa itaas at kopyahin ito.",

    explore: "Tuklasin ang HERizon", feedback: "Feedback",
    rights: "© 2026 HERizon. Lahat ng karapatan ay nakalaan.",

    back: "← Bumalik sa SIYA SA...", backHome: "← Bumalik sa home", others: "Tuklasin ang iba pang larangan",
    women: "Babae", men: "Lalaki", source: "Pinagmulan",
    pieAria: "Pie chart: {w}% babae, {m}% lalaki",

    pzT: "JIGSAW PUZZLE",
    pzHelp: "Pindutin ang isang piraso, tapos pindutin ang isa pa para magpalit sila. Buuin ang larawan ng isang babae sa {field}.",
    pzNext: "SUSUNOD", pzShuffle: "HALUIN",
    pzMoves: "Galaw: {n}",
    pzSolved: "Tapos sa {n} galaw! Pindutin ang SUSUNOD para sa bagong larawan.",
    pzCap: "Kumpletuhin ang larawan: Mga Babae sa {field}",

    stT: "IBAHAGI ANG KUWENTO MO", stSub: "Digital Freedom Wall",
    stHelp: "Ibahagi ang sarili mong kuwento, magnomina ng babaeng kilala mo na nasa trabahong dominado ng lalaki, o mag-iwan ng nakakapagpalakas ng loob na tala.",
    lblType: "Ano ang gusto mong i-post?",
    tStory: "Aking kuwento", tNom: "Magnomina ng babae", tNote: "Nakakapagpalakas na tala",
    lblNom: "Sino ang ninonomina mo?", lblNomField: "Kanyang larangan",
    fOther: "Iba pa", lblName: "Pangalan mo (opsyonal)", lblMsg: "Mensahe mo",
    post: "I-POST SA WALL", posted: "Naipost na! Salamat sa pagbabahagi.",
    all: "LAHAT", anon: "Hindi nagpakilala", nomBy: "Nominado ni", nomFor: "Nominado",
    wallNote: "Nase-save lang ang mga post sa browser na ito (demo). Panatilihing magalang at mabait ang bawat post.",
    empty: "Wala pang post.", teamTag: "Pangkat HERizon", del: "Burahin",

    bbT: "BIAS BUSTER",
    bbHelp: "I-drag ang card: KALIWA = Mito / Stereotype, KANAN = Katotohanan. May 60 segundo ka!",
    bbStart: "SIMULAN", bbMythBtn: "← MITO", bbFactBtn: "KATOTOHANAN →",
    bbTime: "Oras: {n}s", bbScore: "Puntos: {n}",
    bbRight: "Tama!", bbWrong: "Hindi tama.", bbIs: "Ito ay {x}.",
    bbEndTime: "Ubos na ang oras!", bbEndAll: "Tapos na!",
    bbResult: "Nakakuha ka ng {s} sa {n}.",
    bbReview: "Balikan ang mga ito:", bbAgain: "LARUIN MULI",

    fbTitle: "Gaano ka nasiyahan sa HERizon?",
    fb1: "Lubhang hindi nasiyahan", fb2: "Hindi nasiyahan", fb3: "Katamtaman", fb4: "Nasiyahan", fb5: "Lubhang nasiyahan",
    fbPh: "Mag-iwan ng komento (opsyonal)", fbSend: "ISUMITE",
    fbPick: "Pumili muna ng bituin.", fbThanks: "Salamat sa iyong feedback!",
    fbShowT: "SABI NG MGA BISITA", fbAnon: "Bisita"
  }
};

let lang = store.get("herizon-lang", "en");          // current language

// t("key") gives the text in the current language. t("key", {n: 3}) fills {n}.
function t(key, vars = {}) {
  let s = (UI[lang] && UI[lang][key]) ?? UI.en[key] ?? key;
  for (const k in vars) s = s.replaceAll(`{${k}}`, vars[k]);
  return s;
}

// Writes the right-language text into every element that has data-i / data-i-ph.
function applyStaticText() {
  document.documentElement.lang = lang;
  $$("[data-i]").forEach(el => (el.textContent = t(el.dataset.i)));
  $$("[data-i-ph]").forEach(el => (el.placeholder = t(el.dataset.iPh)));
  $$(".langtoggle button").forEach(b => {
    b.setAttribute("aria-pressed", b.dataset.lang === lang);
    b.classList.toggle("on", b.dataset.lang === lang);
  });
}

// Called when the user presses EN / TL in the menu.
function setLang(next) {
  lang = next;
  store.set("herizon-lang", lang);
  applyStaticText();

  // re-draw everything that is built by JavaScript
  renderQuotes();  renderTeam();   renderFeedbackList();   renderFieldList();
  updateFieldBtn(); refreshCards();
  if (currentView === "fieldView") renderField(fi);
  pzText(); wallText(); bbText(); fbText();
}


/* =====================================================================
   [3] CONTENT  (edit the words, numbers and sources here)
   - n / tlName .. name of the field (English / Tagalog)
   - p ........... % of WOMEN (drives the pie chart)
   - src / url ... where the number comes from
   - en / tl ..... the text in each language
   ===================================================================== */

const fields = [
  /* ---------------------------- SCIENCE ---------------------------- */
  {
    n: "Science", tlName: "Agham", p: 33,
    src: "UNESCO, Call to Action to Close the Gender Gap in Science",
    url: "https://www.unesco.org/en/science-technology-and-innovation/cta",
    en: {
      intro: "Women in science have mapped genomes, tracked storms from space, and found new treatments. Meet the researchers who followed one question until it became a discovery.",
      h: "Who is in the lab?",
      info: "UNESCO estimates that about one in three researchers worldwide is a woman.",
      q: "Curiosity belongs to everyone.",
      story: `Science did not start out welcoming women. For centuries, universities and laboratories kept their doors closed, and the women who got in often worked with little credit. Marie Curie, working beside her husband Pierre, became the first woman to win a Nobel Prize, and the first person to win in two sciences: physics in 1903 and chemistry in 1911. Rosalind Franklin's X-ray images of DNA were key evidence for its double helix, but she died in 1958, and the 1962 Nobel Prize for the discovery went to three men. In 2020, Jennifer Doudna and Emmanuelle Charpentier shared the Nobel Prize in Chemistry for CRISPR gene editing.

In the Philippines, Dr. Fe del Mundo graduated first in her class at the UP College of Medicine in 1933, founded the Children's Medical Center in 1957, designed a bamboo incubator for communities without electricity, and in 1980 became the first Filipino woman named National Scientist. Chemist Maria Orosa developed banana ketchup and Soyalac, a soybean drink, and smuggled food to prisoners during the war. Their lesson: keep asking questions, even when no one has made room for you yet.

Your first step: pick one question you cannot stop thinking about. Join a science club or fair, or ask a teacher to connect you with a researcher you can talk to.`
    },
    tl: {
      intro: "Nag-map ng genome ang mga babae sa agham, nagmasid ng bagyo mula sa kalawakan, at nakatuklas ng mga bagong lunas. Kilalanin ang mga mananaliksik na sinundan ang isang tanong hanggang maging tuklas.",
      h: "Sino ang nasa laboratoryo?",
      info: "Tinatayang isa sa bawat tatlong mananaliksik sa buong mundo ay babae, ayon sa UNESCO.",
      q: "Ang kuryosidad ay para sa lahat.",
      story: `Hindi agad tinanggap ang mga babae sa agham. Sa loob ng maraming siglo, sarado ang mga pinto ng unibersidad at laboratoryo, at ang mga babaeng nakapasok ay madalas na halos walang kredito. Si Marie Curie, kasama ang asawang si Pierre, ang unang babaeng nanalo ng Nobel Prize, at ang unang taong nanalo sa dalawang agham: pisika noong 1903 at kimika noong 1911. Ang mga X-ray na larawan ni Rosalind Franklin sa DNA ay mahalagang ebidensiya ng double helix nito, ngunit pumanaw siya noong 1958, at ang Nobel Prize noong 1962 para sa tuklas ay napunta sa tatlong lalaki. Noong 2020, pinagsaluhan nina Jennifer Doudna at Emmanuelle Charpentier ang Nobel Prize sa Kimika para sa CRISPR gene editing.

Sa Pilipinas, nagtapos si Dr. Fe del Mundo nang una sa kanyang klase sa UP College of Medicine noong 1933, itinatag ang Children's Medical Center noong 1957, nagdisenyo ng bamboo incubator para sa mga komunidad na walang kuryente, at noong 1980 ay naging unang Pilipinang tinanghal na National Scientist. Si Maria Orosa, isang chemist, ay nakabuo ng banana ketchup at Soyalac, isang inuming soybean, at nagpuslit ng pagkain para sa mga bilanggo noong digmaan. Ang aral nila: patuloy na magtanong, kahit wala pang nagbibigay ng espasyo para sa iyo.

Unang hakbang: pumili ng isang tanong na hindi mo maalis sa isip. Sumali sa science club o fair, o magpatulong sa guro na ipakilala ka sa isang mananaliksik na makakausap mo.`
    }
  },

  /* --------------------------- LEADERSHIP --------------------------- */
  {
    n: "Leadership", tlName: "Pamumuno", p: 27.5,
    src: "Inter-Parliamentary Union, Women in Parliament 2025",
    url: "https://www.ipu.org/news/press-releases/2026-03/womens-representation-in-parliament-sees-sluggish-gains",
    en: {
      intro: "From classrooms to boardrooms to city halls, women lead by listening first and acting with purpose. Read how they got there and what they would tell their younger selves.",
      h: "Who is at the table?",
      info: "As of 1 January 2026, women held 27.5% of national parliamentary seats worldwide.",
      q: "Lead the way you are, not the way you are told.",
      story: `Women have always led, but formal power opened to them slowly. In 1960, Sirimavo Bandaranaike of Ceylon, now Sri Lanka, became the world's first woman prime minister. Wangari Maathai started the Green Belt Movement in 1977 by organizing rural women in Kenya to plant trees, and in 2004 she became the first African woman to win the Nobel Peace Prize.

In the Philippines, Corazon Aquino had left law school to raise her family and did not first want to run for office. After her husband, Benigno “Ninoy” Aquino Jr., was assassinated, the People Power movement urged her to challenge Ferdinand Marcos. She was sworn in on February 25, 1986, as the first woman president of the Philippines. Each of these leaders moved forward with the backing of a community or a movement. Their lesson: leadership starts with the problem in front of you, not with a title.

Your first step: run for a class or club officer, organize a small project at school, or volunteer for the job nobody wants. Then ask for feedback and do it again.`
    },
    tl: {
      intro: "Mula sa silid-aralan hanggang boardroom at city hall, namumuno ang mga babae sa pamamagitan ng pakikinig muna at may layuning pagkilos. Basahin kung paano sila nakarating doon at ano ang sasabihin nila sa mas bata nilang sarili.",
      h: "Sino ang nasa mesa?",
      info: "Noong 1 Enero 2026, 27.5% ng mga puwesto sa pambansang parlamento sa buong mundo ay hawak ng mga babae.",
      q: "Mamuno ka sa paraang ikaw ka, hindi sa paraang idinidikta sa iyo.",
      story: `Matagal nang namumuno ang mga babae, ngunit mabagal na nabuksan sa kanila ang pormal na kapangyarihan. Noong 1960, si Sirimavo Bandaranaike ng Ceylon, ngayon ay Sri Lanka, ang naging unang babaeng prime minister sa mundo. Sinimulan ni Wangari Maathai ang Green Belt Movement noong 1977 sa pag-oorganisa ng mga kababaihan sa kanayunan ng Kenya upang magtanim ng puno, at noong 2004 ay naging unang babaeng Aprikano na nanalo ng Nobel Peace Prize.

Sa Pilipinas, umalis si Corazon Aquino sa law school para magpalaki ng pamilya at noong una ay ayaw tumakbo sa puwesto. Matapos paslangin ang kanyang asawang si Benigno “Ninoy” Aquino Jr., hinikayat siya ng kilusang People Power na hamunin si Ferdinand Marcos. Nanumpa siya noong Pebrero 25, 1986 bilang unang babaeng pangulo ng Pilipinas. Bawat isa sa mga lider na ito ay sumulong dahil sa suporta ng komunidad o kilusan. Ang aral nila: nagsisimula ang pamumuno sa problemang nasa harap mo, hindi sa titulo.

Unang hakbang: tumakbo bilang opisyal ng klase o club, mag-organisa ng maliit na proyekto sa paaralan, o magboluntaryo sa trabahong ayaw ng iba. Pagkatapos, humingi ng puna at ulitin.`
    }
  },

  /* ------------------------------ ARTS ------------------------------ */
  {
    n: "Arts", tlName: "Sining", p: 47,
    src: "UNESCO, Gender & Creativity: Progress on the Precipice (2021)",
    url: "https://unesdoc.unesco.org/ark:/48223/pf0000375706",
    en: {
      intro: "Painters, writers, filmmakers, and musicians have always used their art to tell the stories others overlooked. Discover the women whose work changed how we see the world.",
      h: "Who is on the stage?",
      info: "Across 72 countries, women made up about 47% of cultural and creative workers (2017 data), yet in France only 9% of the 100 largest cultural enterprises were led by women (2020).",
      q: "Make the thing only you can make.",
      story: `Women have always made art, but being on the stage is not the same as being in charge of it. Painter Frida Kahlo turned her own pain, identity, and Mexican heritage into self-portraits that are still recognized around the world.

In the Philippines, Lucrecia Kasilag, born in San Fernando, La Union, trained in Western classical music and then brought Filipino instruments into the orchestra. She wrote more than 350 works, served as dean of the College of Music and Fine Arts at Philippine Women's University, became president of the Cultural Center of the Philippines, and was named National Artist for Music in 1989. As the figures above show, being present in the arts is not the same as leading it. Their lesson: make work that carries your own story, and build the room yourself if no one opens the door.

Your first step: make one small thing this week, such as a poem, a drawing, a short song, or a video, and share it with a teacher or a friend. Join a school choir, theater group, or art club to find people who will push your work.`
    },
    tl: {
      intro: "Matagal nang ginagamit ng mga pintor, manunulat, direktor, at musikero ang sining para ikuwento ang mga kuwentong hindi napapansin. Kilalanin ang mga babaeng ang gawa ay nagpabago sa pagtingin natin sa mundo.",
      h: "Sino ang nasa entablado?",
      info: "Sa 72 bansa, humigit-kumulang 47% ng mga manggagawa sa kultura at malikhaing sektor ay babae (datos ng 2017), ngunit sa France ay 9% lamang ng 100 pinakamalalaking negosyong pangkultura ang pinamumunuan ng babae (2020).",
      q: "Gawin mo ang bagay na ikaw lang ang makakagawa.",
      story: `Matagal nang gumagawa ng sining ang mga babae, ngunit magkaiba ang pagiging nasa entablado at ang pamumuno rito. Ginawang self-portrait ng pintor na si Frida Kahlo ang sarili niyang sakit, pagkakakilanlan, at lahing Mehikano, at kinikilala pa rin ang mga ito sa buong mundo.

Sa Pilipinas, si Lucrecia Kasilag, ipinanganak sa San Fernando, La Union, ay nag-aral ng klasikal na musikang Kanluranin at isinama ang mga instrumentong Pilipino sa orkestra. Sumulat siya ng mahigit 350 komposisyon, naging dekano ng College of Music and Fine Arts sa Philippine Women's University, naging pangulo ng Cultural Center of the Philippines, at tinanghal na National Artist for Music noong 1989. Gaya ng ipinapakita ng mga bilang sa itaas, magkaiba ang pagiging bahagi ng sining at ang pamumuno rito. Ang aral nila: gumawa ng akdang may dalang sarili mong kuwento, at ikaw na ang gumawa ng silid kung walang nagbubukas ng pinto.

Unang hakbang: gumawa ng isang maliit na bagay ngayong linggo, tulad ng tula, drowing, maikling awit, o video, at ibahagi ito sa guro o kaibigan. Sumali sa school choir, theater group, o art club para makahanap ng mga taong magtutulak sa iyong gawa.`
    }
  },

  /* --------------------------- TECHNOLOGY --------------------------- */
  {
    n: "Technology", tlName: "Teknolohiya", p: 22,
    src: "UNESCO, Changing the Equation: Securing STEM Futures for Women (2024)",
    url: "https://unesdoc.unesco.org/in/rest/annotationSVC/DownloadWatermarkedAttachment/attach_import_5a2ec4fa-e84e-4464-9584-9ef9fd157a9f",
    en: {
      intro: "Women wrote some of the first computer programs and continue to build the tools we use every day. Explore the engineers, designers, and founders shaping what comes next.",
      h: "Who is building it?",
      info: "In G20 countries, women earned about 35% of STEM degrees but held only 22% of STEM occupations (2021 data).",
      q: "Build the future you want to live in.",
      story: `Computing started with a woman's idea. In 1843, Ada Lovelace published notes on Charles Babbage's Analytical Engine that include what is often called the first computer program. In the 1940s, six women (Kay McNulty, Betty Jennings, Betty Snyder, Marlyn Wescoff, Fran Bilas, and Ruth Lichterman) programmed ENIAC, one of the first electronic computers. Grace Hopper built an early compiler and helped develop COBOL, a programming language for business. Margaret Hamilton led the team that wrote the onboard flight software for the Apollo moon missions.

Programming was often treated as clerical work, and many of these women were left out of the history books. Their lesson: build first, and let your work speak while you find your community.

Your first step: make something small, like a web page, a game, or a simple app. Join a coding club and ask a teacher or mentor to review your work. This website is built with the same tools: HTML, CSS, and JavaScript.`
    },
    tl: {
      intro: "Sumulat ang mga babae ng ilan sa mga unang programa sa kompyuter at patuloy silang bumubuo ng mga kasangkapang gamit natin araw-araw. Tuklasin ang mga inhinyero, designer, at founder na humuhubog sa susunod na mangyayari.",
      h: "Sino ang bumubuo nito?",
      info: "Sa mga bansang G20, humigit-kumulang 35% ng STEM degrees ay napunta sa mga babae, ngunit 22% lamang ng mga trabahong STEM ang hawak nila (datos ng 2021).",
      q: "Buuin mo ang kinabukasang gusto mong tirhan.",
      story: `Nagsimula ang kompyuting sa ideya ng isang babae. Noong 1843, inilathala ni Ada Lovelace ang kanyang mga tala sa Analytical Engine ni Charles Babbage na may kasamang tinatawag na unang programa sa kompyuter. Noong dekada 1940, anim na babae (sina Kay McNulty, Betty Jennings, Betty Snyder, Marlyn Wescoff, Fran Bilas, at Ruth Lichterman) ang nag-program sa ENIAC, isa sa mga unang elektronikong kompyuter. Bumuo si Grace Hopper ng maagang compiler at tumulong sa pagbuo ng COBOL, isang programming language para sa negosyo. Pinamunuan ni Margaret Hamilton ang pangkat na sumulat ng onboard flight software para sa mga misyon ng Apollo sa buwan.

Madalas ituring na clerical na trabaho ang programming, at marami sa mga babaeng ito ay hindi nabanggit sa mga aklat ng kasaysayan. Ang aral nila: gumawa ka muna, at hayaang magsalita ang iyong gawa habang hinahanap mo ang iyong komunidad.

Unang hakbang: gumawa ng maliit na bagay, tulad ng web page, laro, o simpleng app. Sumali sa coding club at magpasuri sa guro o mentor. Ginawa ang website na ito gamit ang parehong mga kasangkapan: HTML, CSS, at JavaScript.`
    }
  }
];

// helpers for fields
const slug  = f => f.n.toLowerCase();                       // "science" (used in the #link)
const fname = f => (lang === "tl" ? f.tlName : f.n);        // name in the current language

/* ------------------------------ QUOTES ------------------------------ */
const quotes = [
  { by: "Mary Anne Radmacher",
    en: "Courage doesn't always roar...",
    tl: "Ang tapang ay hindi laging umaatungal..." },
  { by: "Beyoncé",
    en: "Do not live someone else's life and someone else's idea of what womanhood is. Womanhood is you.",
    tl: "Huwag mong isabuhay ang buhay ng iba o ang ideya ng iba kung ano ang pagiging babae. Ang pagiging babae ay ikaw." },
  { by: "Serena Williams",
    en: "The success of every woman should be the inspiration to another...",
    tl: "Ang tagumpay ng bawat babae ay dapat maging inspirasyon sa iba..." }
];

/* ---------------------------- MYTH VS FACT ---------------------------- */
const myths = [
  {
    en: { m: "Women are not as capable as men in leadership positions.",
          f: "Women are equally capable of becoming effective leaders. Leadership skills depend on a person's abilities, experience, and determination, not gender." },
    tl: { m: "Hindi kasing-kakayahan ng mga lalaki ang mga babae sa mga posisyon ng pamumuno.",
          f: "Kayang maging epektibong lider ng mga babae, kapantay ng mga lalaki. Ang kasanayan sa pamumuno ay nakasalalay sa kakayahan, karanasan, at determinasyon ng tao, hindi sa kasarian." }
  },
  {
    en: { m: "Some careers are only meant for men.",
          f: "Women can pursue any career they are interested in, including engineering, technology, science, and construction." },
    tl: { m: "May mga karerang para lang sa mga lalaki.",
          f: "Maaaring ituloy ng mga babae ang anumang karerang gusto nila, kabilang ang inhenyeriya, teknolohiya, agham, at konstruksyon." }
  },
  {
    en: { m: "Women should always stay quiet and avoid expressing their opinions.",
          f: "Women have the right to speak up, share their ideas, and express their thoughts without being judged because of their gender." },
    tl: { m: "Dapat laging tahimik ang mga babae at iwasang magpahayag ng opinyon.",
          f: "May karapatan ang mga babae na magsalita, magbahagi ng ideya, at magpahayag ng saloobin nang hindi hinuhusgahan dahil sa kanilang kasarian." }
  },
  {
    en: { m: "Women cannot balance family responsibilities and careers.",
          f: "Women can build successful careers while managing family responsibilities. Support, equal opportunities, and shared responsibilities make a difference." },
    tl: { m: "Hindi kayang pagsabayin ng mga babae ang responsibilidad sa pamilya at karera.",
          f: "Kayang magtagumpay ng mga babae sa karera habang inaalagaan ang pamilya. Malaking tulong ang suporta, pantay na oportunidad, at pinagsasaluhang responsibilidad." }
  }
];

/* ------------------------------- CREATORS ------------------------------- */
const team = [
  { l: "Solomon",  f: "Rhianne A.",         r: "Project Coordinator" },
  { l: "Araiz",    f: "Jenny M.",           r: "Documentation" },
  { l: "Genoso",   f: "John Terrence R.",   r: "UI/UX" },
  { l: "Maranan",  f: "Jeanne D.",          r: "System Developer" },
  { l: "Manimtim", f: "Laiza T.",           r: "Tester" },
  { l: "Orias",    f: "Rihanna Nicole A.",  r: "UI/UX" },
  { l: "Rumal",    f: "Deaundre Marley T.", r: "Tester" },
  { l: "Ulac",     f: "Allen Jherster P.",  r: "System Developer" }
];

// Tagalog names for the roles (English roles are used as the keys)
const ROLE_TL = {
  "Project Coordinator": "Tagapag-ugnay ng Proyekto",
  "Documentation":       "Dokumentasyon",
  "UI/UX":               "UI/UX",
  "System Developer":    "Tagabuo ng Sistema",
  "Tester":              "Tagasubok"
};

/* --------------------- BIAS BUSTER CARDS ---------------------
   a = the right answer: "myth" or "fact"
   s = the statement shown on the card, why = short explanation   */
const statements = [
  { a: "fact", en: { s: "Marie Curie won Nobel Prizes in two different sciences.", why: "Physics in 1903 and chemistry in 1911." },
                tl: { s: "Si Marie Curie ay nanalo ng Nobel Prize sa dalawang magkaibang agham.", why: "Pisika noong 1903 at kimika noong 1911." } },

  { a: "myth", en: { s: "Girls are naturally worse at math than boys.", why: "Large studies find no innate gap. Differences follow encouragement and access." },
                tl: { s: "Likas na mas mahina ang mga babae sa math kaysa sa mga lalaki.", why: "Walang likas na agwat ayon sa malalaking pag-aaral. Sumusunod ang pagkakaiba sa paghikayat at oportunidad." } },

  { a: "myth", en: { s: "Only men can lead a country.", why: "Sirimavo Bandaranaike became the world's first woman prime minister in 1960." },
                tl: { s: "Lalaki lang ang puwedeng mamuno sa isang bansa.", why: "Si Sirimavo Bandaranaike ang naging unang babaeng prime minister sa mundo noong 1960." } },

  { a: "fact", en: { s: "Ada Lovelace published what is often called the first computer program, in 1843.", why: "It was in her notes on Babbage's Analytical Engine." },
                tl: { s: "Inilathala ni Ada Lovelace noong 1843 ang tinatawag na unang programa sa kompyuter.", why: "Nasa mga tala niya ito tungkol sa Analytical Engine ni Babbage." } },

  { a: "myth", en: { s: "Programming has always been a man's field. Women only joined recently.", why: "Six women programmed ENIAC in the 1940s." },
                tl: { s: "Larangan ng mga lalaki ang programming noon pa man. Kamakailan lang sumali ang mga babae.", why: "Anim na babae ang nag-program sa ENIAC noong dekada 1940." } },

  { a: "myth", en: { s: "Women hold about half of all national parliament seats worldwide.", why: "It was 27.5% on 1 January 2026 (IPU)." },
                tl: { s: "Halos kalahati ng mga puwesto sa pambansang parlamento sa mundo ay hawak ng mga babae.", why: "27.5% ito noong 1 Enero 2026 (IPU)." } },

  { a: "fact", en: { s: "About one in three researchers worldwide is a woman.", why: "UNESCO estimates about 33%." },
                tl: { s: "Humigit-kumulang isa sa bawat tatlong mananaliksik sa mundo ay babae.", why: "Tinatayang 33% ayon sa UNESCO." } },

  { a: "fact", en: { s: "Corazon Aquino became the first woman president of the Philippines in 1986.", why: "She was sworn in on February 25, 1986." },
                tl: { s: "Si Corazon Aquino ang naging unang babaeng pangulo ng Pilipinas noong 1986.", why: "Nanumpa siya noong Pebrero 25, 1986." } },

  { a: "myth", en: { s: "Leadership is a talent you are either born with or not.", why: "Leadership is a skill built through practice, feedback and opportunity." },
                tl: { s: "Ang pamumuno ay talentong taglay mo na mula pagkapanganak o wala talaga.", why: "Ang pamumuno ay kasanayang nabubuo sa pagsasanay, puna, at pagkakataon." } },

  { a: "fact", en: { s: "Women were about 47% of cultural and creative workers across 72 countries.", why: "UNESCO, 2017 data. Yet few led the biggest cultural companies." },
                tl: { s: "Humigit-kumulang 47% ng mga manggagawa sa kultura at sining sa 72 bansa ay babae.", why: "Datos ng UNESCO noong 2017. Ngunit kakaunti ang namumuno sa pinakamalalaking kompanya." } },

  { a: "fact", en: { s: "Margaret Hamilton led the team that wrote the onboard flight software for the Apollo missions.", why: "Her team's code helped land astronauts on the Moon." },
                tl: { s: "Pinamunuan ni Margaret Hamilton ang pangkat na sumulat ng onboard flight software ng mga misyon ng Apollo.", why: "Nakatulong ang code ng pangkat niya sa paglapag ng mga astronaut sa Buwan." } },

  { a: "myth", en: { s: "Women have to choose between a career and a family.", why: "Many do both. Support like flexible work and shared care makes the difference." },
                tl: { s: "Kailangang pumili ng mga babae sa pagitan ng karera at pamilya.", why: "Marami ang nagagawa ang pareho. Suporta ang nagpapaiba, tulad ng flexible na trabaho at pinagsasaluhang pag-aalaga." } }
];


/* =====================================================================
   [4] ARTWORK  (all pictures are drawn with SVG code, no image files)
   ===================================================================== */

// The simple person used for the figures, quotes and team.
const avatar = () =>
  '<svg viewBox="0 0 100 100" aria-hidden="true">' +
  '<circle cx="50" cy="30" r="21"/>' +
  '<path d="M8 100C12 68 30 58 50 58s38 10 42 42z"/>' +
  '</svg>';

/* The object that stands beside the figure of each field (viewBox 0 0 100 120).
   science = experiment flask, leadership = flag, arts = paint palette + brush,
   technology = laptop with </> code. To redraw one, edit its SVG below. */
const ITEMS = {
  science:
    '<svg viewBox="0 0 100 120" aria-hidden="true">' +
      '<path d="M38 10H62V46L91 103Q95 112 87 114H13Q5 112 9 103L38 46Z" fill="#fff" fill-opacity=".35" stroke="#d9c6c6" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M26 72H74L89 102Q92 109 86 110H14Q8 109 11 102Z" fill="#e91e8c"/>' +
      '<rect x="33" y="4" width="34" height="9" rx="4.5" fill="#fff" stroke="#d9c6c6" stroke-width="4"/>' +
      '<circle cx="44" cy="90" r="4" fill="#fff" fill-opacity=".8"/>' +
      '<circle cx="60" cy="82" r="3" fill="#fff" fill-opacity=".8"/>' +
      '<circle cx="54" cy="99" r="5" fill="#fff" fill-opacity=".8"/>' +
    '</svg>',

  leadership:
    '<svg viewBox="0 0 100 120" aria-hidden="true">' +
      '<rect x="20" y="6" width="5" height="108" rx="2.5" fill="#e8d6d6"/>' +
      '<circle cx="22.5" cy="6" r="5" fill="#f5c518"/>' +
      '<path d="M25 12H88L75 34L88 56H25Z" fill="#c9395e"/>' +
      '<polygon points="50,20 53.5,29 63,29.5 55.5,35.5 58,45 50,39.8 42,45 44.5,35.5 37,29.5 46.5,29" fill="#fff"/>' +
      '<ellipse cx="22.5" cy="114" rx="16" ry="5" fill="#664886"/>' +
    '</svg>',

  arts:
    '<svg viewBox="0 0 100 120" aria-hidden="true">' +
      '<path d="M50 30C80 26 97 52 91 78C87 98 67 96 63 108C59 120 37 124 21 110C5 96 9 56 27 40C35 32 43 31 50 30Z" fill="#f3e1c8" stroke="#cfae85" stroke-width="4"/>' +
      '<circle cx="34" cy="56" r="7" fill="#e91e8c"/>' +
      '<circle cx="56" cy="48" r="7" fill="#664886"/>' +
      '<circle cx="74" cy="66" r="7" fill="#3aa5d9"/>' +
      '<circle cx="30" cy="80" r="7" fill="#f5c518"/>' +
      '<g transform="rotate(28 76 40)">' +
        '<rect x="73" y="2" width="6" height="56" rx="3" fill="#8b5a2b"/>' +
        '<rect x="72" y="-8" width="8" height="12" fill="#c0c0c0"/>' +
        '<path d="M72 -8Q76 -26 80 -8Z" fill="#e91e8c"/>' +
      '</g>' +
    '</svg>',

  technology:
    '<svg viewBox="0 0 100 120" aria-hidden="true">' +
      '<g transform="translate(0 24)">' +
        '<rect x="10" y="12" width="80" height="56" rx="5" fill="#2b2b3a" stroke="#cfc3d8" stroke-width="3"/>' +
        '<rect x="16" y="18" width="68" height="44" rx="2" fill="#fff"/>' +
        '<text x="50" y="49" font-size="24" font-weight="700" text-anchor="middle" fill="#ea55a4" font-family="monospace">&lt;/&gt;</text>' +
        '<path d="M0 72H100L94 86H6Z" fill="#cfc3d8"/>' +
        '<rect x="40" y="72" width="20" height="4" rx="2" fill="#a99bb5"/>' +
      '</g>' +
    '</svg>'
};

/* The picture used by the JIGSAW (300 x 300): a woman + the object of the field.
   bg = background colour of each field. */
const PUZZLE_BG = { science: "#f7c6dd", leadership: "#d9c3ee", arts: "#ffd9c2", technology: "#c8e3f4" };

function puzzleArt(key) {
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">' +
      '<defs><pattern id="dots" width="30" height="30" patternUnits="userSpaceOnUse">' +
        '<circle cx="15" cy="15" r="3" fill="#fff" fill-opacity=".55"/></pattern></defs>' +
      `<rect width="300" height="300" fill="${PUZZLE_BG[key]}"/>` +
      '<rect width="300" height="300" fill="url(#dots)"/>' +
      '<path d="M0 232Q150 190 300 232V300H0Z" fill="#ea55a4" fill-opacity=".4"/>' +
      // the woman: hair, body, neck, face
      '<ellipse cx="105" cy="108" rx="52" ry="60" fill="#4a2f63"/>' +
      '<path d="M20 300C26 218 60 190 105 190S184 218 190 300Z" fill="#664886"/>' +
      '<rect x="93" y="150" width="24" height="44" fill="#f3c9b0"/>' +
      '<circle cx="105" cy="106" r="40" fill="#f6d2bb"/>' +
      '<path d="M63 102C66 66 100 56 122 70C140 80 148 94 147 106C128 92 100 88 63 102Z" fill="#4a2f63"/>' +
      '<circle cx="92" cy="112" r="3.2" fill="#2b2b3a"/><circle cx="118" cy="112" r="3.2" fill="#2b2b3a"/>' +
      '<path d="M94 128Q105 138 116 128" stroke="#c9395e" stroke-width="3.5" fill="none" stroke-linecap="round"/>' +
      // the object of the field
      `<g transform="translate(168 112) scale(1.15)">${ITEMS[key].replace(/^<svg[^>]*>|<\/svg>$/g, "")}</g>` +
    '</svg>'
  );
}


/* =====================================================================
   [5] PAGES (ROUTER)
   One HTML file, many "pages". The link (#start, #home, #science, #jigsaw,
   ...) decides which page is shown:
      (nothing) / #start .... start page  (STARTS HERE)
      #home #her #quotes #myth #about #creators #contact ... landing page
      #science #leadership #arts #technology ................ field page
      #jigsaw #story #buster ................................ games
      #contact ............................................... contact page (own page)
   ===================================================================== */

const GAME_VIEWS = { jigsaw: "jigsawView", story: "storyView", buster: "busterView", contact: "contactView", about: "aboutView" };
const ALL_VIEWS  = ["startView", "homeView", "aboutView", "contactView", "fieldView", "jigsawView", "storyView", "busterView"];

let currentView = "";                                  // which page is open now
let fi = 0;                                            // which field is in front (0 = Science)

const hashKey = () => decodeURIComponent(location.hash.slice(1)).toLowerCase();

function showView(id) {
  ALL_VIEWS.forEach(v => ($("#" + v).hidden = v !== id));
}

// Decides which page to show for a link like "science" or "about".
function route(key = hashKey()) {
  const fieldIndex = fields.findIndex(f => slug(f) === key);

  let view = "homeView";                                           // default: landing page
  if (key === "" || key === "start") view = "startView";
  else if (fieldIndex >= 0)          view = "fieldView";
  else if (GAME_VIEWS[key])          view = GAME_VIEWS[key];

  const changed = view !== currentView;
  currentView = view;
  showView(view);
  setMenu(false);
  if (view !== "busterView") bbStop();                             // stop the game timer when leaving

  // ----- what each page does when it opens -----
  if (view === "fieldView") {
    fi = fieldIndex;
    renderField(fi);
    document.title = `${fname(fields[fi])} | HERizon`;
  }
  else if (view === "jigsawView") { if (!PZ.order.length) pzNew(0); pzDraw(); }
  else if (view === "storyView")  { renderWall(); }
  else if (view === "busterView") { bbShowIntro(); }
  else if (view === "homeView") {
    updateFieldBtn(); setItems(); placePeople(0); placeMyth(0);   // the rings need the page to be visible first
  }

  if (view !== "homeView") document.title = "HERizon";

  // ----- scrolling -----
  const target = view === "homeView" ? document.getElementById(key) : null;
  if (target) target.scrollIntoView({ behavior: changed ? "instant" : "smooth" });
  else window.scrollTo({ top: 0, behavior: "instant" });
}

// Opens a page and adds it to the browser history (so the Back button works).
function navigate(key) {
  try { history.pushState(null, "", "#" + key); } catch (e) {}
  route(key.toLowerCase());
}

// Every link that starts with "#" goes through navigate()
// (this also makes it work inside online editors like Programiz).
document.addEventListener("click", e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  navigate(a.getAttribute("href").slice(1));
});

window.addEventListener("hashchange", () => route());
window.addEventListener("popstate",   () => route());


/* =====================================================================
   [6] HER IN  (rotating figures + the object beside the front figure)
   - 4 figures sit on a ring and turn around it.
   - Each figure carries the object of ITS field (.item). Only the figure in
     front shows it (opacity goes up as the figure reaches the front).
   ===================================================================== */

const EASE = "cubic-bezier(.22,.8,.3,1)";
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const T = ms => (reduceMotion.matches ? 0 : ms);      // animation time (0 if the user prefers no motion)

const PEOPLE = 4;                                     // figures on the ring
const STEP   = 360 / PEOPLE;                          // degrees per turn
let herBusy  = false;                                 // true while the ring is turning

// Puts every figure on the ring.  rot = how far the ring has turned (degrees)
function placePeople(rot = 0) {
  const stage = $("#stage");
  const W = stage.clientWidth;

  [...stage.children].forEach((el, i) => {
    const th = ((i - 1) * STEP + rot) * Math.PI / 180;
    const c  = Math.cos(th);                          //  1 = front,  -1 = back
    const x  = Math.sin(th) * W * 0.35;
    const t  = clamp01((c + 0.5) / 1.5);

    el.style.transform = `translateX(calc(-50% + ${x}px)) scale(${0.8 + 0.2 * c})`;
    el.style.zIndex    = Math.round((c + 1) * 10);
    el.firstChild.style.fill = `rgb(${249 + 6 * t}, ${205 + 50 * t}, ${226 + 29 * t})`;

    // the object fades in only when its figure is in front
    const item = el.querySelector(".item");
    if (item) item.style.opacity = clamp01((c - 0.55) / 0.45);
  });
}

// Gives each figure the object of its field.
// figure i shows the field number (fi + i - 1):  left = previous, middle = current, right = next
function setItems() {
  [...$("#stage").children].forEach((el, i) => {
    const f = fields[mod(fi + i - 1, fields.length)];
    el.querySelector(".item").innerHTML = ITEMS[slug(f)];
  });
}

// Builds the figures (once).
function drawHer() {
  $("#stage").innerHTML = Array.from({ length: PEOPLE })
    .map(() => `<div class="person">${avatar()}<div class="item"></div></div>`)
    .join("");

  updateFieldBtn();
  setItems();
  placePeople(0);
}

// The big button under the figures: shows the field name and links to its page.
function updateFieldBtn() {
  const f = fields[fi];
  const btn = $("#fieldBtn");
  btn.textContent = fname(f);
  btn.href = "#" + slug(f);
  btn.title = fname(f);
}

// Smooth turning animation (used by HER IN and MYTH VS FACT)
const easeInOut = t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function turnRing(to, ms, render, onFrame = () => {}) {
  return new Promise(done => {
    const t0 = performance.now();
    const tick = now => {
      const p = ms ? Math.min(1, (now - t0) / ms) : 1;
      render(to * easeInOut(p));
      onFrame(p);
      p < 1 ? requestAnimationFrame(tick) : done();
    };
    requestAnimationFrame(tick);
  });
}

// Arrow buttons: the whole ring turns one step, the field name changes halfway.
async function shiftHer(dir) {
  if (herBusy) return;
  herBusy = true;

  const s = dir === "next" ? -1 : 1;
  const btn = $("#fieldBtn");
  let swapped = false;

  const out = btn.animate(
    [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(8px)" }],
    { duration: T(200), easing: "ease-in", fill: "forwards" }
  );

  await turnRing(s * STEP, T(650), placePeople, p => {
    if (swapped || p < .5) return;
    swapped = true;

    fi = mod(fi + (dir === "next" ? 1 : -1), fields.length);
    updateFieldBtn();

    btn.animate(
      [{ opacity: 0, transform: "translateY(-8px)" }, { opacity: 1, transform: "none" }],
      { duration: T(350), easing: EASE, fill: "backwards" }
    );
    out.cancel();
  });

  placePeople(0);          // ring back to its start position ...
  setItems();              // ... and every figure gets the object that matches the new fi
  herBusy = false;
}

$("#herPrev").onclick = () => shiftHer("prev");
$("#herNext").onclick = () => shiftHer("next");

// Clicking the figure in front (or its object) opens that field's page
$("#stage").onclick = e => {
  const front = $("#stage").children[1];
  if (!herBusy && front && front.contains(e.target)) navigate(slug(fields[fi]));
};

window.addEventListener("resize", () => { if (!herBusy) placePeople(0); });


/* =====================================================================
   [7] FIELD PAGE  (Science / Leadership / Arts / Technology)
   ===================================================================== */

function renderField(i) {
  const f = fields[i];
  const x = f[lang];                                   // text in the current language

  $("#fieldName").textContent  = fname(f);
  $("#fieldIntro").textContent = x.intro;
  $("#infoH").textContent      = x.h;
  $("#infoP").textContent      = x.info;
  $("#pullQ").textContent      = `"${x.q}"`;
  $("#bodyP").textContent      = x.story;

  // legend + source under the statistic
  $("#infoSrc").innerHTML =
    `<span class="legend"><i class="dot" style="background:var(--lilac)"></i>${t("women")} ${f.p}%</span>` +
    `<span class="legend"><i class="dot" style="background:var(--rose)"></i>${t("men")} ${100 - f.p}%</span><br>` +
    `${t("source")}: <a href="${f.url}" target="_blank" rel="noopener">${f.src}</a>`;

  // pie chart: --p is the % of MEN (the rose part); the rest is women
  $("#pie").style.setProperty("--p", 100 - f.p);
  $("#pie").setAttribute("aria-label", t("pieAria", { w: f.p, m: 100 - f.p }));

  // buttons to the other fields
  $("#otherFields").innerHTML = fields
    .map((o, k) => `<a class="chip${k === i ? " on" : ""}" href="#${slug(o)}">${fname(o)}</a>`)
    .join("");
}


/* =====================================================================
   [8] MYTH VS FACT  (cards on a ring, same style as HER IN)
   ===================================================================== */

let mi = 0;                // which card is in front
let flipped = false;       // is the fact side showing?
let mythBusy = false;

const MN = myths.length;
const mythCards = () => $$("#deck .card");

// The text inside a card (front = myth, flipped = fact)
function faceHTML(k) {
  const fact = flipped && k === mi;
  const cur = myths[k][lang];
  return `
    <b>${fact ? t("FACT") : t("MYTH")}</b>
    <p>${fact ? cur.f : cur.m}</p>
    <small>${fact ? t("clickMyth") : t("clickFact")}</small>`;
}

function refreshCards() {
  mythCards().forEach((card, k) => {
    card.innerHTML = faceHTML(k);
    card.tabIndex = k === mi ? 0 : -1;
    card.setAttribute("aria-hidden", k === mi ? "false" : "true");
    card.setAttribute("aria-live", k === mi ? "polite" : "off");
  });
}

function placeMyth(rot = 0) {
  mythCards().forEach((card, k) => {
    const slot = card.parentElement;
    const d  = mod(k - mi + 1, MN) - 1;                // -1 left, 0 front, 1 right
    const th = (d * 360 / MN + rot) * Math.PI / 180;
    const c  = Math.cos(th);
    const sn = Math.sin(th);
    const t  = clamp01(c);

    slot.style.transform =
      `translate(-50%, -50%) translateX(${sn * slot.offsetWidth * 0.8}px) ` +
      `rotate(${sn * 9}deg) scale(${0.85 + 0.15 * (c + 1) / 2})`;
    slot.style.zIndex = Math.round((c + 1) * 10);

    card.style.setProperty("--o", clamp01(c * 1.5));
    card.style.background = `rgb(${234 + 16 * t}, ${212 + 38 * t}, ${239 + 11 * t})`;
    card.style.filter = `blur(${1 - t}px)`;
  });
}

const setBar = (k = mi) => ($("#bar").style.width = ((k + 1) / MN) * 100 + "%");

function drawMyth() {
  $("#deck").innerHTML = myths
    .map((_, k) => `<div class="slot"><button class="card on" data-k="${k}"></button></div>`)
    .join("");

  mythCards().forEach(card => {
    card.onclick = () => { if (+card.dataset.k === mi) flipCard(); };
  });

  refreshCards();
  placeMyth(0);
  setBar();
}

// Click the front card: it turns over (myth <-> fact)
async function flipCard() {
  if (mythBusy) return;
  mythBusy = true;

  const card = mythCards()[mi];
  const out = card.animate(
    [{ transform: "perspective(900px) rotateY(0deg)", opacity: 1 },
     { transform: "perspective(900px) rotateY(90deg)", opacity: 0 }],
    { duration: T(220), easing: "ease-in", fill: "forwards" }
  );
  await out.finished;

  flipped = !flipped;
  card.innerHTML = faceHTML(mi);

  const back = card.animate(
    [{ transform: "perspective(900px) rotateY(-90deg)", opacity: 0 },
     { transform: "perspective(900px) rotateY(0deg)", opacity: 1 }],
    { duration: T(340), easing: EASE, fill: "backwards" }
  );
  out.cancel();
  await back.finished;
  mythBusy = false;
}

// Arrows: the whole ring turns one step
async function slideMyth(dir) {
  if (mythBusy) return;
  mythBusy = true;

  const s = dir === "next" ? 1 : -1;
  const target = mod(mi + s, MN);
  setBar(target);

  await turnRing(-s * (360 / MN), T(650), placeMyth);

  mi = target;
  flipped = false;
  refreshCards();
  placeMyth(0);
  mythBusy = false;
}

$("#mythPrev").onclick = () => slideMyth("prev");
$("#mythNext").onclick = () => slideMyth("next");


/* =====================================================================
   [9] QUOTES + TEAM + CONTACT
   ===================================================================== */

function renderQuotes() {
  $("#quoteList").innerHTML = quotes
    .map(q => `<div class="q"><div class="avatar">${avatar()}</div><p>“${q[lang]}”<br><small>— ${q.by}</small></p></div>`)
    .join("");
}

function renderTeam() {
  $("#team").innerHTML = team
    .map(m => `
      <div class="member">
        <div class="avatar">${avatar()}</div>
        <h3>${m.l}, ${m.f}</h3>
        <p>${lang === "tl" ? ROLE_TL[m.r] : m.r}</p>
      </div>`)
    .join("");
}

const FB_SHOW = 3;   // how many feedback cards to show under the creators
// FEEDBACK under the creators: shows every feedback that has a written comment (newest first)
function renderFeedbackList() {
  const items = store.get(FB_KEY, []).filter(f => f.comment).reverse().slice(0, FB_SHOW);
  $("#fbShow").hidden = items.length === 0;
  if (!items.length) return;

  $("#fbShowT").textContent = t("fbShowT");
  const box = $("#fbList");
  box.innerHTML = "";
  items.forEach(f => {
    const card = document.createElement("div");
    card.className = "fbcard";

    const stars = document.createElement("div");
    stars.className = "fbstars";
    stars.textContent = "★".repeat(f.stars) + "☆".repeat(5 - f.stars);
    stars.setAttribute("aria-label", `${f.stars} / 5`);

    const p = document.createElement("p");
    p.textContent = f.comment;                    // textContent = safe, no HTML injection

    const d = document.createElement("small");
    d.textContent = new Date(f.date).toLocaleDateString(lang === "tl" ? "fil-PH" : "en-PH",
                      { year: "numeric", month: "short", day: "numeric" });

    card.append(stars, p, d);
    box.append(card);
  });
}

// CONTACT: copy the email address
$("#copyMail").onclick = async () => {
  const msg = $("#copyMsg");
  try {
    await navigator.clipboard.writeText($("#mailLink").textContent.trim());
    msg.textContent = t("copied");
  } catch (e) {
    msg.textContent = t("copyFail");
  }
};


/* =====================================================================
   [10] SEARCH  (magnifier in the menu bar)
   ===================================================================== */

// Suggestions in the current language
function renderFieldList() {
  $("#fieldList").innerHTML = fields.map(f => `<option value="${fname(f)}"></option>`).join("");
}

$("#searchBtn").onclick = () => {
  const form = $("#searchForm");
  form.hidden = !form.hidden;
  if (!form.hidden) $("#searchInput").focus();
};

$("#searchInput").oninput = () => $("#searchInput").setCustomValidity("");

$("#searchForm").onsubmit = e => {
  e.preventDefault();

  const input = $("#searchInput");
  const q = input.value.trim().toLowerCase();

  // matches the English OR the Tagalog name
  const i = q
    ? fields.findIndex(f => f.n.toLowerCase().startsWith(q) || f.tlName.toLowerCase().startsWith(q))
    : -1;

  if (i < 0) {
    input.setCustomValidity(t("searchErr"));
    input.reportValidity();
    return;
  }

  input.value = "";
  $("#searchForm").hidden = true;
  navigate(slug(fields[i]));                           // opens that field's page
};


/* =====================================================================
   [11] HAMBURGER MENU + LANGUAGE SWITCH
   ===================================================================== */

const menuBtn   = $("#menuBtn");
const menuPanel = $("#menuPanel");

function setMenu(open) {
  menuPanel.hidden = !open;
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

menuBtn.onclick = e => { e.stopPropagation(); setMenu(menuPanel.hidden); };

// EN / TL buttons
$$(".langtoggle button").forEach(b => (b.onclick = () => setLang(b.dataset.lang)));

// click outside or press Esc = close the menu
document.addEventListener("click", e => { if (!menuPanel.contains(e.target)) setMenu(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });


/* =====================================================================
   [12] GAME: JIGSAW PUZZLE
   - 9 pieces (3 x 3). Click a piece, then another, to swap them (you can also drag).
   - The picture is a woman + the object of a field. NEXT = next field's picture.
   ===================================================================== */

const PZ = { f: 0, order: [], sel: -1, moves: 0, solved: false };   // game state

const pzKeys   = () => fields.map(slug);
const pzImgUrl = key => `url("data:image/svg+xml,${encodeURIComponent(puzzleArt(key))}")`;
const isSolved = () => PZ.order.every((id, pos) => id === pos);

// Starts a new puzzle of field number i with shuffled pieces.
function pzNew(i) {
  PZ.f = mod(i, fields.length);
  PZ.moves = 0;
  PZ.sel = -1;
  PZ.solved = false;

  do { PZ.order = shuffled([0, 1, 2, 3, 4, 5, 6, 7, 8]); } while (isSolved());   // never start solved
  pzDraw();
}

// Draws the board, the reference picture, and the texts.
function pzDraw() {
  const key = pzKeys()[PZ.f];
  const img = pzImgUrl(key);
  const board = $("#board");

  board.style.setProperty("--img", img);
  board.classList.toggle("done", PZ.solved);

  board.innerHTML = PZ.order
    .map((id, pos) => {
      const bx = (id % 3) * 50;                        // which part of the picture this piece shows
      const by = Math.floor(id / 3) * 50;
      return `<button type="button" class="tile${pos === PZ.sel ? " sel" : ""}" draggable="${!PZ.solved}"
                data-pos="${pos}" style="background-position:${bx}% ${by}%"
                aria-label="Piece ${pos + 1}"></button>`;
    })
    .join("");

  $("#pzRef").style.backgroundImage = img;
  pzText();
}

// Texts of the jigsaw page (called again when the language changes).
function pzText() {
  const name = fname(fields[PZ.f]);
  $("#pzTitle").textContent  = t("pzT");
  $("#pzHelp").textContent   = t("pzHelp", { field: name });
  $("#pzNext").textContent   = t("pzNext");
  $("#pzShuffle").textContent = t("pzShuffle");
  $("#pzCap").textContent    = t("pzCap", { field: name });
  $("#pzStatus").textContent = PZ.solved ? t("pzSolved", { n: PZ.moves }) : t("pzMoves", { n: PZ.moves });
}

// Swaps two pieces and checks if the picture is complete.
function pzSwap(a, b) {
  if (a === b || PZ.solved) return;
  [PZ.order[a], PZ.order[b]] = [PZ.order[b], PZ.order[a]];
  PZ.moves++;
  PZ.sel = -1;
  PZ.solved = isSolved();
  pzDraw();
}

// Click: first click selects, second click swaps
$("#board").addEventListener("click", e => {
  const tile = e.target.closest(".tile");
  if (!tile || PZ.solved) return;
  const pos = +tile.dataset.pos;

  if (PZ.sel < 0)        { PZ.sel = pos; pzDraw(); }
  else if (PZ.sel === pos) { PZ.sel = -1;  pzDraw(); }
  else                     { pzSwap(PZ.sel, pos); }
});

// Drag and drop (mouse)
let dragPos = -1;
$("#board").addEventListener("dragstart", e => {
  const tile = e.target.closest(".tile");
  if (!tile) return;
  dragPos = +tile.dataset.pos;
  e.dataTransfer.effectAllowed = "move";
  try { e.dataTransfer.setData("text/plain", String(dragPos)); } catch (err) {}
});
$("#board").addEventListener("dragover", e => e.preventDefault());
$("#board").addEventListener("drop", e => {
  e.preventDefault();
  const tile = e.target.closest(".tile");
  if (tile && dragPos >= 0) pzSwap(dragPos, +tile.dataset.pos);
  dragPos = -1;
});

$("#pzNext").onclick    = () => pzNew(PZ.f + 1);       // next field's picture
$("#pzShuffle").onclick = () => pzNew(PZ.f);           // same picture, new shuffle


/* =====================================================================
   [13] GAME: SHARE YOUR STORY  (Digital Freedom Wall)
   - Visitors post a story, nominate a woman, or leave an encouraging note.
   - Posts are saved in the browser (localStorage). For a real website
     you would send them to a server/database instead (see savePosts()).
   ===================================================================== */

const WALL_KEY = "herizon-wall";
let wallFilter = "all";                                // all | story | nominate | note

// Starter notes written by the team, so the wall is never empty.
const seedPosts = [
  { id: "seed1", type: "note", team: true,
    msg: { en: "You belong in every room you walk into.", tl: "Nararapat ka sa bawat silid na pinapasukan mo." } },
  { id: "seed2", type: "note", team: true,
    msg: { en: "Ask the question. Build the thing. Take the seat.", tl: "Itanong mo. Buuin mo. Umupo ka sa mesa." } }
];

const loadPosts = () => store.get(WALL_KEY, []);
const savePosts = list => store.set(WALL_KEY, list);   // <- replace with a server call for a real website

// Texts of the page (called again when the language changes)
function wallText() {
  $("#stTitle").textContent = t("stT");
  $("#stSub").textContent   = t("stSub");
  $("#stHelp").textContent  = t("stHelp");
  $("#lblType").textContent = t("lblType");
  $("#lblNom").textContent  = t("lblNom");
  $("#lblNomField").textContent = t("lblNomField");
  $("#lblName").textContent = t("lblName");
  $("#lblMsg").textContent  = t("lblMsg");
  $("#wPost").textContent   = t("post");
  $("#wallNote").textContent = t("wallNote");
  $("#wName").placeholder   = t("anon");

  const types = $("#wType").options;
  types[0].textContent = t("tStory");
  types[1].textContent = t("tNom");
  types[2].textContent = t("tNote");

  // field choices for the nominee (+ "Other")
  const keep = $("#wField").value;
  $("#wField").innerHTML =
    fields.map(f => `<option value="${slug(f)}">${fname(f)}</option>`).join("") +
    `<option value="other">${t("fOther")}</option>`;
  if (keep) $("#wField").value = keep;

  renderWall();
}

// Filter chips + all posts (newest first)
function renderWall() {
  const filters = [["all", t("all")], ["story", t("tStory")], ["nominate", t("tNom")], ["note", t("tNote")]];
  $("#wallFilter").innerHTML = filters
    .map(([k, label]) => `<button type="button" class="chip${k === wallFilter ? " on" : ""}" data-f="${k}">${label}</button>`)
    .join("");

  const mine = loadPosts().slice().reverse();
  const list = [...mine, ...seedPosts].filter(p => wallFilter === "all" || p.type === wallFilter);

  const wall = $("#wall");
  wall.innerHTML = "";

  if (!list.length) {
    wall.innerHTML = `<p class="note">${t("empty")}</p>`;
    return;
  }

  list.forEach(p => {
    // textContent is used on purpose, so nobody can inject HTML into the wall
    const card = document.createElement("article");
    card.className = "post " + p.type;

    const tag = document.createElement("small");
    tag.textContent = ({ story: t("tStory"), nominate: t("tNom"), note: t("tNote") })[p.type];
    card.append(tag);

    if (p.type === "nominate" && p.nominee) {
      const nom = document.createElement("h4");
      const fieldObj = fields.find(f => slug(f) === p.field);
      nom.textContent = `${t("nomFor")}: ${p.nominee}` + (fieldObj ? ` (${fname(fieldObj)})` : "");
      card.append(nom);
    }

    const msg = document.createElement("p");
    msg.textContent = p.team ? p.msg[lang] : p.msg;
    card.append(msg);

    const by = document.createElement("small");
    by.className = "by";
    by.textContent = p.team ? t("teamTag") : `— ${p.name || t("anon")}`;
    card.append(by);

    if (!p.team) {                                     // you can delete the posts you made here
      const del = document.createElement("button");
      del.type = "button";
      del.className = "del";
      del.textContent = t("del");
      del.onclick = () => { savePosts(loadPosts().filter(x => x.id !== p.id)); renderWall(); };
      card.append(del);
    }

    wall.append(card);
  });
}

$("#wallFilter").addEventListener("click", e => {
  const b = e.target.closest("[data-f]");
  if (!b) return;
  wallFilter = b.dataset.f;
  renderWall();
});

// show the "nominee" boxes only when the type is "Nominate a woman"
$("#wType").onchange = () => ($("#nomRow").hidden = $("#wType").value !== "nominate");

$("#wallForm").onsubmit = e => {
  e.preventDefault();

  const type = $("#wType").value;
  const msg  = $("#wMsg").value.trim();
  if (!msg) return;

  const posts = loadPosts();
  posts.push({
    id: "p" + Date.now(),
    type,
    name: $("#wName").value.trim().slice(0, 40),
    nominee: type === "nominate" ? $("#wNominee").value.trim().slice(0, 60) : "",
    field: type === "nominate" ? $("#wField").value : "",
    msg: msg.slice(0, 500)
  });
  savePosts(posts);

  $("#wallForm").reset();
  $("#nomRow").hidden = true;
  $("#wStatus").textContent = t("posted");
  wallFilter = "all";
  renderWall();
};


/* =====================================================================
   [14] GAME: BIAS BUSTER  (swipe left = Myth, swipe right = Fact)
   - 10 random cards, 60 seconds, score at the end.
   - Drag the card, press the two buttons, or use the arrow keys.
   ===================================================================== */

const BB_TIME  = 60;                                   // seconds for the whole game
const BB_CARDS = 10;                                   // cards per game
const BB = { state: "intro", deck: [], i: 0, score: 0, left: BB_TIME, log: [], timer: null, busy: false, timeUp: false };

// Shows the intro screen (Start button).
function bbShowIntro() {
  bbStop();
  BB.state = "intro";
  bbText();
}

// START: new game
function bbBegin() {
  bbStop();
  BB.state = "play";
  BB.deck  = shuffled(statements).slice(0, BB_CARDS);
  BB.i = 0; BB.score = 0; BB.left = BB_TIME; BB.log = []; BB.busy = false; BB.timeUp = false;

  bbText();
  bbRenderCard();

  // the clock: counts down every second
  BB.timer = setInterval(() => {
    BB.left--;
    bbUpdateHud();
    if (BB.left <= 0) bbFinish(true);
  }, 1000);
}

// Stops the clock (called when leaving the page or finishing).
function bbStop() {
  clearInterval(BB.timer);
  BB.timer = null;
}

// Time + score at the top
function bbUpdateHud() {
  $("#bbTime").textContent  = t("bbTime",  { n: Math.max(0, BB.left) });
  $("#bbScore").textContent = t("bbScore", { n: BB.score });
  $("#bbBar").style.width   = Math.max(0, BB.left) / BB_TIME * 100 + "%";
}

// Draws the card on top (and the next one behind it).
function bbRenderCard() {
  const cur = BB.deck[BB.i];
  const nxt = BB.deck[BB.i + 1];

  $("#bbStack").innerHTML =
    (nxt ? `<div class="bbcard next"><span class="txt">${nxt[lang].s}</span></div>` : "") +
    `<div class="bbcard top" id="bbTop">
       <span class="tag l">${t("MYTH")}</span>
       <span class="tag r">${t("FACT")}</span>
       <span class="txt">${cur[lang].s}</span>
     </div>`;

  bbUpdateHud();
}

// The player's answer: choice = "myth" or "fact"
function bbAnswer(choice) {
  if (BB.state !== "play" || BB.busy) return;
  BB.busy = true;

  const card = BB.deck[BB.i];
  const ok = card.a === choice;
  if (ok) BB.score++;
  BB.log.push({ card, ok });

  // the card flies away to the left (myth) or right (fact)
  const top = $("#bbTop");
  const dir = choice === "myth" ? -1 : 1;
  top.style.transition = "transform .3s ease, opacity .3s ease";
  top.style.transform  = `translateX(${dir * 140}%) rotate(${dir * 22}deg)`;
  top.style.opacity    = 0;

  // short feedback under the card
  $("#bbFeed").textContent =
    `${ok ? "✓ " + t("bbRight") : "✗ " + t("bbWrong")} ${t("bbIs", { x: t(card.a === "myth" ? "MYTH" : "FACT") })} ${card[lang].why}`;
  $("#bbFeed").className = "status " + (ok ? "good" : "bad");
  bbUpdateHud();

  setTimeout(() => {
    BB.i++;
    BB.busy = false;
    if (BB.state !== "play") return;
    BB.i >= BB.deck.length ? bbFinish(false) : bbRenderCard();
  }, 300);
}


function bbFinish(timeUp) {
  bbStop();
  BB.state = "end";
  BB.timeUp = timeUp;
  bbText();
}
function bbText() {
  $("#bbTitle").textContent = t("bbT");
  $("#bbHelp").textContent  = t("bbHelp");
  $("#bbStart").textContent = t("bbStart");
  $("#bbMythBtn").textContent = t("bbMythBtn");
  $("#bbFactBtn").textContent = t("bbFactBtn");

  $("#bbIntro").hidden = BB.state !== "intro";
  $("#bbPlay").hidden  = BB.state !== "play";
  $("#bbEnd").hidden   = BB.state !== "end";

  if (BB.state === "play") { bbUpdateHud(); if (BB.deck[BB.i]) bbRenderCard(); }

  if (BB.state === "end") {
    const missed = BB.log.filter(x => !x.ok);
    $("#bbEnd").innerHTML = `
      <h3>${BB.timeUp ? t("bbEndTime") : t("bbEndAll")}</h3>
      <p class="big">${t("bbResult", { s: BB.score, n: BB.deck.length })}</p>
      ${missed.length ? `<p class="rev">${t("bbReview")}</p>
        <ul>${missed.map(x => `<li><b>${t(x.card.a === "myth" ? "MYTH" : "FACT")}:</b> ${x.card[lang].s}<br><small>${x.card[lang].why}</small></li>`).join("")}</ul>` : ""}
      <button class="btn" id="bbAgain" type="button">${t("bbAgain")}</button>`;
    $("#bbAgain").onclick = bbBegin;
  }
}

$("#bbStart").onclick   = bbBegin;
$("#bbMythBtn").onclick = () => bbAnswer("myth");
$("#bbFactBtn").onclick = () => bbAnswer("fact");

// keyboard: left arrow = Myth, right arrow = Fact
document.addEventListener("keydown", e => {
  if (currentView !== "busterView") return;
  if (e.key === "ArrowLeft")  bbAnswer("myth");
  if (e.key === "ArrowRight") bbAnswer("fact");
});

// DRAGGING the top card with mouse / finger
let bbDrag = null;
const bbStack = $("#bbStack");

bbStack.addEventListener("pointerdown", e => {
  const top = e.target.closest("#bbTop");
  if (!top || BB.state !== "play" || BB.busy) return;
  bbDrag = { top, x0: e.clientX, dx: 0 };
  top.setPointerCapture(e.pointerId);
  top.style.transition = "none";
});

bbStack.addEventListener("pointermove", e => {
  if (!bbDrag) return;
  const dx = (bbDrag.dx = e.clientX - bbDrag.x0);
  bbDrag.top.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`;
  bbDrag.top.querySelector(".tag.l").style.opacity = clamp01(-dx / 90);  
  bbDrag.top.querySelector(".tag.r").style.opacity = clamp01(dx / 90);   
});

function bbEndDrag() {
  if (!bbDrag) return;
  const { top, dx } = bbDrag;
  bbDrag = null;
  top.style.transition = "";

  if (Math.abs(dx) > 90) bbAnswer(dx < 0 ? "myth" : "fact");  
  else {                                                         
    top.style.transform = "";
    top.querySelectorAll(".tag").forEach(g => (g.style.opacity = 0));
  }
}
bbStack.addEventListener("pointerup", bbEndDrag);
bbStack.addEventListener("pointercancel", bbEndDrag);




const FB_KEY = "herizon-feedback";
let fbRating = 0;                                      

// Texts + stars (called again when the language changes)
function fbText() {
  $("#fbTitle").textContent = t("fbTitle");
  $("#fbText").placeholder  = t("fbPh");
  $("#fbSend").textContent  = t("fbSend");

  $("#stars").innerHTML = [1, 2, 3, 4, 5]
    .map(n => `<button type="button" class="star${n <= fbRating ? " on" : ""}" data-v="${n}"
                 role="radio" aria-checked="${n === fbRating}" aria-label="${n} - ${t("fb" + n)}">★</button>`)
    .join("");

  $("#fbLabel").textContent = fbRating ? t("fb" + fbRating) : "";
}

function openFeedback() {
  fbRating = 0;
  $("#fbText").value = "";
  $("#fbMsg").textContent = "";
  fbText();
  $("#fbModal").hidden = false;
  $("#fbClose").focus();
}

const closeFeedback = () => ($("#fbModal").hidden = true);

$("#fbOpen").onclick  = openFeedback;
$("#fbClose").onclick = closeFeedback;
$("#fbModal").addEventListener("click", e => { if (e.target.id === "fbModal") closeFeedback(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeFeedback(); });

// choosing a star
$("#stars").addEventListener("click", e => {
  const b = e.target.closest(".star");
  if (!b) return;
  fbRating = +b.dataset.v;
  fbText();
});

// hovering the stars shows the label of the star under the mouse
$("#stars").addEventListener("mouseover", e => {
  const b = e.target.closest(".star");
  if (b) $("#fbLabel").textContent = t("fb" + b.dataset.v);
});
$("#stars").addEventListener("mouseleave", () => {
  $("#fbLabel").textContent = fbRating ? t("fb" + fbRating) : "";
});

// SUBMIT: saves the rating + comment (in this browser; for a real site send it to a server)
$("#fbSend").onclick = () => {
  if (!fbRating) { $("#fbMsg").textContent = t("fbPick"); $("#fbMsg").className = "status bad"; return; }

  const list = store.get(FB_KEY, []);
  list.push({ stars: fbRating, comment: $("#fbText").value.trim().slice(0, 400), date: new Date().toISOString() });
  store.set(FB_KEY, list);
  renderFeedbackList();

  $("#fbMsg").textContent = t("fbThanks");
  $("#fbMsg").className = "status good";
  setTimeout(closeFeedback, 1400);
};

$("#bigAv").innerHTML = avatar();         

applyStaticText();                      
renderQuotes();
renderTeam();
renderFeedbackList();
renderFieldList();
drawHer();
drawMyth();
wallText();
bbText();
pzText();
fbText();

route();