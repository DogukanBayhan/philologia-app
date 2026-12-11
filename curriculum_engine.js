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
      }
    };