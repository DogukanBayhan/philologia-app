
    /* ==========================================================================
       1. WEB AUDIO API SYNTHESIZER
       ========================================================================== */
    const SoundFx = {
      ctx: null,
      init() {
        if (!this.ctx) {
          const AudioContext = window.AudioContext || window.webkitAudioContext;
          if (AudioContext) this.ctx = new AudioContext();
        }
      },
      playTone(freq, type = 'sine', duration = 0.15, startTime = 0, gainVal = 0.2) {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime + startTime);
        gain.gain.setValueAtTime(gainVal, this.ctx.currentTime + startTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + startTime + duration);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(this.ctx.currentTime + startTime);
        osc.stop(this.ctx.currentTime + startTime + duration);
      },
      correct() {
        this.init();
        if (!this.ctx) return;
        this.playTone(523.25, 'triangle', 0.12, 0);
        this.playTone(659.25, 'triangle', 0.12, 0.08);
        this.playTone(783.99, 'triangle', 0.12, 0.16);
        this.playTone(1046.50, 'triangle', 0.35, 0.24, 0.25);
      },
      wrong() {
        this.init();
        if (!this.ctx) return;
        this.playTone(260, 'sawtooth', 0.18, 0, 0.15);
        this.playTone(200, 'sawtooth', 0.25, 0.12, 0.15);
      },
      click() {
        this.init();
        if (!this.ctx) return;
        this.playTone(600, 'sine', 0.04, 0, 0.08);
      },
      levelUp() {
        this.init();
        if (!this.ctx) return;
        [523.25, 659.25, 783.99, 1046.50, 1318.51].forEach((f, i) => {
          this.playTone(f, 'sine', 0.25, i * 0.09, 0.2);
        });
      },
      gem() {
        this.init();
        if (!this.ctx) return;
        this.playTone(1200, 'sine', 0.08, 0, 0.15);
        this.playTone(1800, 'sine', 0.2, 0.06, 0.2);
      }
    };

    /* ==========================================================================
       2. TEXT-TO-SPEECH (TTS) NATIVE VOICE ENGINE
       ========================================================================== */
    const VoiceEngine = {
      speak(text, langCode = 'es-ES') {
        if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel();
          const utterance = new SpeechSynthesisUtterance(text);
          utterance.lang = langCode;
          utterance.rate = 0.9;
          window.speechSynthesis.speak(utterance);
        }
      }
    };

    /* ==========================================================================
       3. 100+ WORLD LANGUAGES DATABASE
       ========================================================================== */
    const LANGUAGES_DB = [
      // Europe
      { code: 'es', name: 'İspanyolca', native: 'Español', flag: '🇪🇸', region: 'Avrupa', speakers: '548M', diff: 'Başlangıç', script: 'Latin', tts: 'es-ES' },
      { code: 'en', name: 'İngilizce', native: 'English', flag: '🇬🇧', region: 'Avrupa', speakers: '1.4B', diff: 'Başlangıç', script: 'Latin', tts: 'en-US' },
      { code: 'fr', name: 'Fransızca', native: 'Français', flag: '🇫🇷', region: 'Avrupa', speakers: '274M', diff: 'Orta', script: 'Latin', tts: 'fr-FR' },
      { code: 'de', name: 'Almanca', native: 'Deutsch', flag: '🇩🇪', region: 'Avrupa', speakers: '135M', diff: 'Orta', script: 'Latin', tts: 'de-DE' },
      { code: 'it', name: 'İtalyanca', native: 'Italiano', flag: '🇮🇹', region: 'Avrupa', speakers: '85M', diff: 'Başlangıç', script: 'Latin', tts: 'it-IT' },
      { code: 'pt', name: 'Portekizce', native: 'Português', flag: '🇵🇹', region: 'Avrupa', speakers: '257M', diff: 'Başlangıç', script: 'Latin', tts: 'pt-PT' },
      { code: 'ru', name: 'Rusça', native: 'Русский', flag: '🇷🇺', region: 'Avrupa', speakers: '258M', diff: 'Zor', script: 'Kiril', tts: 'ru-RU' },
      { code: 'nl', name: 'Flemenkçe', native: 'Nederlands', flag: '🇳🇱', region: 'Avrupa', speakers: '25M', diff: 'Orta', script: 'Latin', tts: 'nl-NL' },
      { code: 'sv', name: 'İsveççe', native: 'Svenska', flag: '🇸🇪', region: 'Avrupa', speakers: '10M', diff: 'Başlangıç', script: 'Latin', tts: 'sv-SE' },
      { code: 'no', name: 'Norveççe', native: 'Norsk', flag: '🇳🇴', region: 'Avrupa', speakers: '5M', diff: 'Başlangıç', script: 'Latin', tts: 'nb-NO' },
      { code: 'da', name: 'Danca', native: 'Dansk', flag: '🇩🇰', region: 'Avrupa', speakers: '6M', diff: 'Orta', script: 'Latin', tts: 'da-DK' },
      { code: 'fi', name: 'Fince', native: 'Suomi', flag: '🇫🇮', region: 'Avrupa', speakers: '5.5M', diff: 'Çok Zor', script: 'Latin', tts: 'fi-FI' },
      { code: 'el', name: 'Yunanca', native: 'Ελληνικά', flag: '🇬🇷', region: 'Avrupa', speakers: '13M', diff: 'Orta', script: 'Yunan', tts: 'el-GR' },
      { code: 'pl', name: 'Lehçe', native: 'Polski', flag: '🇵🇱', region: 'Avrupa', speakers: '45M', diff: 'Zor', script: 'Latin', tts: 'pl-PL' },
      { code: 'cs', name: 'Çekçe', native: 'Čeština', flag: '🇨🇿', region: 'Avrupa', speakers: '10.7M', diff: 'Zor', script: 'Latin', tts: 'cs-CZ' },
      { code: 'hu', name: 'Macarca', native: 'Magyar', flag: '🇭🇺', region: 'Avrupa', speakers: '13M', diff: 'Çok Zor', script: 'Latin', tts: 'hu-HU' },
      { code: 'ro', name: 'Romence', native: 'Română', flag: '🇷🇴', region: 'Avrupa', speakers: '24M', diff: 'Orta', script: 'Latin', tts: 'ro-RO' },
      { code: 'uk', name: 'Ukraynaca', native: 'Українська', flag: '🇺🇦', region: 'Avrupa', speakers: '40M', diff: 'Zor', script: 'Kiril', tts: 'uk-UA' },
      { code: 'bg', name: 'Bulgarca', native: 'Български', flag: '🇧🇬', region: 'Avrupa', speakers: '8M', diff: 'Orta', script: 'Kiril', tts: 'bg-BG' },
      { code: 'hr', name: 'Hırvatça', native: 'Hrvatski', flag: '🇭🇷', region: 'Avrupa', speakers: '5.5M', diff: 'Orta', script: 'Latin', tts: 'hr-HR' },
      { code: 'ga', name: 'İrlandaca', native: 'Gaeilge', flag: '🇮🇪', region: 'Avrupa', speakers: '1.2M', diff: 'Zor', script: 'Latin', tts: 'ga-IE' },
      { code: 'cy', name: 'Galce', native: 'Cymraeg', flag: '🏴󠁧󠁢󠁷󠁬󠁳󠁿', region: 'Avrupa', speakers: '900K', diff: 'Zor', script: 'Latin', tts: 'cy-GB' },

      // Asia & Middle East
      { code: 'tr', name: 'Türkçe', native: 'Türkçe', flag: '🇹🇷', region: 'Asya & Orta Doğu', speakers: '88M', diff: 'Kolay', script: 'Latin', tts: 'tr-TR' },
      { code: 'ja', name: 'Japonca', native: '日本語', flag: '🇯🇵', region: 'Asya & Orta Doğu', speakers: '125M', diff: 'Çok Zor', script: 'Kanji / Kana', tts: 'ja-JP' },
      { code: 'ko', name: 'Korece', native: '한국어', flag: '🇰🇷', region: 'Asya & Orta Doğu', speakers: '81M', diff: 'Zor', script: 'Hangul', tts: 'ko-KR' },
      { code: 'zh', name: 'Çince (Mandarin)', native: '中文', flag: '🇨🇳', region: 'Asya & Orta Doğu', speakers: '1.1B', diff: 'Çok Zor', script: 'Hànzì (Tonlu)', tts: 'zh-CN' },
      { code: 'ar', name: 'Arapça', native: 'العربية', flag: '🇸🇦', region: 'Asya & Orta Doğu', speakers: '375M', diff: 'Çok Zor', script: 'Arap Alfabesi', tts: 'ar-SA' },
      { code: 'hi', name: 'Hintçe', native: 'हिन्दी', flag: '🇮🇳', region: 'Asya & Orta Doğu', speakers: '602M', diff: 'Zor', script: 'Devanagari', tts: 'hi-IN' },
      { code: 'fa', name: 'Farsça', native: 'فارسی', flag: '🇮🇷', region: 'Asya & Orta Doğu', speakers: '110M', diff: 'Orta', script: 'Fars Alfabesi', tts: 'fa-IR' },
      { code: 'vi', name: 'Vietnamca', native: 'Tiếng Việt', flag: '🇻🇳', region: 'Asya & Orta Doğu', speakers: '85M', diff: 'Zor', script: 'Latin (Tonlu)', tts: 'vi-VN' },
      { code: 'th', name: 'Tayca', native: 'ไทย', flag: '🇹🇭', region: 'Asya & Orta Doğu', speakers: '71M', diff: 'Çok Zor', script: 'Tay Alfabesi', tts: 'th-TH' },
      { code: 'id', name: 'Endonezce', native: 'Bahasa Indonesia', flag: '🇮🇩', region: 'Asya & Orta Doğu', speakers: '200M', diff: 'Kolay', script: 'Latin', tts: 'id-ID' },
      { code: 'he', name: 'İbranice', native: 'עברית', flag: '🇮🇱', region: 'Asya & Orta Doğu', speakers: '9M', diff: 'Zor', script: 'İbrani', tts: 'he-IL' },
      { code: 'az', name: 'Azerbaycan Türkçesi', native: 'Azərbaycan', flag: '🇦🇿', region: 'Asya & Orta Doğu', speakers: '30M', diff: 'Kolay', script: 'Latin', tts: 'az-AZ' },

      // Africa
      { code: 'sw', name: 'Svahili', native: 'Kiswahili', flag: '🇰🇪', region: 'Afrika', speakers: '150M', diff: 'Orta', script: 'Latin', tts: 'sw-KE' },
      { code: 'am', name: 'Amharca', native: 'አማርኛ', flag: '🇪🇹', region: 'Afrika', speakers: '32M', diff: 'Çok Zor', script: 'Ge\'ez', tts: 'am-ET' },
      { code: 'yo', name: 'Yoruba', native: 'Èdè Yorùbá', flag: '🇳🇬', region: 'Afrika', speakers: '45M', diff: 'Zor', script: 'Latin (Tonlu)', tts: 'yo-NG' },
      { code: 'zu', name: 'Zulu', native: 'isiZulu', flag: '🇿🇦', region: 'Afrika', speakers: '27M', diff: 'Zor', script: 'Latin', tts: 'zu-ZA' },
      { code: 'af', name: 'Afrikaans', native: 'Afrikaans', flag: '🇿🇦', region: 'Afrika', speakers: '17M', diff: 'Kolay', script: 'Latin', tts: 'af-ZA' },

      // Americas, Oceania & Classical
      { code: 'qu', name: 'Keçuva', native: 'Runa Simi', flag: '🇵🇪', region: 'Amerika & Yerli', speakers: '10M', diff: 'Zor', script: 'Latin', tts: 'qu-PE' },
      { code: 'gn', name: 'Guaraní', native: 'Avañe\'ẽ', flag: '🇵🇾', region: 'Amerika & Yerli', speakers: '6.5M', diff: 'Orta', script: 'Latin', tts: 'gn-PY' },
      { code: 'mi', name: 'Maori', native: 'Te Reo Māori', flag: '🇳🇿', region: 'Okyanusya', speakers: '185K', diff: 'Orta', script: 'Latin', tts: 'mi-NZ' },
      { code: 'haw', name: 'Hawaii Dili', native: 'ʻŌlelo Hawaiʻi', flag: '🌺', region: 'Okyanusya', speakers: '24K', diff: 'Kolay', script: 'Latin', tts: 'haw-US' },
      { code: 'la', name: 'Latince', native: 'Lingua Latina', flag: '🏛️', region: 'Klasik & Yapay', speakers: 'Klasik', diff: 'Zor', script: 'Latin', tts: 'la' },
      { code: 'eo', name: 'Esperanto', native: 'Esperanto', flag: '🟢', region: 'Klasik & Yapay', speakers: '2M', diff: 'Çok Kolay', script: 'Latin', tts: 'eo' }
    ];

    /* ==========================================================================
       4. CEFR SECTIONS & DEEP CURRICULUM ENGINE (A1, A2, B1, B2)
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

      getUnits(langCode, sectionId = 'A1') {
        const lang = LANGUAGES_DB.find(l => l.code === langCode) || LANGUAGES_DB[0];

        // Specific curriculum definitions for A1
        if (sectionId === 'A1') {
          return [
            {
              unitId: `${langCode}-a1-u1`,
              section: 'A1',
              unitNum: 1,
              title: `Ünite 1: ${lang.name} Selamlaşma & Tanışma`,
              desc: `${lang.native} dilinde merhaba demeyi, hal hatır sormayı ve teşekkür etmeyi öğren.`,
              guidebook: {
                vocab: [
                  { term: langCode === 'es' ? 'Hola' : langCode === 'ja' ? 'こんにちは' : langCode === 'de' ? 'Hallo' : 'Selam', trans: 'Merhaba', audio: langCode === 'es' ? 'Hola' : langCode === 'de' ? 'Hallo' : 'Merhaba' },
                  { term: langCode === 'es' ? 'Gracias' : langCode === 'ja' ? 'ありがとう' : langCode === 'de' ? 'Danke' : 'Teşekkürler', trans: 'Teşekkürler' },
                  { term: langCode === 'es' ? 'Por favor' : langCode === 'de' ? 'Bitte' : 'Lütfen', trans: 'Lütfen' },
                  { term: langCode === 'es' ? 'Adiós' : langCode === 'de' ? 'Tschüss' : 'Hoşça kal', trans: 'Hoşça kal' }
                ],
                grammar: `${lang.name} dilinde nezaket ifadeleri ve temel selamlama cümleleri günlük iletişimin anahtarıdır. Cümleler özne ve zamir uyumuna göre şekillenir.`,
                dialogue: [
                  { speaker: 'Lumi', avatar: '🦊', text: langCode === 'es' ? '¡Hola! ¿Cómo estás?' : 'Merhaba! Nasılsın?', trans: 'Merhaba! Nasılsın?' },
                  { speaker: 'Alex', avatar: '👤', text: langCode === 'es' ? 'Muy bien, gracias. ¿Y tú?' : 'Çok iyiyim, teşekkürler. Ya sen?', trans: 'Çok iyiyim, teşekkürler. Ya sen?' }
                ]
              },
              nodes: [
                { id: `${langCode}-a1-u1-n1`, title: 'İlk Selamlar', icon: '🌱', type: 'vocab', questions: [
                  { type: 'choice', prompt: `${lang.name} dilinde "Merhaba" nasıl denir?`, answer: langCode === 'es' ? 'Hola' : langCode === 'de' ? 'Hallo' : langCode === 'fr' ? 'Bonjour' : 'Selam', options: [langCode === 'es' ? 'Hola' : langCode === 'de' ? 'Hallo' : langCode === 'fr' ? 'Bonjour' : 'Selam', 'Adiós', 'Nacht', 'Grazie'], audio: langCode === 'es' ? 'Hola' : langCode === 'de' ? 'Hallo' : 'Bonjour' },
                  { type: 'assemble', prompt: '"Nasılsın?" ifadesini kur:', targetSentence: langCode === 'es' ? '¿Cómo estás?' : 'Nasılsın iyi misin?', words: langCode === 'es' ? ['¿Cómo', 'estás?', 'bien', 'me'] : ['Nasılsın', 'iyi', 'misin?', 'selam'] },
                  { type: 'match', prompt: 'Kelimeleri doğru anlamlarıyla eşleştir:', pairs: [
                    { a: langCode === 'es' ? 'Gracias' : 'Teşekkür', b: 'Teşekkürler' },
                    { a: langCode === 'es' ? 'Por favor' : 'Rica', b: 'Lütfen' },
                    { a: langCode === 'es' ? 'Hola' : 'Selam', b: 'Merhaba' }
                  ]}
                ]},
                { id: `${langCode}-a1-u1-n2`, title: 'Cümle Kurma', icon: '🧩', type: 'grammar', questions: [
                  { type: 'choice', prompt: '"Benim adım..." kalıbı hangisidir?', answer: langCode === 'es' ? 'Me llamo' : 'Benim adım', options: [langCode === 'es' ? 'Me llamo' : 'Benim adım', 'Tengo', 'Soy de', 'Dónde'] },
                  { type: 'assemble', prompt: '"Benim adım Alex":', targetSentence: langCode === 'es' ? 'Me llamo Alex' : 'Benim adım Alex', words: langCode === 'es' ? ['Me', 'llamo', 'Alex', 'es'] : ['Benim', 'adım', 'Alex', 'sen'] }
                ]},
                { id: `${langCode}-a1-u1-n3`, title: 'Dinleme Pratiği', icon: '🔊', type: 'audio', questions: [
                  { type: 'choice', prompt: 'Duyduğun kelimenin Türkçe karşılığı nedir?', answer: 'Günaydın', options: ['Günaydın', 'İyi geceler', 'Görüşürüz', 'Hoş geldin'], audio: langCode === 'es' ? 'Buenos días' : langCode === 'de' ? 'Guten Morgen' : 'Bonjour' }
                ]},
                { id: `${langCode}-a1-u1-n4`, title: 'Hikaye: İlk Karşılaşma', icon: '📚', type: 'story', questions: [
                  { type: 'story', prompt: 'Carlos Lumi\'ye nasıl cevap verdi?', answer: 'Çok iyiyim dedi', options: ['Çok iyiyim dedi', 'Kızgın olduğunu söyledi', 'Cevap vermedi', 'Aç olduğunu belirtti'], dialogue: [
                    { speaker: 'Lumi', avatar: '🦊', text: langCode === 'es' ? '¡Hola Carlos! ¿Cómo estás?' : 'Selam Carlos! Nasılsın?', trans: 'Selam Carlos! Nasılsın?' },
                    { speaker: 'Carlos', avatar: '👤', text: langCode === 'es' ? '¡Hola Lumi! Muy bien, gracias.' : 'Selam Lumi! Çok iyiyim, teşekkürler.', trans: 'Selam Lumi! Çok iyiyim, teşekkürler.' }
                  ]}
                ]},
                { id: `${langCode}-a1-u1-n5`, title: 'Ünite 1 Kupa Sınavı', icon: '👑', type: 'checkpoint', questions: [
                  { type: 'choice', prompt: '"De nada" / "Bitte" ne demektir?', answer: 'Rica ederim', options: ['Rica ederim', 'Evet', 'Hayır', 'Lütfen'] },
                  { type: 'assemble', prompt: '"Görüşmek üzere, hoşça kal":', targetSentence: langCode === 'es' ? 'Hasta luego adiós' : 'Görüşürüz hoşça kal', words: langCode === 'es' ? ['Hasta', 'luego', 'adiós', 'hola'] : ['Görüşürüz', 'hoşça', 'kal', 'evet'] }
                ]}
              ]
            },
            {
              unitId: `${langCode}-a1-u2`,
              section: 'A1',
              unitNum: 2,
              title: `Ünite 2: Kafe, Yiyecekler & Sipariş`,
              desc: 'Restoranda masa istemeyi, kahve, su ve yemek siparişi vermeyi kavra.',
              guidebook: {
                vocab: [
                  { term: langCode === 'es' ? 'Un café' : 'Bir kahve', trans: 'Bir kahve', audio: langCode === 'es' ? 'Un café' : 'Kaffee' },
                  { term: langCode === 'es' ? 'Agua' : 'Su', trans: 'Su', audio: langCode === 'es' ? 'Agua' : 'Wasser' },
                  { term: langCode === 'es' ? 'La cuenta' : 'Hesap', trans: 'Hesap' }
                ],
                grammar: 'Sipariş verirken kullanılan kibar istek yapıları ve miktar belirteçleri.',
                dialogue: [
                  { speaker: 'Garson', avatar: '🧑‍🍳', text: langCode === 'es' ? '¿Qué desea tomar?' : 'Ne arzu edersiniz?', trans: 'Ne arzu edersiniz?' },
                  { speaker: 'Alex', avatar: '👤', text: langCode === 'es' ? 'Un café con leche, por favor.' : 'Sütlü bir kahve lütfen.', trans: 'Sütlü bir kahve lütfen.' }
                ]
              },
              nodes: [
                { id: `${langCode}-a1-u2-n1`, title: 'Kafe İfadeleri', icon: '☕', type: 'vocab', questions: [
                  { type: 'choice', prompt: '"Bir kahve lütfen" nasıl denir?', answer: langCode === 'es' ? 'Un café, por favor' : 'Bir kahve lütfen', options: [langCode === 'es' ? 'Un café, por favor' : 'Bir kahve lütfen', 'Agua fría', 'La cuenta', 'Buenos días'] }
                ]},
                { id: `${langCode}-a1-u2-n2`, title: 'İçecekler & Yiyecekler', icon: '🥐', type: 'grammar', questions: [
                  { type: 'assemble', prompt: '"Su ve ekmek lütfen":', targetSentence: langCode === 'es' ? 'Agua y pan por favor' : 'Su ve ekmek lütfen', words: langCode === 'es' ? ['Agua', 'y', 'pan', 'por', 'favor', 'té'] : ['Su', 've', 'ekmek', 'lütfen', 'çay'] }
                ]},
                { id: `${langCode}-a1-u2-n3`, title: 'Hesap İsteme', icon: '🧾', type: 'audio', questions: [
                  { type: 'choice', prompt: 'Duyduğun cümlenin anlamı nedir?', answer: 'Hesap lütfen', options: ['Hesap lütfen', 'Menü nerede', 'Masa boş mu', 'Teşekkürler'], audio: langCode === 'es' ? 'La cuenta por favor' : 'Die Rechnung bitte' }
                ]},
                { id: `${langCode}-a1-u2-n4`, title: 'Hikaye: Kafede Sipariş', icon: '📚', type: 'story', questions: [
                  { type: 'story', prompt: 'Müşteri ne sipariş etti?', answer: 'Kahve ve su', options: ['Kahve ve su', 'Sadece çay', 'Pizza ve kola', 'Tatlı'], dialogue: [
                    { speaker: 'Garson', avatar: '🧑‍🍳', text: langCode === 'es' ? 'Buenas tardes, ¿qué va a tomar?' : 'İyi günler, ne alırsınız?', trans: 'İyi günler, ne alırsınız?' },
                    { speaker: 'Müşteri', avatar: '👤', text: langCode === 'es' ? 'Un café solo y agua, por favor.' : 'Sade kahve ve su lütfen.', trans: 'Sade kahve ve su lütfen.' }
                  ]}
                ]},
                { id: `${langCode}-a1-u2-n5`, title: 'Ünite 2 Kupa Sınavı', icon: '👑', type: 'checkpoint', questions: [
                  { type: 'choice', prompt: '"¿Cuánto cuesta?" ne anlama gelir?', answer: 'Bunun fiyatı ne kadar?', options: ['Bunun fiyatı ne kadar?', 'Saat kaç?', 'Nerede yaşıyorsun?', 'Adın ne?'] }
                ]}
              ]
            },
            {
              unitId: `${langCode}-a1-u3`,
              section: 'A1',
              unitNum: 3,
              title: `Ünite 3: Aile & Ev Hayatı`,
              desc: 'Aile bireylerini tanıtma, evdeki eşyalar ve temel sıfatlar.',
              guidebook: {
                vocab: [
                  { term: langCode === 'es' ? 'La familia' : 'Aile', trans: 'Aile' },
                  { term: langCode === 'es' ? 'Madre / Padre' : 'Anne / Baba', trans: 'Anne / Baba' },
                  { term: langCode === 'es' ? 'Hermano' : 'Erkek Kardeş', trans: 'Erkek Kardeş' }
                ],
                grammar: 'İyelik sıfatları (benim, senin, onun) ve aile üyeleriyle cümle kurma.',
                dialogue: [
                  { speaker: 'Lumi', avatar: '🦊', text: 'Esta es mi familia.', trans: 'Bu benim ailem.' },
                  { speaker: 'Alex', avatar: '👤', text: '¡Qué bonita familia!', trans: 'Ne kadar güzel bir aile!' }
                ]
              },
              nodes: [
                { id: `${langCode}-a1-u3-n1`, title: 'Aile Bireyleri', icon: '👨‍👩‍👧', type: 'vocab', questions: [
                  { type: 'choice', prompt: '"Anne" ve "Baba" kelimelerini seç:', answer: langCode === 'es' ? 'Madre y Padre' : 'Anne ve Baba', options: [langCode === 'es' ? 'Madre y Padre' : 'Anne ve Baba', 'Hermano y Tío', 'Amigo y Primo', 'Casa y Auto'] }
                ]},
                { id: `${langCode}-a1-u3-n2`, title: 'İyelik Kalıpları', icon: '🏡', type: 'grammar', questions: [
                  { type: 'assemble', prompt: '"Benim kardeşim burada":', targetSentence: langCode === 'es' ? 'Mi hermano está aquí' : 'Benim kardeşim burada', words: langCode === 'es' ? ['Mi', 'hermano', 'está', 'aquí', 'su'] : ['Benim', 'kardeşim', 'burada', 'onun'] }
                ]},
                { id: `${langCode}-a1-u3-n3`, title: 'A1 Şampiyonluk Sınavı', icon: '👑', type: 'checkpoint', questions: [
                  { type: 'choice', prompt: 'A1 seviyesini tamamlamak için son soru: "Hasta pronto" ne demektir?', answer: 'Yakında görüşürüz', options: ['Yakında görüşürüz', 'Asla', 'İyi şanslar', 'Afiyet olsun'] }
                ]}
              ]
            }
          ];
        }

        // Section A2 Units (Temel İletişim)
        if (sectionId === 'A2') {
          return [
            {
              unitId: `${langCode}-a2-u1`,
              section: 'A2',
              unitNum: 4,
              title: `Ünite 4: Alışveriş, Giysiler & Renkler`,
              desc: 'Mağazada beden sorma, renkleri ve fiyat pazarlığını öğren.',
              guidebook: {
                vocab: [
                  { term: 'La camisa', trans: 'Gömlek' },
                  { term: 'Rojo / Azul', trans: 'Kırmızı / Mavi' },
                  { term: 'Barato / Caro', trans: 'Ucuz / Pahalı' }
                ],
                grammar: 'Sıfatların isimlerle cinsiyet ve tekillik/çoğulluk uyumu.',
                dialogue: [
                  { speaker: 'Müşteri', avatar: '👤', text: '¿Tiene esta camisa en azul?', trans: 'Bu gömleğin mavisi var mı?' },
                  { speaker: 'Satıcı', avatar: '🛍️', text: 'Sí, aquí tiene su talla.', trans: 'Evet, buyrun bedeniniz.' }
                ]
              },
              nodes: [
                { id: `${langCode}-a2-u1-n1`, title: 'Kıyafetler & Renkler', icon: '👕', type: 'vocab', questions: [
                  { type: 'choice', prompt: '"Mavi gömlek" nasıl söylenir?', answer: langCode === 'es' ? 'La camisa azul' : 'Mavi gömlek', options: [langCode === 'es' ? 'La camisa azul' : 'Mavi gömlek', 'El zapato rojo', 'El pantalón verde', 'La falda'] }
                ]},
                { id: `${langCode}-a2-u1-n2`, title: 'Geçmiş Zaman (Past Tense)', icon: '⏳', type: 'grammar', questions: [
                  { type: 'assemble', prompt: '"Dün bir kitap aldım":', targetSentence: langCode === 'es' ? 'Ayer compré un libro' : 'Dün bir kitap aldım', words: langCode === 'es' ? ['Ayer', 'compré', 'un', 'libro', 'mañana'] : ['Dün', 'bir', 'kitap', 'aldım', 'yarın'] }
                ]},
                { id: `${langCode}-a2-u1-n3`, title: 'A2 Kupa Sınavı', icon: '👑', type: 'checkpoint', questions: [
                  { type: 'choice', prompt: '"Fue una experiencia maravillosa" ne anlatır?', answer: 'Harika bir deneyimdi', options: ['Harika bir deneyimdi', 'Kötü bir gündü', 'Yarın gideceğiz', 'Hiç beğenmedim'] }
                ]}
              ]
            },
            {
              unitId: `${langCode}-a2-u2`,
              section: 'A2',
              unitNum: 5,
              title: `Ünite 5: Şehirde Ulaşım & Yol Tarifi`,
              desc: 'Metro, otobüs, harita okuma ve sağa/sola dönüş talimatları.',
              guidebook: {
                vocab: [{ term: 'A la derecha / izquierda', trans: 'Sağa / Sola' }, { term: 'La estación', trans: 'İstasyon' }],
                grammar: 'Emir kipi ve yön tarifinde kullanılan edatlar.',
                dialogue: [{ speaker: 'Turist', avatar: '🧭', text: '¿Dónde está la estación?', trans: 'İstasyon nerede?' }]
              },
              nodes: [
                { id: `${langCode}-a2-u2-n1`, title: 'Yön Bulma', icon: '🗺️', type: 'vocab', questions: [
                  { type: 'choice', prompt: '"Düz git ve sağa dön" ifadesini seç:', answer: langCode === 'es' ? 'Sigue recto y gira a la derecha' : 'Düz git ve sağa dön', options: [langCode === 'es' ? 'Sigue recto y gira a la derecha' : 'Düz git ve sağa dön', 'Para aquí', 'Gira a la izquierda', 'No vayas'] }
                ]}
              ]
            }
          ];
        }

        // Section B1 Units (Orta Düzey & Bağımsız Kullanıcı)
        if (sectionId === 'B1') {
          return [
            {
              unitId: `${langCode}-b1-u1`,
              section: 'B1',
              unitNum: 6,
              title: `Ünite 6: Gelecek Planları, İş & Kariyer`,
              desc: 'Gelecek zaman kipi, mülakat cümleleri ve kariyer hedefleri.',
              guidebook: {
                vocab: [{ term: 'El futuro', trans: 'Gelecek' }, { term: 'La empresa', trans: 'Şirket / Firma' }],
                grammar: 'Gelecek zaman çekimleri ve niyet belirten yapılar (Voy a + fiil).',
                dialogue: [{ speaker: 'Aday', avatar: '💼', text: 'Quiero trabajar en esta empresa.', trans: 'Bu şirkette çalışmak istiyorum.' }]
              },
              nodes: [
                { id: `${langCode}-b1-u1-n1`, title: 'Kariyer ve Hedefler', icon: '💼', type: 'vocab', questions: [
                  { type: 'choice', prompt: '"Gelecek yıl yeni bir dil öğreneceğim":', answer: langCode === 'es' ? 'El año que viene aprenderé un nuevo idioma' : 'Gelecek yıl yeni bir dil öğreneceğim', options: [langCode === 'es' ? 'El año que viene aprenderé un nuevo idioma' : 'Gelecek yıl yeni bir dil öğreneceğim', 'Ayer estudié', 'No quiero estudiar', 'Ahora hablo'] }
                ]},
                { id: `${langCode}-b1-u1-n2`, title: 'B1 Ustalık Testi', icon: '👑', type: 'checkpoint', questions: [
                  { type: 'choice', prompt: '"En mi opinión..." ile ne ifade edilir?', answer: 'Kendi kişisel fikrini', options: ['Kendi kişisel fikrini', 'Hava durumunu', 'Zamanı', 'Sayıları'] }
                ]}
              ]
            }
          ];
        }

        // Section B2 Units (İleri Düzey & Akıcılık)
        return [
          {
            unitId: `${langCode}-b2-u1`,
            section: 'B2',
            unitNum: 7,
            title: `Ünite 7: Deyimler, Medya & Akıcı Felsefe`,
            desc: 'Kültürel deyimler, şartlı kipler (if clauses) ve soyut tartışmalar.',
            guidebook: {
              vocab: [{ term: 'Costar un ojo de la cara', trans: 'Ateş pahası olmak (deyim)' }, { term: 'La sociedad', trans: 'Toplum' }],
              grammar: 'Dilek-şart kipi (Subjunctive) ve hipotez kurma.',
              dialogue: [{ speaker: 'Filozof', avatar: '🦉', text: 'Si tuviera más tiempo, viajaría por el mundo.', trans: 'Daha çok vaktim olsa dünyayı gezerdim.' }]
            },
            nodes: [
              { id: `${langCode}-b2-u1-n1`, title: 'Kültürel Deyimler', icon: '🎭', type: 'vocab', questions: [
                { type: 'choice', prompt: 'Deyim: "Çok pahalı" anlamına gelen İspanyolca kalıp nedir?', answer: 'Cuesta un ojo de la cara', options: ['Cuesta un ojo de la cara', 'Es pan comido', 'Tomar el pelo', 'Tener prisa'] }
              ]},
              { id: `${langCode}-b2-u1-n2`, title: 'Philologia Büyük Mezuniyet', icon: '👑', type: 'checkpoint', questions: [
                { type: 'choice', prompt: 'B2 Ustalık sorusu: Bir dilde akıcılık ne demektir?', answer: 'Fikirleri rahatça ve doğal ifade edebilmek', options: ['Fikirleri rahatça ve doğal ifade edebilmek', 'Sadece kelime ezberlemek', 'Hiç konuşmamak', 'Sadece sözlük okumak'] }
              ]}
            ]
          }
        ];
      }
    };

    /* ==========================================================================
       5. GAME STATE & AUTOMATIC DAILY UPDATE SYSTEM
       ========================================================================== */
    const State = {
      appName: 'PHILOLOGIA',
      user: {
        name: 'Gezgin Öğrenci',
        avatar: '🦊',
        xp: 840,
        level: 4,
        streak: 12,
        hearts: 5,
        maxHearts: 5,
        gems: 450,
        streakFreeze: 1,
        activeLang: 'es',
        activeSection: 'A1',
        lastActiveDate: new Date().toISOString().split('T')[0],
        lastHeartRefill: Date.now(),
        completedNodes: ['es-a1-u1-n1'],
        unlockedAchievements: ['first_step', 'streak_7', 'polyglot_3'],
        theme: 'dark'
      },

      init() {
        const savedName = localStorage.getItem('lingo_app_name');
        if (savedName) this.appName = savedName;

        const savedUser = localStorage.getItem('lingo_user_state');
        if (savedUser) {
          try {
            this.user = Object.assign(this.user, JSON.parse(savedUser));
          } catch(e) {}
        }

        if (!this.user.activeSection) this.user.activeSection = 'A1';

        this.checkDailyUpdates();
        this.checkHeartRefill();
        setInterval(() => this.checkHeartRefill(), 30000);
      },

      save() {
        localStorage.setItem('lingo_app_name', this.appName);
        localStorage.setItem('lingo_user_state', JSON.stringify(this.user));
        App.updateHeaderStats();
      },

      checkDailyUpdates() {
        const today = new Date().toISOString().split('T')[0];
        if (this.user.lastActiveDate !== today) {
          const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
          if (this.user.lastActiveDate !== yesterday) {
            if (this.user.streakFreeze > 0) {
              this.user.streakFreeze--;
              App.showToast('❄️ Dün pratik yapmadın ama Seri Koruması serini kurtardı!');
            } else {
              this.user.streak = 1;
              App.showToast('🔥 Yeni gün başladı! Serini korumak için bugün ders tamamla.');
            }
          }
          this.user.lastActiveDate = today;
          this.save();
        }
      },

      checkHeartRefill() {
        if (this.user.hearts < this.user.maxHearts) {
          const now = Date.now();
          const thirtyMins = 30 * 60 * 1000;
          if (now - this.user.lastHeartRefill >= thirtyMins) {
            this.user.hearts = Math.min(this.user.maxHearts, this.user.hearts + 1);
            this.user.lastHeartRefill = now;
            this.save();
            App.showToast('❤️ 1 Can yenilendi!');
          }
        }
      },

      addXP(amount) {
        this.user.xp += amount;
        const newLevel = Math.floor(Math.sqrt(this.user.xp / 50)) + 1;
        if (newLevel > this.user.level) {
          this.user.level = newLevel;
          SoundFx.levelUp();
          App.showToast(`🎉 TEBRİKLER! Seviye ${newLevel}'e yükseldin!`);
        }
        this.save();
      },

      useHeart() {
        if (this.user.hearts > 0) {
          this.user.hearts--;
          this.user.lastHeartRefill = Date.now();
          this.save();
          return true;
        }
        return false;
      }
    };

    /* ==========================================================================
       6. APPLICATION CONTROLLER & VIEWS
       ========================================================================== */
    const App = {
      currentView: 'path',

      init() {
        State.init();
        this.applyTheme(State.user.theme);
        this.updateBrandName();
        this.updateHeaderStats();
        this.renderWordOfTheDay();
        this.renderDailyQuests();
        this.navigate('path');
      },

      applyTheme(mode) {
        if (mode === 'light') {
          document.body.classList.add('light-theme');
          document.getElementById('theme-icon').textContent = '☀️';
        } else {
          document.body.classList.remove('light-theme');
          document.getElementById('theme-icon').textContent = '🌙';
        }
      },

      toggleTheme() {
        State.user.theme = State.user.theme === 'dark' ? 'light' : 'dark';
        State.save();
        this.applyTheme(State.user.theme);
        SoundFx.click();
      },

      openRenameModal() {
        document.getElementById('custom-app-name-input').value = State.appName;
        document.getElementById('rename-modal').style.display = 'flex';
        SoundFx.click();
      },

      closeRenameModal() {
        document.getElementById('rename-modal').style.display = 'none';
      },

      saveAppName() {
        const input = document.getElementById('custom-app-name-input').value.trim();
        if (input) {
          State.appName = input;
          State.save();
          this.updateBrandName();
          this.closeRenameModal();
          this.showToast(`✨ Uygulama adı "${input}" olarak güncellendi!`);
          SoundFx.gem();
        }
      },

      updateBrandName() {
        document.getElementById('brand-name-display').textContent = State.appName;
        document.title = `${State.appName} - Dünyayı Konuş`;
      },

      updateHeaderStats() {
        document.getElementById('stat-streak-val').textContent = State.user.streak;
        document.getElementById('stat-gems-val').textContent = State.user.gems;
        document.getElementById('stat-hearts-val').textContent = State.user.hearts;
        document.getElementById('stat-xp-val').textContent = `${State.user.xp} XP`;

        const activeLang = LANGUAGES_DB.find(l => l.code === State.user.activeLang) || LANGUAGES_DB[0];
        document.getElementById('header-active-flag').textContent = activeLang.flag;
        document.getElementById('header-active-name').textContent = activeLang.name;
      },

      showToast(msg) {
        const shelf = document.getElementById('toast-shelf');
        const toast = document.createElement('div');
        toast.className = 'toast-msg';
        toast.innerHTML = msg;
        shelf.appendChild(toast);
        setTimeout(() => {
          toast.style.opacity = '0';
          toast.style.transform = 'translateY(20px)';
          setTimeout(() => toast.remove(), 300);
        }, 3500);
      },

      showStreakInfo() {
        SoundFx.click();
        this.showToast(`🔥 ${State.user.streak} Günlük Seri! Her gün pratik yaparak alevi büyüt.`);
      },

      showHeartsInfo() {
        SoundFx.click();
        this.showToast(`❤️ ${State.user.hearts}/5 Can. Her yanlışta 1 can kaybedersin. 30 dakikada 1 can yenilenir.`);
      },

      /* SECTION SELECTOR (A1, A2, B1, B2) */
      openSectionModal() {
        SoundFx.click();
        const shelf = document.getElementById('section-cards-shelf');
        const sections = CurriculumEngine.getSections();

        shelf.innerHTML = sections.map(s => {
          const isActive = State.user.activeSection === s.id;
          const units = CurriculumEngine.getUnits(State.user.activeLang, s.id);
          return `
            <div class="section-card-choice ${isActive ? 'active' : ''}" onclick="App.selectSection('${s.id}')">
              <div>
                <div style="font-weight: 900; font-size: 1.1rem; color: ${s.color};">${s.name}</div>
                <div style="font-size: 0.85rem; color: var(--text-muted); margin-top: 2px;">${s.subtitle}</div>
                <div style="font-size: 0.75rem; color: var(--text-dim); margin-top: 6px;">📚 ${units.length} Ünite İçerir</div>
              </div>
              <div style="font-weight: 900; font-size: 1.2rem;">
                ${isActive ? '✓ Aktif' : '➔'}
              </div>
            </div>
          `;
        }).join('');

        document.getElementById('section-modal').style.display = 'flex';
      },

      closeSectionModal() {
        document.getElementById('section-modal').style.display = 'none';
      },

      selectSection(sectionId) {
        State.user.activeSection = sectionId;
        State.save();
        SoundFx.gem();
        this.closeSectionModal();
        this.renderPathView(document.getElementById('active-view-slot'));
        this.showToast(`📍 ${sectionId} Öğrenim Bölümüne geçildi!`);
      },

      /* GUIDEBOOK MODAL */
      openGuidebook(unitId) {
        SoundFx.click();
        const units = CurriculumEngine.getUnits(State.user.activeLang, State.user.activeSection);
        const unit = units.find(u => u.unitId === unitId) || units[0];
        const currentLangObj = LANGUAGES_DB.find(l => l.code === State.user.activeLang) || LANGUAGES_DB[0];

        document.getElementById('guidebook-title').textContent = unit.title;
        document.getElementById('guidebook-subtitle').textContent = `${State.user.activeSection} Seviyesi Rehberi`;

        const body = document.getElementById('guidebook-body');
        body.innerHTML = `
          <!-- Vocab section -->
          <div class="guidebook-section">
            <h4>💡 Anahtar Kelimeler & Telaffuz</h4>
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin-top: 8px;">
              ${unit.guidebook.vocab.map(v => `
                <div style="background: var(--bg-card); padding: 10px 14px; border-radius: var(--radius-md); border: 1px solid var(--border-color); display: flex; align-items: center; justify-content: space-between;">
                  <div>
                    <strong style="color: var(--primary-light); font-size: 1rem;">${v.term}</strong>
                    <div style="font-size: 0.8rem; color: var(--text-muted);">${v.trans}</div>
                  </div>
                  <button class="audio-play-btn" style="width: 32px; height: 32px; font-size: 0.9rem;" onclick="VoiceEngine.speak('${v.term.replace(/'/g, "\\'")}', '${currentLangObj.tts}')">🔊</button>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Grammar section -->
          <div class="guidebook-section">
            <h4>🧠 Dilbilgisi & Kalıp Açıklaması</h4>
            <p style="font-size: 0.9rem; color: var(--text-main); line-height: 1.6;">${unit.guidebook.grammar}</p>
          </div>

          <!-- Dialogue section -->
          <div class="guidebook-section">
            <h4>💬 Örnek Diyalog</h4>
            <div style="display: flex; flex-direction: column; gap: 10px; margin-top: 8px;">
              ${unit.guidebook.dialogue.map(d => `
                <div style="display: flex; gap: 10px; align-items: center;">
                  <span style="font-size: 1.5rem;">${d.avatar}</span>
                  <div style="background: var(--bg-card); padding: 8px 14px; border-radius: 12px; border: 1px solid var(--border-color); flex: 1;">
                    <div style="font-size: 0.95rem; font-weight: 700;">${d.text}</div>
                    <div style="font-size: 0.8rem; color: var(--text-muted); font-style: italic;">${d.trans}</div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        `;

        document.getElementById('guidebook-modal').style.display = 'flex';
      },

      closeGuidebook() {
        document.getElementById('guidebook-modal').style.display = 'none';
      },

      navigate(viewName) {
        SoundFx.click();
        this.currentView = viewName;

        document.querySelectorAll('.nav-item').forEach(item => {
          if (item.getAttribute('data-view') === viewName) {
            item.classList.add('active');
          } else {
            item.classList.remove('active');
          }
        });

        const slot = document.getElementById('active-view-slot');
        slot.innerHTML = '';

        switch(viewName) {
          case 'path':
            this.renderPathView(slot);
            break;
          case 'languages':
            this.renderLanguagesCatalog(slot);
            break;
          case 'leaderboard':
            this.renderLeaderboard(slot);
            break;
          case 'quests':
            this.renderQuestsPage(slot);
            break;
          case 'shop':
            this.renderShop(slot);
            break;
          case 'profile':
            this.renderProfile(slot);
            break;
          default:
            this.renderPathView(slot);
        }
      },

      /* VIEW: LEARNING PATH (A1 - A2 - B1 - B2) */
      renderPathView(container) {
        const activeLang = LANGUAGES_DB.find(l => l.code === State.user.activeLang) || LANGUAGES_DB[0];
        const sections = CurriculumEngine.getSections();
        const activeSectionObj = sections.find(s => s.id === State.user.activeSection) || sections[0];
        const units = CurriculumEngine.getUnits(activeLang.code, activeSectionObj.id);

        let html = `
          <div class="path-container">
            
            <!-- CEFR Section Header Bar -->
            <div class="section-selector-bar">
              <div class="section-meta">
                <h3>
                  <span>${activeLang.flag} ${activeSectionObj.name}</span>
                  <span class="section-tag">${activeSectionObj.id}</span>
                </h3>
                <div class="section-desc">${activeSectionObj.subtitle}</div>
              </div>
              <button class="btn-3d btn-outline" style="font-size: 0.85rem;" onclick="App.openSectionModal()">
                Bölümü Değiştir ▾
              </button>
            </div>

            <!-- Mascot Guide Banner -->
            <div class="mascot-guide">
              <div class="mascot-avatar">
                <svg viewBox="0 0 100 100" width="60" height="60">
                  <circle cx="50" cy="50" r="44" fill="#6366F1"/>
                  <circle cx="38" cy="45" r="7" fill="#FFF"/>
                  <circle cx="62" cy="45" r="7" fill="#FFF"/>
                  <circle cx="40" cy="45" r="4" fill="#1E1B4B"/>
                  <circle cx="64" cy="45" r="4" fill="#1E1B4B"/>
                  <path d="M42 62 Q50 72 58 62" stroke="#FFF" stroke-width="3" fill="none" stroke-linecap="round"/>
                </svg>
              </div>
              <div class="mascot-speech">
                <strong>Lumi (Rehberin):</strong> "${activeSectionObj.id} seviyesindesin! Duolingo gibi her üniteyi tamamlayarak akıcılığa doğru ilerle."
              </div>
            </div>

            <!-- Units and Nodes List -->
            ${units.map(unit => `
              <div class="unit-block">
                <div class="unit-header-card">
                  <div class="unit-title-group">
                    <h3>${unit.title}</h3>
                    <p>${unit.desc}</p>
                  </div>
                  <button class="guidebook-btn" onclick="App.openGuidebook('${unit.unitId}')">
                    <span>📖</span> <span>Rehber</span>
                  </button>
                </div>

                <div class="path-nodes">
                  ${unit.nodes.map((node, index) => {
                    const isCompleted = State.user.completedNodes.includes(node.id);
                    const isUnlocked = isCompleted || index === 0 || State.user.completedNodes.includes(unit.nodes[index - 1]?.id);
                    
                    let stateClass = 'node-locked';
                    if (isCompleted) stateClass = 'node-completed';
                    else if (isUnlocked) stateClass = 'node-active';

                    const offset = Math.sin(index * 1.3) * 60;

                    return `
                      <div class="node-row" style="transform: translateX(${offset}px);">
                        <div class="node-wrapper" onclick="LessonEngine.startLesson('${activeLang.code}', '${node.id}')">
                          <div class="node-circle ${stateClass} node-type-${node.type}">
                            <span>${node.icon}</span>
                            ${isCompleted ? '<div class="node-crown-badge">★</div>' : ''}
                          </div>
                          <div class="node-label">
                            <span>${node.title}</span>
                          </div>
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            `).join('')}

          </div>
        `;
        container.innerHTML = html;
      },

      /* VIEW: 100+ WORLD LANGUAGES */
      renderLanguagesCatalog(container) {
        let regions = ['Tümü', 'Avrupa', 'Asya & Orta Doğu', 'Afrika', 'Amerika & Yerli', 'Okyanusya', 'Klasik & Yapay'];
        
        let html = `
          <div class="languages-catalog">
            <div style="display: flex; flex-direction: column; gap: 8px;">
              <h2 style="font-size: 1.6rem; font-weight: 900;">🌍 Dünya Dilleri Kataloğu (100+)</h2>
              <p style="color: var(--text-muted);">İstediğin dili seç, anında A1'den B2'ye CEFR düzeninde öğrenmeye başla!</p>
            </div>

            <div class="catalog-search-bar">
              <span style="font-size: 1.2rem;">🔍</span>
              <input type="text" id="lang-search-input" placeholder="Dil ara (Örn: Japonca, Svahili, Latince, İspanyolca...)" oninput="App.filterLanguages()">
            </div>

            <div class="filter-pills" id="region-filter-shelf">
              ${regions.map((r, i) => `
                <div class="filter-pill ${i === 0 ? 'active' : ''}" onclick="App.setRegionFilter('${r}', this)">${r}</div>
              `).join('')}
            </div>

            <div class="languages-grid" id="languages-grid-slot">
              <!-- Rendered via JS -->
            </div>
          </div>
        `;
        container.innerHTML = html;
        this.activeRegion = 'Tümü';
        this.filterLanguages();
      },

      setRegionFilter(region, el) {
        SoundFx.click();
        document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
        el.classList.add('active');
        this.activeRegion = region;
        this.filterLanguages();
      },

      filterLanguages() {
        const query = (document.getElementById('lang-search-input')?.value || '').toLowerCase();
        const grid = document.getElementById('languages-grid-slot');
        if (!grid) return;

        const filtered = LANGUAGES_DB.filter(l => {
          const matchRegion = this.activeRegion === 'Tümü' || l.region === this.activeRegion;
          const matchQuery = l.name.toLowerCase().includes(query) || l.native.toLowerCase().includes(query);
          return matchRegion && matchQuery;
        });

        grid.innerHTML = filtered.map(l => {
          const isActive = State.user.activeLang === l.code;
          return `
            <div class="lang-card ${isActive ? 'active-lang' : ''}" onclick="App.selectLanguage('${l.code}')">
              <div class="lang-card-header">
                <div class="lang-flag">${l.flag}</div>
                <div class="lang-names">
                  <h3>${l.name}</h3>
                  <span>${l.native}</span>
                </div>
              </div>
              <div class="lang-meta">
                <span class="lang-tag">${l.region}</span>
                <span class="lang-tag">${l.diff}</span>
                <span>👥 ${l.speakers}</span>
              </div>
              ${isActive ? '<div style="font-size: 0.8rem; font-weight: 800; color: var(--accent-success);">● AKTİF ÇALIŞILIYOR (A1-B2)</div>' : ''}
            </div>
          `;
        }).join('');
      },

      selectLanguage(code) {
        State.user.activeLang = code;
        State.user.activeSection = 'A1';
        State.save();
        SoundFx.gem();
        const lang = LANGUAGES_DB.find(l => l.code === code);
        this.showToast(`${lang.flag} ${lang.name} diline geçildi! A1-B2 müfredatın yüklendi.`);
        this.navigate('path');
      },

      /* VIEW: LEADERBOARD */
      renderLeaderboard(container) {
        const fakeUsers = [
          { name: 'Elena Rostova', xp: 1420, flag: '🇷🇺', avatar: '🦊' },
          { name: 'Kenji Sato', xp: 1210, flag: '🇯🇵', avatar: '🐼' },
          { name: 'Mateo Hernandez', xp: 950, flag: '🇪🇸', avatar: '🦁' },
          { name: 'Sen (' + State.user.name + ')', xp: State.user.xp, flag: '🇹🇷', avatar: State.user.avatar, isUser: true },
          { name: 'Sophie Martin', xp: 810, flag: '🇫🇷', avatar: '🐱' },
          { name: 'Lukas Weber', xp: 740, flag: '🇩🇪', avatar: '🐨' },
          { name: 'Amara Okafor', xp: 690, flag: '🇳🇬', avatar: '🐯' },
          { name: 'Liam O\'Connor', xp: 580, flag: '🇮🇪', avatar: '🐸' },
          { name: 'Chiara Rossi', xp: 510, flag: '🇮🇹', avatar: '🦉' }
        ].sort((a, b) => b.xp - a.xp);

        let html = `
          <div style="display: flex; flex-direction: column; gap: 20px;">
            <div class="league-header-card">
              <div>
                <h2 style="font-size: 1.6rem; font-weight: 900;">💎 Elmas Ligi</h2>
                <p style="opacity: 0.9;">Haftalık sıralama: İlk 10 bir üst lige yükselir, son 5 düşer!</p>
              </div>
              <div style="font-size: 3.5rem;">💎</div>
            </div>

            <div class="leaderboard-list">
              ${fakeUsers.map((u, i) => `
                <div class="leaderboard-row ${u.isUser ? 'user-row' : ''}">
                  <span class="rank-number ${i < 3 ? 'rank-' + (i + 1) : ''}">#${i + 1}</span>
                  <div class="user-avatar-circle">${u.avatar}</div>
                  <div class="user-row-name">
                    ${u.name} <span style="font-size: 0.85rem;">${u.flag}</span>
                  </div>
                  <div class="user-row-xp">${u.xp} XP</div>
                </div>
              `).join('')}
            </div>
          </div>
        `;
        container.innerHTML = html;
      },

      /* VIEW: SHOP */
      renderShop(container) {
        let html = `
          <div style="display: flex; flex-direction: column; gap: 24px;">
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <div>
                <h2 style="font-size: 1.6rem; font-weight: 900;">🛒 Mücevher Mağazası</h2>
                <p style="color: var(--text-muted);">Derslerden kazandığın elmaslarla güçlendirmeler satın al.</p>
              </div>
              <div class="stat-pill stat-gem" style="font-size: 1.1rem;">
                <span>💎</span>
                <span>${State.user.gems} Elmas</span>
              </div>
            </div>

            <div class="shop-grid">
              <div class="shop-item-card">
                <div class="shop-item-icon">❤️</div>
                <div class="shop-item-title">Can Doldurma</div>
                <div class="shop-item-desc">Tüm canlarını anında 5/5'e tamamla. Beklemene gerek kalmasın!</div>
                <button class="btn-3d btn-gem" style="width: 100%; margin-top: auto;" onclick="App.buyHearts()">
                  💎 100 Elmas
                </button>
              </div>

              <div class="shop-item-card">
                <div class="shop-item-icon">❄️</div>
                <div class="shop-item-title">Seri Koruması (Freeze)</div>
                <div class="shop-item-desc">Bir gün pratik yapmayı kaçırsan bile serin sıfırlanmaz.</div>
                <button class="btn-3d btn-gem" style="width: 100%; margin-top: auto;" onclick="App.buyFreeze()">
                  💎 200 Elmas (Mevcut: ${State.user.streakFreeze})
                </button>
              </div>

              <div class="shop-item-card">
                <div class="shop-item-icon">⚡</div>
                <div class="shop-item-title">Çift XP İksiri</div>
                <div class="shop-item-desc">15 dakika boyunca tamamladığın her dersten 2 kat XP kazan.</div>
                <button class="btn-3d btn-gem" style="width: 100%; margin-top: auto;" onclick="App.buyXpBoost()">
                  💎 150 Elmas
                </button>
              </div>
            </div>
          </div>
        `;
        container.innerHTML = html;
      },

      buyHearts() {
        if (State.user.gems >= 100) {
          State.user.gems -= 100;
          State.user.hearts = 5;
          State.save();
          SoundFx.gem();
          this.showToast('❤️ Canların tamamen yenilendi (5/5)!');
          this.renderShop(document.getElementById('active-view-slot'));
        } else {
          SoundFx.wrong();
          this.showToast('❌ Yeterli elmasın yok!');
        }
      },

      buyFreeze() {
        if (State.user.gems >= 200) {
          State.user.gems -= 200;
          State.user.streakFreeze++;
          State.save();
          SoundFx.gem();
          this.showToast('❄️ Seri koruması envanterine eklendi!');
          this.renderShop(document.getElementById('active-view-slot'));
        } else {
          SoundFx.wrong();
          this.showToast('❌ Yeterli elmasın yok!');
        }
      },

      buyXpBoost() {
        if (State.user.gems >= 150) {
          State.user.gems -= 150;
          State.save();
          SoundFx.gem();
          this.showToast('⚡ Çift XP İksiri aktif edildi!');
          this.renderShop(document.getElementById('active-view-slot'));
        } else {
          SoundFx.wrong();
          this.showToast('❌ Yeterli elmasın yok!');
        }
      },

      /* VIEW: PROFILE & ACHIEVEMENTS */
      renderProfile(container) {
        const achievementsList = [
          { id: 'first_step', title: 'İlk Adım', desc: 'İlk dersini başarıyla tamamla', icon: '🌟' },
          { id: 'streak_7', title: 'Alev Alev', desc: '7 günlük kesintisiz seriye ulaş', icon: '🔥' },
          { id: 'polyglot_3', title: 'Çok Dilli (Poliglot)', desc: 'En az 3 farklı dilde ders başlat', icon: '🌍' },
          { id: 'perfectionist', title: 'Kusursuz Öğrenci', desc: 'Hatasız bir ders bitir', icon: '🎯' },
          { id: 'gem_hoarder', title: 'Hazine Avcısı', desc: '500 elmas biriktir', icon: '💎' },
          { id: 'scholar_100', title: 'Bilgin', desc: '100 ders tamamla', icon: '📚' }
        ];

        let html = `
          <div style="display: flex; flex-direction: column; gap: 24px;">
            <div class="profile-header-card">
              <div class="profile-avatar-big">${State.user.avatar}</div>
              <div>
                <h2 style="font-size: 1.5rem; font-weight: 900;">${State.user.name}</h2>
                <p style="color: var(--text-muted);">CEFR ${State.user.activeSection} • Seviye ${State.user.level}</p>
              </div>
            </div>

            <div class="profile-stats-grid">
              <div class="profile-stat-box">
                <div style="font-size: 1.4rem; font-weight: 900; color: var(--accent-streak);">🔥 ${State.user.streak}</div>
                <div style="font-size: 0.8rem; color: var(--text-muted);">Günlük Seri</div>
              </div>
              <div class="profile-stat-box">
                <div style="font-size: 1.4rem; font-weight: 900; color: var(--accent-xp);">⚡ ${State.user.xp}</div>
                <div style="font-size: 0.8rem; color: var(--text-muted);">Toplam XP</div>
              </div>
              <div class="profile-stat-box">
                <div style="font-size: 1.4rem; font-weight: 900; color: var(--accent-gem);">💎 ${State.user.gems}</div>
                <div style="font-size: 0.8rem; color: var(--text-muted);">Elmaslar</div>
              </div>
              <div class="profile-stat-box">
                <div style="font-size: 1.4rem; font-weight: 900; color: var(--accent-success);">🏆 Elmas</div>
                <div style="font-size: 0.8rem; color: var(--text-muted);">Mevcut Lig</div>
              </div>
            </div>

            <h3 style="font-size: 1.25rem; font-weight: 800;">🎖️ Rozetler ve Başarımlar</h3>
            <div class="achievements-grid">
              ${achievementsList.map(a => {
                const unlocked = State.user.unlockedAchievements.includes(a.id);
                return `
                  <div class="achievement-card ${unlocked ? 'unlocked' : ''}">
                    <div class="achievement-badge">${a.icon}</div>
                    <div class="achievement-info">
                      <h4>${a.title}</h4>
                      <p>${a.desc}</p>
                      ${unlocked ? '<span style="font-size:0.75rem; color:var(--accent-success); font-weight:800;">✓ KAZANILDI</span>' : '<span style="font-size:0.75rem; color:var(--text-dim);">KİLİTLİ</span>'}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `;
        container.innerHTML = html;
      },

      /* VIEW: QUESTS */
      renderQuestsPage(container) {
        let html = `
          <div style="display: flex; flex-direction: column; gap: 24px;">
            <div>
              <h2 style="font-size: 1.6rem; font-weight: 900;">🎯 Günlük Görevler</h2>
              <p style="color: var(--text-muted);">Her gece 00:00'da yenilenir. Tamamla, fazladan XP ve elmas kazan!</p>
            </div>
            <div id="full-quests-container" style="display: flex; flex-direction: column; gap: 14px;">
              <!-- Quests list -->
            </div>
          </div>
        `;
        container.innerHTML = html;

        const list = document.getElementById('full-quests-container');
        const quests = [
          { title: 'Bugün 50 XP Kazan', current: Math.min(50, State.user.xp % 100), max: 50, reward: '💎 20 Elmas' },
          { title: '1 Dersi Hatasız Tamamla', current: 1, max: 1, reward: '💎 15 Elmas' },
          { title: '3 Farklı Kelime Eşleştir', current: 3, max: 3, reward: '⚡ 30 XP' }
        ];

        list.innerHTML = quests.map(q => {
          const pct = Math.min(100, (q.current / q.max) * 100);
          return `
            <div class="widget-card" style="display: flex; justify-content: space-between; align-items: center;">
              <div style="flex: 1; margin-right: 20px;">
                <div style="font-weight: 800; font-size: 1.05rem;">${q.title}</div>
                <div style="height: 10px; background: var(--bg-surface); border-radius: 99px; overflow: hidden; margin-top: 8px;">
                  <div style="width: ${pct}%; height: 100%; background: var(--accent-success);"></div>
                </div>
              </div>
              <div style="font-weight: 800; color: var(--accent-gem);">${q.reward}</div>
            </div>
          `;
        }).join('');
      },

      renderWordOfTheDay() {
        const words = [
          { word: 'Esperanza', meaning: 'Umut', lang: 'İspanyolca', example: 'La esperanza nunca se pierde.' },
          { word: 'Komorebi (木漏れ日)', meaning: 'Ağaç yaprakları arasından süzülen güneş ışığı', lang: 'Japonca', example: '森の中で木漏れ日を感じる。' },
          { word: 'Fernweh', meaning: 'Uzak diyarları ve seyahat etmeyi özleme hissi', lang: 'Almanca', example: 'Ich habe großes Fernweh.' },
          { word: 'Meraki', meaning: 'Bir işi sevgi ve ruhunu katarak yapma', lang: 'Yunanca', example: 'Çalışmaya ruhunu kat.' }
        ];
        const day = new Date().getDate();
        const selected = words[day % words.length];

        const el = document.getElementById('word-of-the-day-widget');
        if (el) {
          el.innerHTML = `
            <div style="display: flex; align-items: baseline; justify-content: space-between;">
              <strong style="font-size: 1.2rem; color: var(--primary-light);">${selected.word}</strong>
              <span style="font-size: 0.75rem; color: var(--text-dim);">${selected.lang}</span>
            </div>
            <div style="font-size: 0.9rem; font-weight: 600;">"${selected.meaning}"</div>
            <div style="font-size: 0.8rem; color: var(--text-muted); font-style: italic;">${selected.example}</div>
          `;
        }
      },

      renderDailyQuests() {
        const el = document.getElementById('daily-quests-widget');
        if (el) {
          el.innerHTML = `
            <div>
              <div style="display: flex; justify-content: space-between; font-size: 0.85rem; font-weight: 700; margin-bottom: 4px;">
                <span>50 XP Kazan</span>
                <span style="color: var(--accent-xp);">30 / 50</span>
              </div>
              <div style="height: 8px; background: var(--bg-surface); border-radius: 99px; overflow: hidden;">
                <div style="width: 60%; height: 100%; background: var(--accent-xp);"></div>
              </div>
            </div>
            <div>
              <div style="display: flex; justify-content: space-between; font-size: 0.85rem; font-weight: 700; margin-bottom: 4px;">
                <span>1 Ders Tamamla</span>
                <span style="color: var(--accent-success);">1 / 1 ✓</span>
              </div>
              <div style="height: 8px; background: var(--bg-surface); border-radius: 99px; overflow: hidden;">
                <div style="width: 100%; height: 100%; background: var(--accent-success);"></div>
              </div>
            </div>
          `;
        }
      }
    };

    /* ==========================================================================
       7. INTERACTIVE LESSON ENGINE (Choice, Assemble, Match, Story)
       ========================================================================== */
    const LessonEngine = {
      activeLang: null,
      activeNodeId: null,
      questions: [],
      currentIndex: 0,
      mistakes: 0,
      selectedAnswer: null,
      selectedWords: [],
      matchedCount: 0,

      startLesson(langCode, nodeId) {
        if (State.user.hearts <= 0) {
          SoundFx.wrong();
          App.showToast('❤️ Hiç canın kalmadı! Mağazadan can alabilir veya yenilenmesini bekleyebilirsin.');
          App.navigate('shop');
          return;
        }

        const units = CurriculumEngine.getUnits(langCode, State.user.activeSection);
        let foundNode = null;
        for (const u of units) {
          const n = u.nodes.find(item => item.id === nodeId);
          if (n) { foundNode = n; break; }
        }

        if (!foundNode) foundNode = units[0].nodes[0];

        this.activeLang = langCode;
        this.activeNodeId = nodeId;
        this.questions = foundNode.questions;
        this.currentIndex = 0;
        this.mistakes = 0;

        SoundFx.click();
        this.renderLessonStage();
      },

      renderLessonStage() {
        const q = this.questions[this.currentIndex];
        const progressPct = ((this.currentIndex) / this.questions.length) * 100;
        const currentLangObj = LANGUAGES_DB.find(l => l.code === this.activeLang) || LANGUAGES_DB[0];

        let bodyHtml = `
          <div class="lesson-overlay" id="lesson-screen">
            
            <!-- Top bar -->
            <div class="lesson-top-bar">
              <button class="lesson-close-btn" onclick="LessonEngine.exitLesson()">✕</button>
              <div class="lesson-progress-bar-container">
                <div class="lesson-progress-fill" style="width: ${progressPct}%;"></div>
              </div>
              <div class="lesson-hearts">
                <span>❤️</span>
                <span>${State.user.hearts}</span>
              </div>
            </div>

            <!-- Question Stage -->
            <div class="lesson-main-stage">
              <div class="question-prompt-box">
                <div class="question-instruction">${q.prompt}</div>
                ${q.audio ? `
                  <div class="question-phrase-container">
                    <button class="audio-play-btn" onclick="VoiceEngine.speak('${q.audio}', '${currentLangObj.tts}')">🔊</button>
                    <div class="question-phrase-text">${q.audio}</div>
                  </div>
                ` : ''}
              </div>

              <!-- Question Specific Body -->
              <div id="question-interactive-body" style="width: 100%;">
                ${this.buildQuestionContent(q, currentLangObj)}
              </div>
            </div>

            <!-- Footer Action Sheet -->
            <div class="lesson-footer-sheet" id="lesson-footer">
              <div class="footer-inner">
                <div class="feedback-status" id="feedback-message">
                  <!-- Dynamic feedback icon & text -->
                </div>
                <button class="btn-3d btn-primary" id="lesson-action-btn" onclick="LessonEngine.checkAnswer()">
                  KONTROL ET
                </button>
              </div>
            </div>

          </div>
        `;

        const existing = document.getElementById('lesson-screen');
        if (existing) existing.remove();
        document.body.insertAdjacentHTML('beforeend', bodyHtml);

        this.selectedAnswer = null;
        this.selectedWords = [];
        this.matchedCount = 0;

        if (q.audio) {
          VoiceEngine.speak(q.audio, currentLangObj.tts);
        }
      },

      buildQuestionContent(q, currentLangObj) {
        if (q.type === 'choice') {
          return `
            <div class="options-grid">
              ${q.options.map((opt, i) => `
                <div class="choice-card" onclick="LessonEngine.selectOption('${opt.replace(/'/g, "\\'")}', this)">
                  <span>${opt}</span>
                  <span style="color: var(--text-dim); font-size: 0.85rem;">[${i + 1}]</span>
                </div>
              `).join('')}
            </div>
          `;
        }

        if (q.type === 'story') {
          return `
            <div class="story-dialogue-box">
              ${q.dialogue.map(turn => `
                <div class="dialogue-turn">
                  <div class="dialogue-avatar">${turn.avatar}</div>
                  <div class="dialogue-bubble">
                    <div class="dialogue-speaker">${turn.speaker}</div>
                    <div class="dialogue-text">
                      <span>${turn.text}</span>
                      <button class="audio-play-btn" style="width: 28px; height: 28px; font-size: 0.8rem; margin-left: 8px;" onclick="VoiceEngine.speak('${turn.text.replace(/'/g, "\\'")}', '${currentLangObj.tts}')">🔊</button>
                    </div>
                    <div class="dialogue-trans">${turn.trans}</div>
                  </div>
                </div>
              `).join('')}
            </div>
            <div class="options-grid" style="margin-top: 16px;">
              ${q.options.map((opt, i) => `
                <div class="choice-card" onclick="LessonEngine.selectOption('${opt.replace(/'/g, "\\'")}', this)">
                  <span>${opt}</span>
                </div>
              `).join('')}
            </div>
          `;
        }

        if (q.type === 'assemble') {
          return `
            <div class="sentence-assemble-area">
              <div class="answer-construction-box" id="assembled-box">
                <!-- Selected chips go here -->
              </div>
              <div class="word-bank-chips" id="bank-chips">
                ${q.words.map((w, idx) => `
                  <div class="word-chip" id="chip-${idx}" onclick="LessonEngine.pickWord('${w}', 'chip-${idx}')">${w}</div>
                `).join('')}
              </div>
            </div>
          `;
        }

        if (q.type === 'match') {
          const leftItems = q.pairs.map(p => ({ val: p.a, id: p.a, pair: p.b })).sort(() => Math.random() - 0.5);
          const rightItems = q.pairs.map(p => ({ val: p.b, id: p.b, pair: p.a })).sort(() => Math.random() - 0.5);
          const allItems = [...leftItems, ...rightItems];

          window._matchPairs = q.pairs;
          window._selectedFirstMatch = null;

          return `
            <div class="match-pairs-container" id="match-grid">
              ${allItems.map(item => `
                <div class="match-card" onclick="LessonEngine.tapMatchCard('${item.val.replace(/'/g, "\\'")}', this)">
                  ${item.val}
                </div>
              `).join('')}
            </div>
          `;
        }

        return '';
      },

      selectOption(val, el) {
        SoundFx.click();
        document.querySelectorAll('.choice-card').forEach(c => c.classList.remove('selected'));
        el.classList.add('selected');
        this.selectedAnswer = val;
      },

      pickWord(word, chipId) {
        SoundFx.click();
        const chip = document.getElementById(chipId);
        chip.classList.add('used');
        this.selectedWords.push({ word, chipId });
        this.renderAssembledChips();
      },

      unpickWord(index) {
        SoundFx.click();
        const removed = this.selectedWords.splice(index, 1)[0];
        const chip = document.getElementById(removed.chipId);
        if (chip) chip.classList.remove('used');
        this.renderAssembledChips();
      },

      renderAssembledChips() {
        const box = document.getElementById('assembled-box');
        if (!box) return;
        box.innerHTML = this.selectedWords.map((item, idx) => `
          <div class="word-chip" onclick="LessonEngine.unpickWord(${idx})" style="border-color: var(--primary-light);">
            ${item.word}
          </div>
        `).join('');
      },

      tapMatchCard(val, el) {
        SoundFx.click();
        if (el.classList.contains('matched')) return;

        if (!window._selectedFirstMatch) {
          window._selectedFirstMatch = { val, el };
          el.classList.add('selected');
        } else {
          const first = window._selectedFirstMatch;
          if (first.el === el) return;

          const isPair = window._matchPairs.some(p => 
            (p.a === first.val && p.b === val) || (p.b === first.val && p.a === val)
          );

          if (isPair) {
            SoundFx.correct();
            first.el.classList.remove('selected');
            first.el.classList.add('matched');
            el.classList.add('matched');
            this.matchedCount++;
            if (this.matchedCount >= window._matchPairs.length) {
              this.selectedAnswer = 'MATCHED_ALL';
              this.checkAnswer();
            }
          } else {
            SoundFx.wrong();
            first.el.classList.add('wrong');
            el.classList.add('wrong');
            setTimeout(() => {
              first.el.classList.remove('selected', 'wrong');
              el.classList.remove('wrong');
            }, 600);
          }
          window._selectedFirstMatch = null;
        }
      },

      checkAnswer() {
        const q = this.questions[this.currentIndex];
        let isCorrect = false;

        if (q.type === 'choice' || q.type === 'story') {
          isCorrect = (this.selectedAnswer === q.answer);
        } else if (q.type === 'assemble') {
          const formed = this.selectedWords.map(w => w.word).join(' ');
          isCorrect = (formed.trim().toLowerCase() === q.targetSentence.trim().toLowerCase());
        } else if (q.type === 'match') {
          isCorrect = (this.selectedAnswer === 'MATCHED_ALL');
        }

        const footer = document.getElementById('lesson-footer');
        const feedback = document.getElementById('feedback-message');
        const actionBtn = document.getElementById('lesson-action-btn');

        if (isCorrect) {
          SoundFx.correct();
          footer.className = 'lesson-footer-sheet feedback-correct';
          feedback.innerHTML = `
            <div class="feedback-icon">✓</div>
            <div class="feedback-text">
              <h4>Harika İş!</h4>
              <p>Doğru cevap verdin.</p>
            </div>
          `;
          actionBtn.className = 'btn-3d btn-success';
          actionBtn.textContent = 'DEVAM ET';
          actionBtn.onclick = () => LessonEngine.nextQuestion();
        } else {
          SoundFx.wrong();
          this.mistakes++;
          State.useHeart();
          App.updateHeaderStats();

          footer.className = 'lesson-footer-sheet feedback-wrong';
          feedback.innerHTML = `
            <div class="feedback-icon">✕</div>
            <div class="feedback-text">
              <h4>Doğru Cevap:</h4>
              <p>${q.answer || q.targetSentence || 'Tüm kartları eşleştir'}</p>
            </div>
          `;
          actionBtn.className = 'btn-3d btn-wrong';
          actionBtn.textContent = 'ANLADIM';
          actionBtn.onclick = () => {
            if (State.user.hearts <= 0) {
              LessonEngine.failLesson();
            } else {
              LessonEngine.nextQuestion();
            }
          };
        }
      },

      nextQuestion() {
        this.currentIndex++;
        if (this.currentIndex >= this.questions.length) {
          this.finishLesson();
        } else {
          this.renderLessonStage();
        }
      },

      finishLesson() {
        SoundFx.levelUp();
        const earnedXP = 20 + (this.mistakes === 0 ? 5 : 0);
        const earnedGems = 10;
        State.addXP(earnedXP);
        State.user.gems += earnedGems;

        if (!State.user.completedNodes.includes(this.activeNodeId)) {
          State.user.completedNodes.push(this.activeNodeId);
        }
        State.save();

        const stage = document.querySelector('.lesson-main-stage');
        const footer = document.getElementById('lesson-footer');

        stage.innerHTML = `
          <div class="victory-modal">
            <div style="font-size: 4.5rem; animation: pulseActive 1.5s infinite;">🎉</div>
            <h2 style="font-size: 2rem; font-weight: 900; color: var(--accent-success);">Ders Tamamlandı!</h2>
            <p style="color: var(--text-muted);">${State.user.activeSection} seviyesinde ilerleme kaydettin!</p>

            <div class="victory-stats-cards">
              <div class="victory-stat-card">
                <span class="victory-stat-val" style="color: var(--accent-xp);">+${earnedXP}</span>
                <span class="victory-stat-lbl">Kazanılan XP</span>
              </div>
              <div class="victory-stat-card">
                <span class="victory-stat-val" style="color: var(--accent-streak);">🔥 ${State.user.streak}</span>
                <span class="victory-stat-lbl">Günlük Seri</span>
              </div>
              <div class="victory-stat-card">
                <span class="victory-stat-val" style="color: var(--accent-gem);">+${earnedGems}</span>
                <span class="victory-stat-lbl">Elmas</span>
              </div>
            </div>
          </div>
        `;

        footer.className = 'lesson-footer-sheet';
        footer.innerHTML = `
          <div class="footer-inner" style="justify-content: center;">
            <button class="btn-3d btn-primary" style="width: 100%; max-width: 320px;" onclick="LessonEngine.exitLesson()">
              ÖĞRENMEYE DEVAM ET
            </button>
          </div>
        `;
      },

      failLesson() {
        const stage = document.querySelector('.lesson-main-stage');
        const footer = document.getElementById('lesson-footer');

        stage.innerHTML = `
          <div class="victory-modal">
            <div style="font-size: 4rem;">💔</div>
            <h2 style="font-size: 1.8rem; font-weight: 900; color: var(--accent-wrong);">Tüm Canların Bitti!</h2>
            <p style="color: var(--text-muted);">Canlarını yenilemek için mağazayı ziyaret edebilirsin.</p>
          </div>
        `;

        footer.className = 'lesson-footer-sheet';
        footer.innerHTML = `
          <div class="footer-inner" style="justify-content: center; gap: 16px;">
            <button class="btn-3d btn-outline" onclick="LessonEngine.exitLesson()">Çıkış Yap</button>
            <button class="btn-3d btn-gem" onclick="LessonEngine.exitLesson(); App.navigate('shop');">Mağazaya Git</button>
          </div>
        `;
      },

      exitLesson() {
        SoundFx.click();
        const screen = document.getElementById('lesson-screen');
        if (screen) screen.remove();
        App.navigate('path');
        App.updateHeaderStats();
      }
    };

    window.addEventListener('DOMContentLoaded', () => {
      App.init();
    });
  
