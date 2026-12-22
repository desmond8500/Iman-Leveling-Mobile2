export interface Page {
  title:string
  ar:string
  reading?:string
  meaning?:string
  body:string
  source?:string
}
export interface Book { id:string; topic:string; title:string; color:string; pages:Page[] }

export const books:Book[]=[
 {id:'islam',topic:'Islam',title:'Les cinq piliers',color:'#176654',pages:[
  {title:'Attester sa foi',ar:'الشَّهَادَة',reading:'Ach-chahāda',body:'Le premier pilier consiste à témoigner que seul Allah mérite d’être adoré et que Muhammad est Son messager. Cette attestation exprime la foi du musulman. Les quatre pages suivantes présentent les pratiques qui l’accompagnent.',source:'Sahih al-Bukhari, 8'},
  {title:'Prier',ar:'الصَّلَاة',reading:'As-salāt',body:'Les cinq prières quotidiennes rythment la journée, de l’aube à la nuit. Elles permettent de se tourner vers Allah. À la maison ou à la mosquée, on prépare un endroit propre et on veille à ne pas déranger les autres.',source:'Sahih al-Bukhari, 8 et 46'},
  {title:'Donner la zakat',ar:'الزَّكَاة',reading:'Az-zakāt',body:'La zakat est une part de certains biens que l’on doit verser lorsque les conditions sont réunies. Parmi les personnes qui peuvent la recevoir figurent les pauvres et les nécessiteux. On peut aussi faire un don volontaire, appelé sadaqa.',source:'Sahih al-Bukhari, 8 · Coran 9:60'},
  {title:'Jeûner pendant le ramadan',ar:'الصِّيَام',reading:'As-siyām',body:'Pendant le ramadan, ceux qui sont tenus de jeûner s’abstiennent notamment de manger et de boire de l’aube au coucher du soleil. Le Coran évoque aussi les situations de maladie et de voyage. Le jeûne invite à cultiver la conscience d’Allah.',source:'Coran 2:183–187'},
  {title:'Accomplir le pèlerinage',ar:'الْحَجّ',reading:'Al-hajj',body:'Le grand pèlerinage conduit les musulmans à La Mecque. Il est obligatoire une fois dans la vie pour qui en a la capacité. Pour réviser, essaie de nommer les cinq piliers en commençant par l’attestation de foi.',source:'Coran 3:97 · Sahih Muslim, 1337'}
 ]},
 {id:'arabe',topic:'Arabe',title:'Mes premiers mots',color:'#914328',pages:[
  {title:'De droite à gauche',ar:'ب  ت  ث',reading:'Bāʾ · Tāʾ · Thāʾ',body:'Lis en partant de la droite. Ces trois lettres ont le même corps. Le bāʾ a un point en dessous, le tāʾ en a deux au-dessus et le thāʾ en a trois au-dessus. Cache les noms et retrouve la lettre qui a deux points.'},
  {title:'Les voyelles courtes',ar:'بَ  بِ  بُ',reading:'ba · bi · bou',body:'Le petit trait au-dessus donne le son « a » (fatḥa). Le trait en dessous donne « i » (kasra). La petite boucle au-dessus donne « ou » (ḍamma). Prononce lentement les trois syllabes, puis lis-les dans l’ordre inverse.'},
  {title:'Une lettre qui change de forme',ar:'ب  بـ  ـبـ  ـب',reading:'Bāʾ isolé · initial · médian · final',body:'La forme de la lettre dépend de ses liaisons avec ses voisines. Le point sous la ligne reste ton repère. Dans بَاب (bāb, porte), repère les deux bāʾ. Le premier se lie à l’alif, le dernier reste isolé.'},
  {title:'Dans la bibliothèque',ar:'كِتَابٌ  ·  قَلَمٌ  ·  دَفْتَرٌ',reading:'kitābun · qalamun · daftarun',meaning:'Un livre · un stylo · un cahier',body:'Le petit signe double à la fin de ces mots se prononce « oun » en lecture liée. Pour lire le premier mot, décompose-le en ki – tā – boun. Le trait sur le ā indique une voyelle longue.'},
  {title:'Lire une phrase',ar:'هَذَا كِتَابِي',reading:'Hādhā kitābī',meaning:'Voici mon livre.',body:'Le mot هَذَا désigne ici ce que l’on montre. À la fin de كِتَابِي, le son long « ī » indique que le livre est à moi. Essaie avec قَلَمِي (qalamī) : هَذَا قَلَمِي signifie « Voici mon stylo ».'}
 ]},
 {id:'hadiths',topic:'Hadiths',title:'Trois paroles à vivre',color:'#655187',pages:[
  {title:'L’intention',ar:'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ',meaning:'Les actes valent selon les intentions.',body:'Avant d’aider quelqu’un, demande-toi pourquoi tu le fais. Si tu rapportes un livre perdu, est-ce pour recevoir des compliments ou pour rendre service ? Ce début de hadith invite à examiner ce qui motive notre geste.',source:'Sahih al-Bukhari, 1 · extrait'},
  {title:'Souhaiter du bien',ar:'لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ',meaning:'La foi de chacun s’accomplit lorsqu’il aime pour son frère ce qu’il aime pour lui-même.',body:'Imagine que tu arrives seul sur le terrain de basket. Tu aimerais que les autres te proposent de jouer. La prochaine fois que tu vois quelqu’un attendre à l’écart, invite-le dans ton équipe.',source:'Sahih al-Bukhari, 13'},
  {title:'Choisir ses mots',ar:'وَمَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ',meaning:'Que celui qui croit en Allah et au Jour dernier dise du bien ou garde le silence.',body:'Ton camarade hésite en lisant. Au lieu de te moquer, laisse-lui le temps de finir. Tu peux ensuite lui demander s’il souhaite de l’aide. Quelle parole aimerais-tu entendre à sa place ?',source:'Sahih al-Bukhari, 6018 · extrait'}
 ]},
 {id:'coran',topic:'Coran',title:'Deux courtes sourates',color:'#17536a',pages:[
  {title:'Al-Ikhlās · 1 et 2',ar:'قُلْ هُوَ اللَّهُ أَحَدٌ ۝١\nاللَّهُ الصَّمَدُ ۝٢',meaning:'Dis : Il est Allah, l’Unique. Allah, Celui dont tous dépendent.',body:'Cette sourate comporte quatre versets. Le premier proclame l’unicité d’Allah. Le deuxième nous rappelle que toute créature a besoin de Lui.',source:'Coran 112:1–2'},
  {title:'Al-Ikhlās · 3 et 4',ar:'لَمْ يَلِدْ وَلَمْ يُولَدْ ۝٣\nوَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ ۝٤',meaning:'Il n’a pas engendré et n’a pas été engendré. Et nul n’est Son égal.',body:'Relis les quatre versets. Remarques-tu le mot أَحَدٌ à la fin du premier et du dernier verset ?',source:'Coran 112:3–4'},
  {title:'Al-ʿAṣr · 1 et 2',ar:'وَالْعَصْرِ ۝١\nإِنَّ الْإِنْسَانَ لَفِي خُسْرٍ ۝٢',meaning:'Par le temps ! L’être humain est certes en perdition.',body:'Comment as-tu utilisé ton temps aujourd’hui ? Le dernier verset précise qui échappe à cette perte.',source:'Coran 103:1–2'},
  {title:'Al-ʿAṣr · 3',ar:'إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ ۝٣',meaning:'Sauf ceux qui croient, font de bonnes œuvres, se recommandent mutuellement la vérité et se recommandent mutuellement la patience.',body:'Cherche les quatre qualités citées. Lorsque tu encourages un ami qui apprend à lire, tu peux déjà t’exercer à la patience.',source:'Coran 103:3'}
 ]},
 {id:'invocations',topic:'Invocations',title:'Des mots pour invoquer Allah',color:'#89591d',pages:[
  {title:'Demander le savoir',ar:'رَبِّ زِدْنِي عِلْمًا',reading:'Rabbi zidnī ʿilmā',meaning:'Seigneur, augmente mon savoir.',body:'Tu peux prononcer cette invocation avant une leçon. Le mot عِلْم signifie « savoir ». Choisis ensuite une chose que tu aimerais mieux comprendre.',source:'Coran 20:114 · fin du verset'},
  {title:'Demander le bien',ar:'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',reading:'Rabbanā ātinā fi d-dunyā ḥasanatan wa fi l-ākhirati ḥasanatan wa qinā ʿadhāba n-nār',meaning:'Notre Seigneur, accorde-nous le bien ici-bas et le bien dans l’au-delà, et préserve-nous du châtiment du Feu.',body:'Le mot حَسَنَةً revient deux fois. Retrouve-le dans les deux parties de cette demande.',source:'Coran 2:201 · extrait'},
  {title:'Pour mes parents et les croyants',ar:'رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ',reading:'Rabbanā ighfir lī wa li-wālidayya wa lil-muʾminīna yawma yaqūmu l-ḥisāb',meaning:'Notre Seigneur, pardonne-moi, ainsi qu’à mes parents et aux croyants, le jour où les comptes seront rendus.',body:'Cette invocation d’Ibrahim commence par une demande pour lui-même, puis inclut ses parents et les croyants.',source:'Coran 14:41'}
 ]}
]
