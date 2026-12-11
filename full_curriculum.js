    /* ==========================================================================
       4. CEFR MULTILINGUAL CURRICULUM ENGINE (A1, A2, B1, B2)
       ========================================================================== */
    const CEFR_SECTIONS = [
      { id: 'A1', name: 'Bölüm 1: A1 Başlangıç (Explorer)', subtitle: 'Temel Selamlaşma, Kendini Tanıtma, Sayılar & Sipariş', minLevel: 1, color: '#6366F1' },
      { id: 'A2', name: 'Bölüm 2: A2 Temel İletişim (Pioneer)', subtitle: 'Geçmiş Zaman, Alışveriş, Şehirde Ulaşım & Sağlık', minLevel: 4, color: '#10B981' },
      { id: 'B1', name: 'Bölüm 3: B1 Orta Düzey (Adventurer)', subtitle: 'Gelecek Planları, İş & Meslekler, Fikirler & Seyahat', minLevel: 8, color: '#F59E0B' },
      { id: 'B2', name: 'Bölüm 4: B2 İleri & Akıcılık (Master)', subtitle: 'Deyimler, Medya & Tartışma, Bilim & Felsefe', minLevel: 14, color: '#EC4899' }
    ];

    const CurriculumEngine = {
      getSections() {
        return CEFR_SECTIONS;
      },

      // Grammatical rules in Turkish specific to each target language and CEFR level
      _grammarRules: {
        'es': {
          'A1': "İspanyolca'da nezaket ifadeleri ve temel selamlama cümleleri günlük iletişimin anahtarıdır. 'Ser' (kalıcı özellikler/kimlik) ve 'Estar' (geçici durumlar/konum) ayrımına dikkat edilmelidir. İsimlerin cinsiyeti (eril: el/-o, dişil: la/-a) sıfat ve belirteçleri doğrudan belirler.",
          'A2': "Geçmiş zaman için 'Pretérito Indefinido' (tamamlanmış eylemler: hablé, comí, fui) kullanılır. Düzensiz fiil köklerine (ir/ser -> fui, tener -> tuve, hacer -> hice, estar -> estuve) ve sıfat derecelendirmelerine (más... que) dikkat edilmelidir.",
          'B1': "Gelecek zaman için fiil köküne '-é, -ás, -á, -emos, -án' eklenir (hablaré, viajaré). Fikir belirtirken 'En mi opinión...' veya 'Creo que...' kullanılır. 'Por' (neden/araç) ve 'Para' (amaç/hedef) ayrımı önemlidir.",
          'B2': "Dilek-şart kipi (Subjuntivo / Subjunctive) arzu, şüphe, duygu ve varsayım cümlelerinde zorunludur: 'Si tuviera más tiempo, viajaría por el mundo' (Daha çok vaktim olsa dünyayı gezerdim). Kültürel deyimler ve dolaylı anlatım ustalığı pekiştirir."
        },
        'en': {
          'A1': "İngilizce'de selamlama ve kendini tanıtma için 'to be' (am/is/are) yardımcı fiili ve 'have/has' sahiplik fiili temeldir. Cümle dizilimi Özne + Yüklem + Nesne (SVO) şeklindedir. İsimlerin çoğulu genellikle '-s/-es' takısıyla yapılır.",
          'A2': "Geçmiş zaman (Simple Past) için düzenli fiillere '-ed' eklenir (worked, played); düzensiz fiiller ise ikinci hallerini alır (go -> went, see -> saw, buy -> bought). Karşılaştırmalarda sıfatlara '-er' veya 'more' gelir.",
          'B1': "Gelecek planları için 'will' (anlık karar/tahmin) veya 'be going to' (planlı eylemler) kullanılır. Fikir bildirirken 'In my opinion' veya 'I believe that' kalıpları tercih edilir. Zaman bağlaçları (when, while, as soon as) cümleleri bağlar.",
          'B2': "Varsayım ve koşul cümlelerinde 'Second & Third Conditionals' kullanılır: 'If I had more time, I would travel the world'. Deyimsel ifadeler (idioms), phrasal verbs ve devrik cümleler (inversion) akıcı ustalığın göstergesidir."
        },
        'de': {
          'A1': "Almanca'da bütün isimler büyük harfle başlar (der Tisch, die Lampe, das Buch). Üç cinsiyet vardır: der (eril), die (dişil), das (nötr). Selamlaşmada 'Guten Tag/Morgen/Abend' kullanılır. Fiil düz cümlelerde 2. pozisyondadır.",
          'A2': "Geçmiş zaman konuşma dilinde genellikle 'Perfekt' ile yapılır: 'haben/sein' yardımcı fiili + cümlenin en sonuna giden 'Partizip II' (ge-kauf-t, ge-gang-en). Akkusativ (-i hali) ve Dativ (-e hali) edatlarına dikkat edilmelidir.",
          'B1': "Gelecek zaman için 'werden' + mastar kullanılır (Ich werde lernen). Yan cümlelerde bağlaçlardan sonra (weil, dass, wenn, obwohl) fiil cümlenin en sonuna gider. Fikir bildirirken 'Meiner Meinung nach...' kullanılır.",
          'B2': "Varsayım ve dilekler için 'Konjunktiv II' kullanılır: 'Wenn ich mehr Zeit hätte, würde ich reisen' (Daha çok vaktim olsa seyahat ederdim). Pasif yapılar (Passiv) ve deyimler ileri düzey akıcılığı sağlar."
        },
        'fr': {
          'A1': "Fransızca'da isimler eril (le/un) veya dişil (la/une) olarak ayrılır. Selamlaşmada 'tu' (samimi) ve 'vous' (kibar/resmi) ayrımı çok kritiktir. Aksan işaretleri (é, è, ê, ç) telaffuz ve anlamı doğrudan değiştirir.",
          'A2': "Geçmiş zaman 'Passé Composé' (avoir/être yardımcı fiili + participe passé) ile ifade edilir: 'J'ai parlé', 'Je suis allé'. Hareket ve dönüşlü fiillerde 'être' kullanılır ve özneyle cinsiyet/çoğulluk uyumu sağlanır.",
          'B1': "Gelecek zaman (Futur Simple) için fiil mastarına '-ai, -as, -a, -ons, -ez, -ont' eklenir (je voyagerai). Fikir bildirirken 'À mon avis...' kalıbı kullanılır. Dolaylı zamirler (lui, leur, y, en) cümle akışını zenginleştirir.",
          'B2': "Dilek, duygu ve zorunluluk bildiren ifadelerden sonra 'Subjonctif' kipi zorunludur: 'Il faut que...', 'Bien que...'. 'Si' koşul cümleleri ile varsayımlar kurulur ('Si j'avais le temps, je voyagerais')."
        },
        'it': {
          'A1': "İtalyanca'da 'Ciao' hem merhaba hem hoşça kal anlamında samimi ortamlarda kullanılır; resmi ortamlarda 'Buongiorno' ve 'Buonasera' tercih edilir. İsimler genellikle -o (eril) ve -a (dişil) ile biter; çoğulları -i ve -e olur.",
          'A2': "Geçmiş zaman için 'Passato Prossimo' (avere/essere + participio passato) kullanılır: 'Ho mangiato', 'Sono andato'. Doğrudan ve dolaylı nesne zamirleri (mi, ti, lo, la, gli, le) fiilden önce gelir.",
          'B1': "Gelecek zaman için fiil köküne '-ò, -ai, -à, -emo, -ete, -anno' eklenir (viaggerò, parlerò). Fikir belirtirken 'Secondo me...' veya 'Penso che...' kullanılır.",
          'B2': "Varsayım ve arzularda 'Congiuntivo' (Dilek kipi) ve 'Condizionale' uyumu esastır: 'Se avessi più tempo, viaggerei per il mondo'. Zengin İtalyan deyimleri anlatıma derinlik katar."
        },
        'ja': {
          'A1': "Japonca'da selamlaşmalar zamana göre değişir: Sabah (おはようございます - Ohayou gozaimasu), Gün ortası (こんにちは - Konnichiwa), Akşam (こんばんは - Konbanwa). Cümle sonundaki 'desu/masu' nezaket ve saygı bildirir.",
          'A2': "Fiillerin geçmiş zamanı kibar dilde '~mashita' (tabemashita = yedim), olumsuzu '~masen deshita' ile yapılır. 'wa' (konu), 'ga' (özne), 'o' (nesne), 'ni' (yön/zaman), 'de' (araç/yer) parçacıkları (joshi) cümlenin temelidir.",
          'B1': "Gelecek zaman için şimdiki zaman kalıpları zaman zarflarıyla kullanılır veya niyet bildiren '~tsumori desu' eklenir. Fikir bildirirken cümlenin sonuna '~to omoimasu' (bence/diye düşünüyorum) getirilir.",
          'B2': "Varsayım ve koşul için '~tara' veya '~ba' yapıları kullanılır. İleri düzeyde saygı dili (Keigo: Sonkeigo ve Kenjougo) ile dört karakterli deyimler (Yojijukugo) akıcılığın zirvesidir."
        },
        'ru': {
          'A1': "Rusça Kiril alfabesiyle yazılır. 'Привет' (Privet) samimi, 'Здравствуйте' (Zdravstvuyte) resmi selamlaşmadır. İsimler eril (sessiz harf/-й), dişil (-а/-я) ve nötr (-о/-е) olmak üzere üç cinse ayrılır.",
          'A2': "Geçmiş zaman fiilleri öznenin cinsiyetine göre çekimlenir: eril (-л), dişil (-ла), nötr (-ло), çoğul (-ли) (я читал / я читала = okudum). 6 ismin hali (padej) kelimelerin cümle içindeki görevini belirler.",
          'B1': "Gelecek zaman tamamlanmamış eylemlerde 'быть + mastar' (я буду учить), tamamlanmış eylemlerde doğrudan çekimle (я выучу) yapılır. Fikir belirtirken 'По моему мнению...' kullanılır.",
          'B2': "Varsayım kipi geçmiş zaman fiili + 'бы' parçacığı ile oluşturulur: 'Если бы у меня было время, я бы путешествовал'. Rus deyimleri ve atasözleri kültürel derinliği temsil eder."
        },
        'tr': {
          'A1': "Türkçe sondan eklemeli bir dildir. Büyük ve küçük ünlü uyumu kelime türetimi ve çekimlerinde kuraldır. Cümle dizilimi genellikle Özne + Nesne + Yüklem (SOV) şeklindedir. Selamlaşmada 'Merhaba', 'Günaydın', 'İyi akşamlar' kullanılır.",
          'A2': "Görülen geçmiş zaman için '-dı/-di/-du/-dü', duyulan geçmiş zaman için '-mış/-miş/-muş/-müş' ekleri kullanılır. İsim hal ekleri (-e yönelme, -i belirtme, -de bulunma, -den ayrılma) cümle anlamını kurar.",
          'B1': "Gelecek zaman için '-ecek/-acak' eki kullanılır (öğreneceğim, gideceğim). Fikir belirtirken 'Bence...', 'Bana göre...', 'Görüşüme göre...' kalıpları tercih edilir.",
          'B2': "Şart kipi '-se/-sa' ile varsayımlar ve hipotezler kurulur: 'Daha çok vaktim olsa dünyayı gezerdim'. Zengin atasözleri ve deyimler anlatıma güç katar."
        }
      },

      // Fallback grammar for all other languages
      _getGrammarRule(langCode, sectionId) {
        const langRules = this._grammarRules[langCode];
        if (langRules && langRules[sectionId]) return langRules[sectionId];
        const L = LANGUAGES_DB.find(l => l.code === langCode) || { name: 'Hedef dil' };
        if (sectionId === 'A1') return `${L.name} öğreniminde temel selamlaşma, kendini tanıtma ve nezaket ifadeleri iletişimin temel taşıdır. Kelimelerin telaffuzuna ve temel cümle yapısına odaklanın.`;
        if (sectionId === 'A2') return `${L.name} A2 seviyesinde geçmiş zaman yapıları, alışveriş cümleleri ve günlük hayatta ihtiyaç duyulan yön/ulaşım ifadeleri pekiştirilir.`;
        if (sectionId === 'B1') return `${L.name} B1 seviyesinde gelecek planları, mesleki ifadeler ve kişisel fikirleri akıcı şekilde aktarabilme becerisi kazanılır.`;
        return `${L.name} B2 seviyesinde kültürel deyimler, şartlı cümleler ve soyut tartışma kalıpları ile doğal akıcılık hedeflenir.`;
      },
      _lexicon: {
        'es': {
          hello: 'Hola', goodbye: 'Adiós', thanks: 'Gracias', please: 'Por favor', morning: 'Buenos días',
          howAreYou: '¿Cómo estás?', howAreYouWords: ['¿Cómo', 'estás?'], myNameIs: 'Me llamo Alex', myNameIsWords: ['Me', 'llamo', 'Alex'],
          one: 'Uno', three: 'Tres', five: 'Cinco', ten: 'Diez', red: 'Rojo', blue: 'Azul', green: 'Verde',
          father: 'Padre', mother: 'Madre', brother: 'Hermano',
          bread: 'Pan', water: 'Agua', coffee: 'Café', milk: 'Leche',
          coffeePlease: 'Un café, por favor', theBill: 'La cuenta, por favor',
          cat: 'Gato', dog: 'Perro', bird: 'Pájaro',
          shirt: 'Camisa', shoes: 'Zapatos',
          house: 'Casa', kitchen: 'Cocina',
          wakeUp: 'Despertarse', breakfast: 'Desayunar',
          rain: 'Lluvia', sun: 'Sol', hot: 'Calor',
          head: 'Cabeza', hand: 'Mano', eye: 'Ojo',
          bus: 'Autobús', train: 'Tren', station: 'Estación',
          howMuch: '¿Cuánto cuesta?', passport: 'Pasaporte', hotel: 'Hotel', bookRoom: 'Quiero reservar una habitación',
          doctor: 'Médico', teacher: 'Profesor', engineer: 'Ingeniero',
          read: 'Leer', swim: 'Nadar', music: 'Música',
          menu: 'Menú', tip: 'Propina', soup: 'Sopa',
          yesterday: 'Ayer', wentPark: 'Ayer fui al parque',
          tomorrow: 'Mañana', learnLang: 'El próximo año aprenderé un nuevo idioma',
          happy: 'Feliz', sad: 'Triste',
          computer: 'Computadora', phone: 'Teléfono',
          exam: 'Examen', library: 'Biblioteca',
          fever: 'Fiebre', pharmacy: 'Farmacia',
          meeting: 'Reunión', resume: 'Curriculum',
          news: 'Noticias', newspaper: 'Periódico',
          party: 'Fiesta', tradition: 'Costumbre',
          opinion: 'En mi opinión', agree: 'Estoy de acuerdo',
          idiomEasy: 'Pan comido', idiomExpensive: 'Cuesta un ojo de la cara', idiomLuck: 'Mucha suerte',
          subjunctiveHypo: 'Si tuviera más tiempo viajaría por el mundo',
          however: 'Sin embargo', therefore: 'Por lo tanto',
          think: 'Pensar', freedom: 'Libertad'
        },
        'en': {
          hello: 'Hello', goodbye: 'Goodbye', thanks: 'Thank you', please: 'Please', morning: 'Good morning',
          howAreYou: 'How are you?', howAreYouWords: ['How', 'are', 'you?'], myNameIs: 'My name is Alex', myNameIsWords: ['My', 'name', 'is', 'Alex'],
          one: 'One', three: 'Three', five: 'Five', ten: 'Ten', red: 'Red', blue: 'Blue', green: 'Green',
          father: 'Father', mother: 'Mother', brother: 'Brother',
          bread: 'Bread', water: 'Water', coffee: 'Coffee', milk: 'Milk',
          coffeePlease: 'A coffee, please', theBill: 'The bill, please',
          cat: 'Cat', dog: 'Dog', bird: 'Bird',
          shirt: 'Shirt', shoes: 'Shoes',
          house: 'House', kitchen: 'Kitchen',
          wakeUp: 'Wake up', breakfast: 'Have breakfast',
          rain: 'Rain', sun: 'Sun', hot: 'Hot',
          head: 'Head', hand: 'Hand', eye: 'Eye',
          bus: 'Bus', train: 'Train', station: 'Station',
          howMuch: 'How much is it?', passport: 'Passport', hotel: 'Hotel', bookRoom: 'I want to book a room',
          doctor: 'Doctor', teacher: 'Teacher', engineer: 'Engineer',
          read: 'Read', swim: 'Swim', music: 'Music',
          menu: 'Menu', tip: 'Tip', soup: 'Soup',
          yesterday: 'Yesterday', wentPark: 'Yesterday I went to the park',
          tomorrow: 'Tomorrow', learnLang: 'Next year I will learn a new language',
          happy: 'Happy', sad: 'Sad',
          computer: 'Computer', phone: 'Phone',
          exam: 'Exam', library: 'Library',
          fever: 'Fever', pharmacy: 'Pharmacy',
          meeting: 'Meeting', resume: 'Resume',
          news: 'News', newspaper: 'Newspaper',
          party: 'Festival', tradition: 'Tradition',
          opinion: 'In my opinion', agree: 'I agree',
          idiomEasy: 'Piece of cake', idiomExpensive: 'Costs an arm and a leg', idiomLuck: 'Break a leg',
          subjunctiveHypo: 'If I had more time I would travel the world',
          however: 'However', therefore: 'Therefore',
          think: 'To think', freedom: 'Freedom'
        },
        'de': {
          hello: 'Hallo', goodbye: 'Tschüss', thanks: 'Danke', please: 'Bitte', morning: 'Guten Morgen',
          howAreYou: 'Wie geht es dir?', howAreYouWords: ['Wie', 'geht', 'es', 'dir?'], myNameIs: 'Ich heiße Alex', myNameIsWords: ['Ich', 'heiße', 'Alex'],
          one: 'Eins', three: 'Drei', five: 'Fünf', ten: 'Zehn', red: 'Rot', blue: 'Blau', green: 'Grün',
          father: 'Vater', mother: 'Mutter', brother: 'Bruder',
          bread: 'Brot', water: 'Wasser', coffee: 'Kaffee', milk: 'Milch',
          coffeePlease: 'Einen Kaffee, bitte', theBill: 'Die Rechnung, bitte',
          cat: 'Katze', dog: 'Hund', bird: 'Vogel',
          shirt: 'Hemd', shoes: 'Schuhe',
          house: 'Haus', kitchen: 'Küche',
          wakeUp: 'Aufwachen', breakfast: 'Frühstücken',
          rain: 'Regen', sun: 'Sonne', hot: 'Heiß',
          head: 'Kopf', hand: 'Hand', eye: 'Auge',
          bus: 'Bus', train: 'Zug', station: 'Bahnhof',
          howMuch: 'Wie viel kostet das?', passport: 'Reisepass', hotel: 'Hotel', bookRoom: 'Ich möchte ein Zimmer buchen',
          doctor: 'Arzt', teacher: 'Lehrer', engineer: 'Ingenieur',
          read: 'Lesen', swim: 'Schwimmen', music: 'Musik',
          menu: 'Speisekarte', tip: 'Trinkgeld', soup: 'Suppe',
          yesterday: 'Gestern', wentPark: 'Gestern ging ich in den Park',
          tomorrow: 'Morgen', learnLang: 'Nächstes Jahr lerne ich eine neue Sprache',
          happy: 'Glücklich', sad: 'Traurig',
          computer: 'Computer', phone: 'Telefon',
          exam: 'Prüfung', library: 'Bibliothek',
          fever: 'Fieber', pharmacy: 'Apotheke',
          meeting: 'Besprechung', resume: 'Lebenslauf',
          news: 'Nachrichten', newspaper: 'Zeitung',
          party: 'Fest', tradition: 'Tradition',
          opinion: 'Meiner Meinung nach', agree: 'Ich stimme zu',
          idiomEasy: 'Ein Kinderspiel', idiomExpensive: 'Ein Vermögen kosten', idiomLuck: 'Hals- und Beinbruch',
          subjunctiveHypo: 'Wenn ich mehr Zeit hätte würde ich die Welt bereisen',
          however: 'Jedoch', therefore: 'Daher',
          think: 'Denken', freedom: 'Freiheit'
        },
        'fr': {
          hello: 'Bonjour', goodbye: 'Au revoir', thanks: 'Merci', please: "S'il vous plaît", morning: 'Bonjour',
          howAreYou: 'Comment vas-tu ?', howAreYouWords: ['Comment', 'vas-tu', '?'], myNameIs: "Je m'appelle Alex", myNameIsWords: ['Je', "m'appelle", 'Alex'],
          one: 'Un', three: 'Trois', five: 'Cinq', ten: 'Dix', red: 'Rouge', blue: 'Bleu', green: 'Vert',
          father: 'Père', mother: 'Mère', brother: 'Frère',
          bread: 'Pain', water: 'Eau', coffee: 'Café', milk: 'Lait',
          coffeePlease: "Un café, s'il vous plaît", theBill: "L'addition, s'il vous plaît",
          cat: 'Chat', dog: 'Chien', bird: 'Oiseau',
          shirt: 'Chemise', shoes: 'Chaussures',
          house: 'Maison', kitchen: 'Cuisine',
          wakeUp: 'Se réveiller', breakfast: 'Prendre le petit déjeuner',
          rain: 'Pluie', sun: 'Soleil', hot: 'Chaud',
          head: 'Tête', hand: 'Main', eye: 'Œil',
          bus: 'Bus', train: 'Train', station: 'Gare',
          howMuch: 'Combien ça coûte ?', passport: 'Passeport', hotel: 'Hôtel', bookRoom: 'Je veux réserver une chambre',
          doctor: 'Médecin', teacher: 'Professeur', engineer: 'Ingénieur',
          read: 'Lire', swim: 'Nager', music: 'Musique',
          menu: 'Menu', tip: 'Pourboire', soup: 'Soupe',
          yesterday: 'Hier', wentPark: 'Hier je suis allé au parc',
          tomorrow: 'Demain', learnLang: "L'année prochaine j'apprendrai une nouvelle langue",
          happy: 'Heureux', sad: 'Triste',
          computer: 'Ordinateur', phone: 'Téléphone',
          exam: 'Examen', library: 'Bibliothèque',
          fever: 'Fièvre', pharmacy: 'Pharmacie',
          meeting: 'Réunion', resume: 'CV',
          news: 'Actualités', newspaper: 'Journal',
          party: 'Fête', tradition: 'Coutume',
          opinion: 'À mon avis', agree: "D'accord",
          idiomEasy: "C'est du gâteau", idiomExpensive: 'Coûter les yeux de la tête', idiomLuck: 'Bonne chance',
          subjunctiveHypo: 'Si j avais plus de temps je voyagerais dans le monde',
          however: 'Cependant', therefore: 'Par conséquent',
          think: 'Penser', freedom: 'Liberté'
        },
        'it': {
          hello: 'Ciao', goodbye: 'Arrivederci', thanks: 'Grazie', please: 'Per favore', morning: 'Buongiorno',
          howAreYou: 'Come stai?', howAreYouWords: ['Come', 'stai?'], myNameIs: 'Mi chiamo Alex', myNameIsWords: ['Mi', 'chiamo', 'Alex'],
          one: 'Uno', three: 'Tre', five: 'Cinque', ten: 'Dieci', red: 'Rosso', blue: 'Blu', green: 'Verde',
          father: 'Padre', mother: 'Madre', brother: 'Fratello',
          bread: 'Pane', water: 'Acqua', coffee: 'Caffè', milk: 'Latte',
          coffeePlease: 'Un caffè, per favore', theBill: 'Il conto, per favore',
          cat: 'Gatto', dog: 'Cane', bird: 'Uccello',
          shirt: 'Camicia', shoes: 'Scarpe',
          house: 'Casa', kitchen: 'Cucina',
          wakeUp: 'Svegliarsi', breakfast: 'Fare colazione',
          rain: 'Pioggia', sun: 'Sole', hot: 'Caldo',
          head: 'Testa', hand: 'Mano', eye: 'Occhio',
          bus: 'Autobus', train: 'Treno', station: 'Stazione',
          howMuch: 'Quanto costa?', passport: 'Passaporto', hotel: 'Hotel', bookRoom: 'Voglio prenotare una camera',
          doctor: 'Medico', teacher: 'Insegnante', engineer: 'Ingegnere',
          read: 'Leggere', swim: 'Nuotare', music: 'Musica',
          menu: 'Menu', tip: 'Mancia', soup: 'Zuppa',
          yesterday: 'Ieri', wentPark: 'Ieri sono andato al parco',
          tomorrow: 'Domani', learnLang: "L'anno prossimo imparerò una nuova lingua",
          happy: 'Felice', sad: 'Triste',
          computer: 'Computer', phone: 'Telefono',
          exam: 'Esame', library: 'Biblioteca',
          fever: 'Febbre', pharmacy: 'Farmacia',
          meeting: 'Riunione', resume: 'Curriculum',
          news: 'Notizie', newspaper: 'Giornale',
          party: 'Festa', tradition: 'Tradizione',
          opinion: 'Secondo me', agree: "D'accordo",
          idiomEasy: 'Un gioco da ragazzi', idiomExpensive: 'Costare un occhio della testa', idiomLuck: 'In bocca al lupo',
          subjunctiveHypo: 'Se avessi più tempo viaggerei per il mondo',
          however: 'Tuttavia', therefore: 'Pertanto',
          think: 'Pensare', freedom: 'Libertà'
        },
        'ja': {
          hello: 'こんにちは', goodbye: 'さようなら', thanks: 'ありがとう', please: 'お願いします', morning: 'おはようございます',
          howAreYou: 'お元気ですか？', howAreYouWords: ['お元気ですか', '？'], myNameIs: '私の名前はアレックスです', myNameIsWords: ['私の', '名前は', 'アレックスです'],
          one: '一', three: '三', five: '五', ten: '十', red: '赤', blue: '青', green: '緑',
          father: '父', mother: '母', brother: '兄',
          bread: 'パン', water: '水', coffee: 'コーヒー', milk: '牛乳',
          coffeePlease: 'コーヒーをください', theBill: 'お会計をお願いします',
          cat: '猫', dog: '犬', bird: '鳥',
          shirt: 'シャツ', shoes: '靴',
          house: '家', kitchen: '台所',
          wakeUp: '起きる', breakfast: '朝食を食べる',
          rain: '雨', sun: '太陽', hot: '暑い',
          head: '頭', hand: '手', eye: '目',
          bus: 'バス', train: '電車', station: '駅',
          howMuch: 'いくらですか？', passport: 'パスポート', hotel: 'ホテル', bookRoom: '部屋を予約したいです',
          doctor: '医者', teacher: '先生', engineer: 'エンジニア',
          read: '読む', swim: '泳ぐ', music: '音楽',
          menu: 'メニュー', tip: 'チップ', soup: 'スープ',
          yesterday: '昨日', wentPark: '昨日公園に行きました',
          tomorrow: '明日', learnLang: '来年新しい言語を学びます',
          happy: '嬉しい', sad: '悲しい',
          computer: 'コンピューター', phone: '電話',
          exam: '試験', library: '図書館',
          fever: '熱', pharmacy: '薬局',
          meeting: '会議', resume: '履歴書',
          news: 'ニュース', newspaper: '新聞',
          party: '祭り', tradition: '伝統',
          opinion: '私の意見では', agree: '同感です',
          idiomEasy: '朝飯前', idiomExpensive: '目玉が飛び出るほど高い', idiomLuck: '頑張って',
          subjunctiveHypo: 'もっと時間があれば世界中を旅したいです',
          however: 'しかし', therefore: 'したがって',
          think: '考える', freedom: '自由'
        },
        'ru': {
          hello: 'Привет', goodbye: 'До свидания', thanks: 'Спасибо', please: 'Пожалуйста', morning: 'Доброе утро',
          howAreYou: 'Как дела?', howAreYouWords: ['Как', 'дела?'], myNameIs: 'Меня зовут Алекс', myNameIsWords: ['Меня', 'зовут', 'Алекс'],
          one: 'Один', three: 'Три', five: 'Пять', ten: 'Десять', red: 'Красный', blue: 'Синий', green: 'Зелёный',
          father: 'Отец', mother: 'Мать', brother: 'Брат',
          bread: 'Хлеб', water: 'Вода', coffee: 'Кофе', milk: 'Молоко',
          coffeePlease: 'Кофе, пожалуйста', theBill: 'Счёт, пожалуйста',
          cat: 'Кот', dog: 'Собака', bird: 'Птица',
          shirt: 'Рубашка', shoes: 'Обувь',
          house: 'Дом', kitchen: 'Кухня',
          wakeUp: 'Просыпаться', breakfast: 'Завтракать',
          rain: 'Дождь', sun: 'Солнце', hot: 'Жарко',
          head: 'Голова', hand: 'Рука', eye: 'Глаз',
          bus: 'Автобус', train: 'Поезд', station: 'Станция',
          howMuch: 'Сколько это стоит?', passport: 'Паспорт', hotel: 'Отель', bookRoom: 'Я хочу забронировать номер',
          doctor: 'Врач', teacher: 'Учитель', engineer: 'Инженер',
          read: 'Читать', swim: 'Плавать', music: 'Музыка',
          menu: 'Меню', tip: 'Чаевые', soup: 'Суп',
          yesterday: 'Вчера', wentPark: 'Вчера я ходил в парк',
          tomorrow: 'Завтра', learnLang: 'В следующем году я выучу новый язык',
          happy: 'Счастливый', sad: 'Грустный',
          computer: 'Компьютер', phone: 'Телефон',
          exam: 'Экзамен', library: 'Библиотека',
          fever: 'Жар', pharmacy: 'Аптека',
          meeting: 'Встреча', resume: 'Резюме',
          news: 'Новости', newspaper: 'Газета',
          party: 'Праздник', tradition: 'Традиция',
          opinion: 'По моему мнению', agree: 'Я согласен',
          idiomEasy: 'Проще простого', idiomExpensive: 'Стоит целое состояние', idiomLuck: 'Ни пуха ни пера',
          subjunctiveHypo: 'Если бы у меня было время я бы путешествовал по миру',
          however: 'Однако', therefore: 'Поэтому',
          think: 'Думать', freedom: 'Свобода'
        },
        'tr': {
          hello: 'Merhaba', goodbye: 'Hoşça kal', thanks: 'Teşekkürler', please: 'Lütfen', morning: 'Günaydın',
          howAreYou: 'Nasılsın?', howAreYouWords: ['Nasılsın', '?'], myNameIs: 'Benim adım Alex', myNameIsWords: ['Benim', 'adım', 'Alex'],
          one: 'Bir', three: 'Üç', five: 'Beş', ten: 'On', red: 'Kırmızı', blue: 'Mavi', green: 'Yeşil',
          father: 'Baba', mother: 'Anne', brother: 'Kardeş',
          bread: 'Ekmek', water: 'Su', coffee: 'Kahve', milk: 'Süt',
          coffeePlease: 'Bir kahve, lütfen', theBill: 'Hesap, lütfen',
          cat: 'Kedi', dog: 'Köpek', bird: 'Kuş',
          shirt: 'Gömlek', shoes: 'Ayakkabı',
          house: 'Ev', kitchen: 'Mutfak',
          wakeUp: 'Uyanmak', breakfast: 'Kahvaltı yapmak',
          rain: 'Yağmur', sun: 'Güneş', hot: 'Sıcak',
          head: 'Baş/Kafa', hand: 'El', eye: 'Göz',
          bus: 'Otobüs', train: 'Tren', station: 'İstasyon',
          howMuch: 'Ne kadar?', passport: 'Pasaport', hotel: 'Otel', bookRoom: 'Oda ayırtmak istiyorum',
          doctor: 'Doktor', teacher: 'Öğretmen', engineer: 'Mühendis',
          read: 'Okumak', swim: 'Yüzmek', music: 'Müzik',
          menu: 'Menü', tip: 'Bahşiş', soup: 'Çorba',
          yesterday: 'Dün', wentPark: 'Dün parka gittim',
          tomorrow: 'Yarın', learnLang: 'Gelecek yıl yeni bir dil öğreneceğim',
          happy: 'Mutlu', sad: 'Üzgün',
          computer: 'Bilgisayar', phone: 'Telefon',
          exam: 'Sınav', library: 'Kütüphane',
          fever: 'Ateş', pharmacy: 'Eczane',
          meeting: 'Toplantı', resume: 'Özgeçmiş',
          news: 'Haberler', newspaper: 'Gazete',
          party: 'Kutlama', tradition: 'Gelenek',
          opinion: 'Bence', agree: 'Katılıyorum',
          idiomEasy: 'Çocuk oyuncağı', idiomExpensive: 'Ateş pahası', idiomLuck: 'Bol şans',
          subjunctiveHypo: 'Daha çok vaktim olsa dünyayı gezerdim',
          however: 'Ancak', therefore: 'Bu yüzden',
          think: 'Düşünmek', freedom: 'Özgürlük'
        }
      },
      _getLexicon(langCode) {
        if (this._lexicon[langCode]) return this._lexicon[langCode];
        const L = LANGUAGES_DB.find(l => l.code === langCode) || { name: 'Hedef dil', native: 'Language' };
        return {
          hello: L.native + ' Hello', goodbye: 'Goodbye', thanks: 'Thanks', please: 'Please', morning: 'Good morning',
          howAreYou: 'How are you?', howAreYouWords: ['How', 'are', 'you?'], myNameIs: 'My name is Alex', myNameIsWords: ['My', 'name', 'is', 'Alex'],
          one: '1', three: '3', five: '5', ten: '10', red: 'Red', blue: 'Blue', green: 'Green',
          father: 'Father', mother: 'Mother', brother: 'Brother',
          bread: 'Bread', water: 'Water', coffee: 'Coffee', milk: 'Milk',
          coffeePlease: 'Coffee please', theBill: 'Bill please',
          cat: 'Cat', dog: 'Dog', bird: 'Bird',
          shirt: 'Shirt', shoes: 'Shoes',
          house: 'House', kitchen: 'Kitchen',
          wakeUp: 'Wake up', breakfast: 'Breakfast',
          rain: 'Rain', sun: 'Sun', hot: 'Hot',
          head: 'Head', hand: 'Hand', eye: 'Eye',
          bus: 'Bus', train: 'Train', station: 'Station',
          howMuch: 'How much?', passport: 'Passport', hotel: 'Hotel', bookRoom: 'Book a room',
          doctor: 'Doctor', teacher: 'Teacher', engineer: 'Engineer',
          read: 'Read', swim: 'Swim', music: 'Music',
          menu: 'Menu', tip: 'Tip', soup: 'Soup',
          yesterday: 'Yesterday', wentPark: 'Went to park',
          tomorrow: 'Tomorrow', learnLang: 'Learn language',
          happy: 'Happy', sad: 'Sad',
          computer: 'Computer', phone: 'Phone',
          exam: 'Exam', library: 'Library',
          fever: 'Fever', pharmacy: 'Pharmacy',
          meeting: 'Meeting', resume: 'CV',
          news: 'News', newspaper: 'Newspaper',
          party: 'Festival', tradition: 'Tradition',
          opinion: 'Opinion', agree: 'Agree',
          idiomEasy: 'Easy task', idiomExpensive: 'Very expensive', idiomLuck: 'Good luck',
          subjunctiveHypo: 'If I had time I would travel',
          however: 'However', therefore: 'Therefore',
          think: 'Think', freedom: 'Freedom'
        };
      },

      _makeQuestions(langCode, topic) {
        const L = LANGUAGES_DB.find(l => l.code === langCode) || LANGUAGES_DB[0];
        const lex = this._getLexicon(langCode);

        switch(topic) {
          case 'greetings':
            return [
              { type: 'choice', prompt: `${L.name} dilinde "Merhaba" nasıl denir?`, answer: lex.hello, options: [lex.hello, lex.goodbye, lex.thanks, 'Nacht'].sort(() => Math.random() - 0.5), audio: lex.hello },
              { type: 'assemble', prompt: '"Nasılsın?" ifadesini kur:', targetSentence: lex.howAreYou, words: [...lex.howAreYouWords, 'bien', 'ich', 'no'].sort(() => Math.random() - 0.5) },
              { type: 'match', prompt: 'Kelimeleri doğru anlamlarıyla eşleştir:', pairs: [
                { a: lex.hello, b: 'Merhaba' },
                { a: lex.thanks, b: 'Teşekkürler' },
                { a: lex.please, b: 'Lütfen' },
                { a: lex.goodbye, b: 'Hoşça kal' }
              ]},
              { type: 'story', prompt: `Carlos Lumi'ye nasıl cevap verdi?`, answer: 'Çok iyiyim dedi', options: ['Çok iyiyim dedi', 'Kızgın olduğunu belirtti', 'Cevap vermedi', 'Aç olduğunu söyledi'],
                dialogue: [
                  { speaker: 'Lumi', avatar: '🦊', text: `${lex.hello} Carlos! ${lex.howAreYou}`, trans: 'Selam Carlos! Nasılsın?' },
                  { speaker: 'Carlos', avatar: '👤', text: `${lex.thanks}, ${lex.howAreYou}`, trans: 'Teşekkürler, sen nasılsın?' }
                ]
              }
            ];

          case 'introduce':
            return [
              { type: 'choice', prompt: `"${lex.myNameIs}" ifadesi ne anlama gelir?`, answer: 'Benim adım Alex', options: ['Benim adım Alex', 'Benim evim burası', 'Nereye gidiyorsun?', 'Saat kaç?'].sort(() => Math.random() - 0.5), audio: lex.myNameIs },
              { type: 'assemble', prompt: '"Benim adım Alex" cümlesini kur:', targetSentence: lex.myNameIs, words: [...lex.myNameIsWords, 'tú', 'du', 'yo'].sort(() => Math.random() - 0.5) },
              { type: 'match', pairs: [
                { a: lex.myNameIs, b: 'Benim adım Alex' },
                { a: lex.morning, b: 'Günaydın' },
                { a: lex.please, b: 'Lütfen' }
              ]}
            ];

          case 'numbers':
            return [
              { type: 'choice', prompt: `"${lex.three}" sayısı kaçtır?`, answer: '3', options: ['3', '5', '10', '1'].sort(() => Math.random() - 0.5), audio: lex.three },
              { type: 'choice', prompt: `"${lex.ten}" sayısı kaçtır?`, answer: '10', options: ['10', '7', '2', '20'].sort(() => Math.random() - 0.5), audio: lex.ten },
              { type: 'match', pairs: [
                { a: lex.one, b: '1' },
                { a: lex.three, b: '3' },
                { a: lex.five, b: '5' },
                { a: lex.ten, b: '10' }
              ]}
            ];

          case 'colors':
            return [
              { type: 'choice', prompt: `"${lex.red}" hangi renktir?`, answer: 'Kırmızı', options: ['Kırmızı', 'Mavi', 'Yeşil', 'Sarı'].sort(() => Math.random() - 0.5), audio: lex.red },
              { type: 'match', pairs: [
                { a: lex.red, b: 'Kırmızı' },
                { a: lex.blue, b: 'Mavi' },
                { a: lex.green, b: 'Yeşil' }
              ]}
            ];

          case 'family':
            return [
              { type: 'choice', prompt: `"${lex.mother}" ne anlama gelir?`, answer: 'Anne', options: ['Anne', 'Baba', 'Kardeş', 'Dede'].sort(() => Math.random() - 0.5), audio: lex.mother },
              { type: 'match', pairs: [
                { a: lex.father, b: 'Baba' },
                { a: lex.mother, b: 'Anne' },
                { a: lex.brother, b: 'Erkek Kardeş' }
              ]}
            ];

          case 'food':
          case 'cafe':
            return [
              { type: 'choice', prompt: `"${lex.coffeePlease}" cümlesi ne demektir?`, answer: 'Bir kahve lütfen', options: ['Bir kahve lütfen', 'Hesap lütfen', 'Soğuk su', 'Teşekkürler'].sort(() => Math.random() - 0.5), audio: lex.coffeePlease },
              { type: 'choice', prompt: `"${lex.bread}" hangi yiyecektir?`, answer: 'Ekmek', options: ['Ekmek', 'Su', 'Süt', 'Kahve'].sort(() => Math.random() - 0.5), audio: lex.bread },
              { type: 'match', pairs: [
                { a: lex.bread, b: 'Ekmek' },
                { a: lex.water, b: 'Su' },
                { a: lex.coffee, b: 'Kahve' },
                { a: lex.milk, b: 'Süt' }
              ]},
              { type: 'story', prompt: 'Müşteri ne sipariş etti?', answer: 'Kahve istedi', options: ['Kahve istedi', 'Sadece çay', 'Tatlı', 'Hiçbir şey'],
                dialogue: [
                  { speaker: 'Garson', avatar: '🧑‍🍳', text: lex.coffeePlease, trans: 'Bir kahve lütfen.' },
                  { speaker: 'Müşteri', avatar: '👤', text: lex.thanks, trans: 'Teşekkürler!' }
                ]
              }
            ];

          case 'animals':
            return [
              { type: 'choice', prompt: `"${lex.cat}" hangi hayvandır?`, answer: 'Kedi', options: ['Kedi', 'Köpek', 'Kuş', 'Balık'].sort(() => Math.random() - 0.5), audio: lex.cat },
              { type: 'match', pairs: [
                { a: lex.cat, b: 'Kedi' },
                { a: lex.dog, b: 'Köpek' },
                { a: lex.bird, b: 'Kuş' }
              ]}
            ];

          case 'clothing':
          case 'shopping':
            return [
              { type: 'choice', prompt: `"${lex.howMuch}" ne anlama gelir?`, answer: 'Fiyatı ne kadar?', options: ['Fiyatı ne kadar?', 'Nerede yaşıyorsun?', 'Adın ne?', 'Saat kaç?'].sort(() => Math.random() - 0.5), audio: lex.howMuch },
              { type: 'match', pairs: [
                { a: lex.shirt, b: 'Gömlek' },
                { a: lex.shoes, b: 'Ayakkabı' },
                { a: lex.howMuch, b: 'Ne kadar?' }
              ]}
            ];

          case 'home':
            return [
              { type: 'choice', prompt: `"${lex.kitchen}" evin neresidir?`, answer: 'Mutfak', options: ['Mutfak', 'Banyo', 'Salon', 'Yatak odası'].sort(() => Math.random() - 0.5), audio: lex.kitchen },
              { type: 'match', pairs: [
                { a: lex.house, b: 'Ev' },
                { a: lex.kitchen, b: 'Mutfak' }
              ]}
            ];

          case 'routine':
            return [
              { type: 'choice', prompt: `"${lex.wakeUp}" hangi eylemdir?`, answer: 'Uyanmak', options: ['Uyanmak', 'Uyumak', 'Yemek', 'Koşmak'].sort(() => Math.random() - 0.5), audio: lex.wakeUp },
              { type: 'match', pairs: [
                { a: lex.wakeUp, b: 'Uyanmak' },
                { a: lex.breakfast, b: 'Kahvaltı' }
              ]}
            ];

          case 'weather':
            return [
              { type: 'choice', prompt: `"${lex.rain}" ne demektir?`, answer: 'Yağmur', options: ['Yağmur', 'Güneş', 'Kar', 'Rüzgar'].sort(() => Math.random() - 0.5), audio: lex.rain },
              { type: 'match', pairs: [
                { a: lex.rain, b: 'Yağmur' },
                { a: lex.sun, b: 'Güneş' },
                { a: lex.hot, b: 'Sıcak' }
              ]}
            ];

          case 'body':
          case 'health':
            return [
              { type: 'choice', prompt: `"${lex.head}" vücudun hangi bölümüdür?`, answer: 'Baş/Kafa', options: ['Baş/Kafa', 'El', 'Göz', 'Ayak'].sort(() => Math.random() - 0.5), audio: lex.head },
              { type: 'match', pairs: [
                { a: lex.head, b: 'Baş' },
                { a: lex.hand, b: 'El' },
                { a: lex.eye, b: 'Göz' }
              ]}
            ];

          case 'transport':
          case 'directions':
            return [
              { type: 'choice', prompt: `"${lex.bus}" hangi ulaşım aracıdır?`, answer: 'Otobüs', options: ['Otobüs', 'Tren', 'Uçak', 'Gemi'].sort(() => Math.random() - 0.5), audio: lex.bus },
              { type: 'match', pairs: [
                { a: lex.bus, b: 'Otobüs' },
                { a: lex.train, b: 'Tren' },
                { a: lex.station, b: 'İstasyon' }
              ]}
            ];

          case 'travel':
            return [
              { type: 'choice', prompt: `"${lex.passport}" ne demektir?`, answer: 'Pasaport', options: ['Pasaport', 'Bilet', 'Otel', 'Bavul'].sort(() => Math.random() - 0.5), audio: lex.passport },
              { type: 'assemble', prompt: '"Oda ayırtmak istiyorum" cümlesini kur:', targetSentence: lex.bookRoom, words: [...lex.bookRoom.split(' '), 'hier', 'non', 'taxi'].sort(() => Math.random() - 0.5) },
              { type: 'match', pairs: [
                { a: lex.passport, b: 'Pasaport' },
                { a: lex.hotel, b: 'Otel' },
                { a: lex.bookRoom, b: 'Oda ayırtmak' }
              ]}
            ];

          case 'professions':
          case 'work':
            return [
              { type: 'choice', prompt: `"${lex.doctor}" hangi meslektir?`, answer: 'Doktor', options: ['Doktor', 'Öğretmen', 'Mühendis', 'Avukat'].sort(() => Math.random() - 0.5), audio: lex.doctor },
              { type: 'match', pairs: [
                { a: lex.doctor, b: 'Doktor' },
                { a: lex.teacher, b: 'Öğretmen' },
                { a: lex.engineer, b: 'Mühendis' }
              ]}
            ];

          case 'hobbies':
            return [
              { type: 'choice', prompt: `"${lex.read}" ne anlama gelir?`, answer: 'Okumak', options: ['Okumak', 'Yüzmek', 'Yazmak', 'Uyumak'].sort(() => Math.random() - 0.5), audio: lex.read },
              { type: 'match', pairs: [
                { a: lex.read, b: 'Okumak' },
                { a: lex.swim, b: 'Yüzmek' },
                { a: lex.music, b: 'Müzik' }
              ]}
            ];

          case 'restaurant':
            return [
              { type: 'choice', prompt: `"${lex.menu}" ne demektir?`, answer: 'Menü/Yemek listesi', options: ['Menü/Yemek listesi', 'Hesap', 'Bahşiş', 'Garson'].sort(() => Math.random() - 0.5), audio: lex.menu },
              { type: 'match', pairs: [
                { a: lex.menu, b: 'Menü' },
                { a: lex.tip, b: 'Bahşiş' },
                { a: lex.soup, b: 'Çorba' }
              ]}
            ];

          case 'past_tense':
            return [
              { type: 'choice', prompt: `"${lex.yesterday}" ne anlama gelir?`, answer: 'Dün', options: ['Dün', 'Bugün', 'Yarın', 'Şimdi'].sort(() => Math.random() - 0.5), audio: lex.yesterday },
              { type: 'assemble', prompt: '"Dün parka gittim" cümlesini kur:', targetSentence: lex.wentPark, words: [...lex.wentPark.split(' '), 'morgen', 'demain'].sort(() => Math.random() - 0.5) }
            ];

          case 'future_tense':
            return [
              { type: 'choice', prompt: `"${lex.tomorrow}" ne demektir?`, answer: 'Yarın', options: ['Yarın', 'Dün', 'Bugün', 'Haftaya'].sort(() => Math.random() - 0.5), audio: lex.tomorrow },
              { type: 'assemble', prompt: '"Gelecek yıl yeni bir dil öğreneceğim":', targetSentence: lex.learnLang, words: [...lex.learnLang.split(' '), 'ayer', 'gestern'].sort(() => Math.random() - 0.5) }
            ];

          case 'emotions':
            return [
              { type: 'choice', prompt: `"${lex.happy}" hangi duygudur?`, answer: 'Mutlu', options: ['Mutlu', 'Üzgün', 'Kızgın', 'Yorgun'].sort(() => Math.random() - 0.5), audio: lex.happy },
              { type: 'match', pairs: [
                { a: lex.happy, b: 'Mutlu' },
                { a: lex.sad, b: 'Üzgün' }
              ]}
            ];

          case 'technology':
            return [
              { type: 'choice', prompt: `"${lex.computer}" ne demektir?`, answer: 'Bilgisayar', options: ['Bilgisayar', 'Telefon', 'Ekran', 'Tablet'].sort(() => Math.random() - 0.5), audio: lex.computer },
              { type: 'match', pairs: [
                { a: lex.computer, b: 'Bilgisayar' },
                { a: lex.phone, b: 'Telefon' }
              ]}
            ];

          case 'school':
            return [
              { type: 'choice', prompt: `"${lex.exam}" ne demektir?`, answer: 'Sınav', options: ['Sınav', 'Kütüphane', 'Kitap', 'Ders'].sort(() => Math.random() - 0.5), audio: lex.exam },
              { type: 'match', pairs: [
                { a: lex.exam, b: 'Sınav' },
                { a: lex.library, b: 'Kütüphane' }
              ]}
            ];

          case 'media':
            return [
              { type: 'choice', prompt: `"${lex.news}" ne anlama gelir?`, answer: 'Haberler', options: ['Haberler', 'Gazete', 'Makale', 'Radyo'].sort(() => Math.random() - 0.5), audio: lex.news },
              { type: 'match', pairs: [
                { a: lex.news, b: 'Haberler' },
                { a: lex.newspaper, b: 'Gazete' }
              ]}
            ];

          case 'culture':
            return [
              { type: 'choice', prompt: `"${lex.party}" ne anlama gelir?`, answer: 'Kutlama/Festival', options: ['Kutlama/Festival', 'Toplantı', 'Ders', 'Gelenek'].sort(() => Math.random() - 0.5), audio: lex.party },
              { type: 'match', pairs: [
                { a: lex.party, b: 'Kutlama' },
                { a: lex.tradition, b: 'Gelenek' }
              ]}
            ];

          case 'opinions':
          case 'debate':
            return [
              { type: 'choice', prompt: `"${lex.opinion}" ifadesi ne anlatır?`, answer: 'Kişisel görüş (Bence)', options: ['Kişisel görüş (Bence)', 'Hava durumu', 'Zaman', 'Fiyat'].sort(() => Math.random() - 0.5), audio: lex.opinion },
              { type: 'match', pairs: [
                { a: lex.opinion, b: 'Bence' },
                { a: lex.agree, b: 'Katılıyorum' },
                { a: lex.however, b: 'Ancak' }
              ]}
            ];

          case 'idioms':
            return [
              { type: 'choice', prompt: `Deyim: "${lex.idiomEasy}" ne demektir?`, answer: 'Çok kolay (çocuk oyuncağı)', options: ['Çok kolay (çocuk oyuncağı)', 'Çok pahalı', 'Çok zor', 'İyi şanslar'].sort(() => Math.random() - 0.5), audio: lex.idiomEasy },
              { type: 'match', pairs: [
                { a: lex.idiomEasy, b: 'Çocuk oyuncağı' },
                { a: lex.idiomExpensive, b: 'Ateş pahası' },
                { a: lex.idiomLuck, b: 'Bol şans' }
              ]}
            ];

          case 'subjunctive':
            return [
              { type: 'choice', prompt: `"${lex.subjunctiveHypo}" cümlesi ne tür bir yapıdır?`, answer: 'Dilek-varsayım cümlesi', options: ['Dilek-varsayım cümlesi', 'Basit emir', 'Kesin geçmiş zaman', 'Soru cümlesi'].sort(() => Math.random() - 0.5), audio: lex.subjunctiveHypo },
              { type: 'assemble', prompt: '"Daha çok vaktim olsa dünyayı gezerdim":', targetSentence: lex.subjunctiveHypo, words: [...lex.subjunctiveHypo.split(' '), 'hier', 'no'].sort(() => Math.random() - 0.5) }
            ];

          case 'philosophy':
            return [
              { type: 'choice', prompt: `"${lex.think}" ne demektir?`, answer: 'Düşünmek', options: ['Düşünmek', 'Görmek', 'Konuşmak', 'Hissetmek'].sort(() => Math.random() - 0.5), audio: lex.think },
              { type: 'match', pairs: [
                { a: lex.think, b: 'Düşünmek' },
                { a: lex.freedom, b: 'Özgürlük' }
              ]}
            ];

          default:
            return [
              { type: 'choice', prompt: `${L.name} dilinde "${lex.hello}" ne demektir?`, answer: 'Merhaba', options: ['Merhaba', 'Hoşça kal', 'Teşekkürler', 'Lütfen'].sort(() => Math.random() - 0.5), audio: lex.hello },
              { type: 'match', pairs: [
                { a: lex.hello, b: 'Merhaba' },
                { a: lex.thanks, b: 'Teşekkürler' },
                { a: lex.please, b: 'Lütfen' }
              ]}
            ];
        }
      },

      _getGuidebook(langCode, sectionId, unitNum, topic, title) {
        const lex = this._getLexicon(langCode);
        const grammar = this._getGrammarRule(langCode, sectionId);

        let vocab = [
          { term: lex.hello, trans: 'Merhaba' },
          { term: lex.thanks, trans: 'Teşekkürler' },
          { term: lex.please, trans: 'Lütfen' },
          { term: lex.goodbye, trans: 'Hoşça kal' }
        ];

        if (topic === 'food' || topic === 'cafe') {
          vocab = [
            { term: lex.bread, trans: 'Ekmek' },
            { term: lex.water, trans: 'Su' },
            { term: lex.coffee, trans: 'Kahve' },
            { term: lex.coffeePlease, trans: 'Bir kahve lütfen' }
          ];
        } else if (topic === 'travel') {
          vocab = [
            { term: lex.passport, trans: 'Pasaport' },
            { term: lex.hotel, trans: 'Otel' },
            { term: lex.bookRoom, trans: 'Oda ayırtmak' },
            { term: lex.station, trans: 'İstasyon' }
          ];
        } else if (topic === 'idioms') {
          vocab = [
            { term: lex.idiomEasy, trans: 'Çocuk oyuncağı (kolay)' },
            { term: lex.idiomExpensive, trans: 'Ateş pahası (pahalı)' },
            { term: lex.idiomLuck, trans: 'İyi şanslar' }
          ];
        }

        const dialogue = [
          { speaker: 'Lumi', avatar: '🦊', text: `${lex.hello}! ${lex.howAreYou}`, trans: 'Merhaba! Nasılsın?' },
          { speaker: 'Alex', avatar: '👤', text: `${lex.thanks}! ${lex.howAreYou}`, trans: 'Teşekkürler! Sen nasılsın?' }
        ];

        return { vocab, grammar, dialogue };
      },

      _buildUnit(langCode, section, unitNum, title, desc, topic, nodeConfigs) {
        const prefix = `${langCode}-${section.toLowerCase()}-u${unitNum}`;
        const guidebook = this._getGuidebook(langCode, section, unitNum, topic, title);

        return {
          unitId: prefix,
          section: section,
          unitNum: unitNum,
          title: `Ünite ${unitNum}: ${title}`,
          desc: desc,
          guidebook: guidebook,
          nodes: nodeConfigs.map((cfg, i) => ({
            id: `${prefix}-n${i+1}`,
            title: cfg.title,
            icon: cfg.icon,
            type: cfg.type || 'vocab',
            questions: this._makeQuestions(langCode, cfg.topic || topic)
          }))
        };
      },

      getUnits(langCode, sectionId = 'A1') {
        const L = LANGUAGES_DB.find(l => l.code === langCode) || LANGUAGES_DB[0];

        if (sectionId === 'A1') {
          return [
            this._buildUnit(langCode, 'A1', 1, `${L.name} Selamlaşma & Tanışma`, `${L.native} dilinde merhaba demeyi, hal hatır sormayı ve teşekkür etmeyi öğren.`, 'greetings', [
              { title: 'İlk Selamlar', icon: '🌱', topic: 'greetings' },
              { title: 'Kendini Tanıt', icon: '👋', topic: 'introduce' },
              { title: 'Dinleme Pratiği', icon: '🔊', topic: 'greetings', type: 'audio' },
              { title: 'Hikaye: İlk Karşılaşma', icon: '📚', topic: 'greetings', type: 'story' },
              { title: 'Kupa Sınavı', icon: '👑', topic: 'introduce', type: 'checkpoint' }
            ]),
            this._buildUnit(langCode, 'A1', 2, 'Sayılar, Renkler & Zaman', 'Sayıları, temel renkleri ve zaman ifadelerini öğren.', 'numbers', [
              { title: 'Sayılar', icon: '🔢', topic: 'numbers' },
              { title: 'Renkler', icon: '🎨', topic: 'colors' },
              { title: 'Eşleştirme', icon: '🧩', topic: 'numbers', type: 'grammar' },
              { title: 'Kupa Sınavı', icon: '👑', topic: 'colors', type: 'checkpoint' }
            ]),
            this._buildUnit(langCode, 'A1', 3, 'Aile & İlişkiler', 'Aile bireyleri ve yakın çevreyi anlatma.', 'family', [
              { title: 'Aile Bireyleri', icon: '👨‍👩‍👧‍👦', topic: 'family' },
              { title: 'Cümle Kurma', icon: '📝', topic: 'family', type: 'grammar' },
              { title: 'Kupa Sınavı', icon: '👑', topic: 'family', type: 'checkpoint' }
            ]),
            this._buildUnit(langCode, 'A1', 4, 'Yiyecek, İçecek & Kafe', 'Kafede sipariş verme ve temel yiyecek isimleri.', 'cafe', [
              { title: 'Temel Yiyecekler', icon: '🍞', topic: 'food' },
              { title: 'Kafe Siparişi', icon: '☕', topic: 'cafe' },
              { title: 'Hesap İsteme', icon: '🧾', topic: 'cafe', type: 'audio' },
              { title: 'Kupa Sınavı', icon: '👑', topic: 'food', type: 'checkpoint' }
            ]),
            this._buildUnit(langCode, 'A1', 5, 'Hayvanlar & Doğa', 'Evcil ve vahşi hayvanlar, doğa kelimeleri.', 'animals', [
              { title: 'Hayvan İsimleri', icon: '🐱', topic: 'animals' },
              { title: 'Kupa Sınavı', icon: '👑', topic: 'animals', type: 'checkpoint' }
            ]),
            this._buildUnit(langCode, 'A1', 6, 'Giysiler & Alışveriş Temelleri', 'Kıyafet isimleri ve fiyat sorma.', 'shopping', [
              { title: 'Kıyafetler', icon: '👕', topic: 'clothing' },
              { title: 'Fiyat Sorma', icon: '🛍️', topic: 'shopping' },
              { title: 'Kupa Sınavı', icon: '👑', topic: 'shopping', type: 'checkpoint' }
            ]),
            this._buildUnit(langCode, 'A1', 7, 'Ev & Eşyalar', 'Evin bölümleri ve temel eşyalar.', 'home', [
              { title: 'Ev Bölümleri', icon: '🏠', topic: 'home' },
              { title: 'Kupa Sınavı', icon: '👑', topic: 'home', type: 'checkpoint' }
            ]),
            this._buildUnit(langCode, 'A1', 8, 'Günlük Rutinler & Saat', 'Günün saatleri ve rutin aktiviteler.', 'routine', [
              { title: 'Günlük Rutin', icon: '⏰', topic: 'routine' },
              { title: 'Kupa Sınavı', icon: '👑', topic: 'routine', type: 'checkpoint' }
            ]),
            this._buildUnit(langCode, 'A1', 9, 'Hava Durumu & Mevsimler', 'Hava olayları ve mevsim kelimeleri.', 'weather', [
              { title: 'Hava Durumu', icon: '🌤️', topic: 'weather' },
              { title: 'Kupa Sınavı', icon: '👑', topic: 'weather', type: 'checkpoint' }
            ]),
            this._buildUnit(langCode, 'A1', 10, 'Vücut & Sağlık Temelleri', 'Vücut kısımları ve temel sağlık.', 'health', [
              { title: 'Vücut Bölümleri', icon: '🦴', topic: 'body' },
              { title: 'Kupa Sınavı', icon: '👑', topic: 'body', type: 'checkpoint' }
            ]),
            this._buildUnit(langCode, 'A1', 11, 'Ulaşım & Yönler', 'Ulaşım araçları ve yön sorma.', 'transport', [
              { title: 'Ulaşım Araçları', icon: '🚌', topic: 'transport' },
              { title: 'Kupa Sınavı', icon: '👑', topic: 'transport', type: 'checkpoint' }
            ]),
            this._buildUnit(langCode, 'A1', 12, 'A1 Büyük Final Sınavı', 'A1 seviyesinin tüm konularını kapsayan büyük sınav!', 'greetings', [
              { title: 'Kelime Bilgisi', icon: '📖', topic: 'greetings' },
              { title: 'Dinleme', icon: '🔊', topic: 'cafe', type: 'audio' },
              { title: 'A1 Mezuniyet Sınavı', icon: '🏆', topic: 'introduce', type: 'checkpoint' }
            ])
          ];
        }

        if (sectionId === 'A2') {
          return [
            this._buildUnit(langCode, 'A2', 13, 'Seyahat & Konaklama', 'Otel rezervasyonu ve seyahat ifadeleri.', 'travel', [
              { title: 'Seyahat Kelimeleri', icon: '✈️', topic: 'travel' },
              { title: 'Otel Diyaloğu', icon: '🏨', topic: 'travel', type: 'story' },
              { title: 'Kupa Sınavı', icon: '👑', topic: 'travel', type: 'checkpoint' }
            ]),
            this._buildUnit(langCode, 'A2', 14, 'Meslekler & İş Hayatı', 'Meslek tanımları ve iş yeri konuşmaları.', 'professions', [
              { title: 'Meslekler', icon: '💼', topic: 'professions' },
              { title: 'Kupa Sınavı', icon: '👑', topic: 'professions', type: 'checkpoint' }
            ]),
            this._buildUnit(langCode, 'A2', 15, 'Hobiler & Spor', 'Boş zaman ve spor etkinlikleri.', 'hobbies', [
              { title: 'Hobiler', icon: '🎯', topic: 'hobbies' },
              { title: 'Kupa Sınavı', icon: '👑', topic: 'hobbies', type: 'checkpoint' }
            ]),
            this._buildUnit(langCode, 'A2', 16, 'Restoranda Akşam Yemeği', 'Menü seçimi ve garsonla iletişim.', 'restaurant', [
              { title: 'Restoran İfadeleri', icon: '🍽️', topic: 'restaurant' },
              { title: 'Kupa Sınavı', icon: '👑', topic: 'restaurant', type: 'checkpoint' }
            ]),
            this._buildUnit(langCode, 'A2', 17, 'Geçmiş Zaman & Anılar', 'Geçmişte yaşanan olayları aktarma.', 'past_tense', [
              { title: 'Geçmiş Zaman', icon: '⏳', topic: 'past_tense' },
              { title: 'Kupa Sınavı', icon: '👑', topic: 'past_tense', type: 'checkpoint' }
            ]),
            this._buildUnit(langCode, 'A2', 18, 'Duygular & Kişilik', 'Ruh halleri ve kişilik özellikleri.', 'emotions', [
              { title: 'Duygular', icon: '😊', topic: 'emotions' },
              { title: 'Kupa Sınavı', icon: '👑', topic: 'emotions', type: 'checkpoint' }
            ]),
            this._buildUnit(langCode, 'A2', 19, 'Teknoloji & İnternet', 'Dijital araçlar ve internet terimleri.', 'technology', [
              { title: 'Teknoloji', icon: '💻', topic: 'technology' },
              { title: 'Kupa Sınavı', icon: '👑', topic: 'technology', type: 'checkpoint' }
            ]),
            this._buildUnit(langCode, 'A2', 20, 'Eğitim & Okul', 'Dersler, kütüphane ve sınavlar.', 'school', [
              { title: 'Okul Terimleri', icon: '🏫', topic: 'school' },
              { title: 'Kupa Sınavı', icon: '👑', topic: 'school', type: 'checkpoint' }
            ]),
            this._buildUnit(langCode, 'A2', 21, 'A2 Büyük Final Sınavı', 'A2 seviyesi kapsamlı bitirme sınavı!', 'travel', [
              { title: 'Genel Değerlendirme', icon: '📖', topic: 'travel' },
              { title: 'A2 Mezuniyet Sınavı', icon: '🏆', topic: 'past_tense', type: 'checkpoint' }
            ])
          ];
        }

        if (sectionId === 'B1') {
          return [
            this._buildUnit(langCode, 'B1', 22, 'Kariyer & Gelecek Planları', 'Gelecek zaman ve kariyer hedefleri.', 'future_tense', [
              { title: 'Gelecek Zaman', icon: '🔮', topic: 'future_tense' },
              { title: 'Kariyer Planı', icon: '💼', topic: 'work' },
              { title: 'Kupa Sınavı', icon: '👑', topic: 'future_tense', type: 'checkpoint' }
            ]),
            this._buildUnit(langCode, 'B1', 23, 'Medya & Güncel Haberler', 'Haber bültenleri ve basın dili.', 'media', [
              { title: 'Medya & Haberler', icon: '📰', topic: 'media' },
              { title: 'Kupa Sınavı', icon: '👑', topic: 'media', type: 'checkpoint' }
            ]),
            this._buildUnit(langCode, 'B1', 24, 'Kültür & Gelenekler', 'Kültürel festivaller ve gelenekler.', 'culture', [
              { title: 'Kültür ve Âdetler', icon: '🎭', topic: 'culture' },
              { title: 'Kupa Sınavı', icon: '👑', topic: 'culture', type: 'checkpoint' }
            ]),
            this._buildUnit(langCode, 'B1', 25, 'Fikir Bildirme & Tartışma', 'Kişisel görüş belirtme ve savunma.', 'opinions', [
              { title: 'Fikir Belirtme', icon: '💡', topic: 'opinions' },
              { title: 'Kupa Sınavı', icon: '👑', topic: 'opinions', type: 'checkpoint' }
            ]),
            this._buildUnit(langCode, 'B1', 26, 'Doğa & Çevre Bilinci', 'Çevre sorunları ve sürdürülebilirlik.', 'nature', [
              { title: 'Çevre & Doğa', icon: '🌍', topic: 'nature' },
              { title: 'Kupa Sınavı', icon: '👑', topic: 'nature', type: 'checkpoint' }
            ]),
            this._buildUnit(langCode, 'B1', 27, 'İleri Sağlık & Tıp', 'Hastalık semptomları ve klinik terimleri.', 'health', [
              { title: 'Sağlık İfadeleri', icon: '🏥', topic: 'health' },
              { title: 'Kupa Sınavı', icon: '👑', topic: 'health', type: 'checkpoint' }
            ]),
            this._buildUnit(langCode, 'B1', 28, 'B1 Büyük Final Sınavı', 'B1 seviyesi kapsamlı bitirme sınavı!', 'future_tense', [
              { title: 'Kapsamlı Değerlendirme', icon: '📖', topic: 'future_tense' },
              { title: 'B1 Mezuniyet Sınavı', icon: '🏆', topic: 'opinions', type: 'checkpoint' }
            ])
          ];
        }

        // Section B2
        return [
          this._buildUnit(langCode, 'B2', 29, 'Deyimler & Atasözleri', 'Kültürel deyimler ve mecazi ifadeler.', 'idioms', [
            { title: 'Kültürel Deyimler', icon: '🎭', topic: 'idioms' },
            { title: 'Deyim Eşleştirme', icon: '🧩', topic: 'idioms', type: 'grammar' },
            { title: 'Kupa Sınavı', icon: '👑', topic: 'idioms', type: 'checkpoint' }
          ]),
          this._buildUnit(langCode, 'B2', 30, 'Şartlı Kipler & Varsayımlar', 'Dilek-şart kipi ve varsayımsal durumlar.', 'subjunctive', [
            { title: 'Dilek-Şart Kipi', icon: '🔮', topic: 'subjunctive' },
            { title: 'Kupa Sınavı', icon: '👑', topic: 'subjunctive', type: 'checkpoint' }
          ]),
          this._buildUnit(langCode, 'B2', 31, 'İleri Düzey Tartışma & Argüman', 'Akademik tartışma ve ikna teknikleri.', 'debate', [
            { title: 'Tartışma Bağlaçları', icon: '⚖️', topic: 'debate' },
            { title: 'Kupa Sınavı', icon: '👑', topic: 'debate', type: 'checkpoint' }
          ]),
          this._buildUnit(langCode, 'B2', 32, 'Felsefe & Soyut Düşünce', 'Soyut kavramlar ve felsefi tartışma.', 'philosophy', [
            { title: 'Felsefe Kelimeleri', icon: '🧠', topic: 'philosophy' },
            { title: 'Kupa Sınavı', icon: '👑', topic: 'philosophy', type: 'checkpoint' }
          ]),
          this._buildUnit(langCode, 'B2', 33, 'Philologia Büyük Mezuniyet', 'Tüm seviyelerin büyük kapanış sınavı!', 'philosophy', [
            { title: 'Deyim Ustalığı', icon: '📖', topic: 'idioms' },
            { title: 'Dilbilgisi Ustalığı', icon: '📝', topic: 'subjunctive', type: 'grammar' },
            { title: 'B2 Büyük Mezuniyet', icon: '🎓', topic: 'philosophy', type: 'checkpoint' }
          ])
        ];
      }
    };