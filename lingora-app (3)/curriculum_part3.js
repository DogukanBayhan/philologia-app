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