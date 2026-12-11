# Philologia — Bulut Yayını, Android (Google Play) & iOS (App Store) Yayın Rehberi

Bu paket, uygulamanızın hem tarayıcı/PWA olarak çevrimdışı çalışmasını korur hem de **Vercel (Neural TTS + Web)**, **Supabase (Bulut Senkronizasyon)** ve **Capacitor 6 (Google Play & Apple App Store)** ile yayına hazır hale getirir.

## 1. Vercel Üzerinde Canlı Web + Nöral TTS Yayını
1. Klasörü [Vercel](https://vercel.com) projesine bağlayın (`vercel --prod` veya GitHub entegrasyonu).
2. `api/tts.js` sunucusuz nöral ses uç noktası otomatik olarak `/api/tts` adresinde yayınlanır.
3. Vercel **Environment Variables** bölümüne aşağıdaki sağlayıcılardan birini ekleyin:
   - `OPENAI_API_KEY` (opsiyonel `OPENAI_TTS_MODEL=tts-1`)
   - `ELEVENLABS_API_KEY` (opsiyonel `ELEVENLABS_MODEL=eleven_multilingual_v2`)
   - `GOOGLE_TTS_API_KEY`
4. Uygulama içi **Profil → ☁️ Bulut & Nöral TTS Ayarları** penceresinden `TTS Uç Noktası` alanına `/api/tts` (veya tam Vercel URL'si) girip kaydedebilirsiniz.

## 2. Supabase Bulut Senkronizasyonu ve Kimlik Doğrulama
1. [Supabase](https://supabase.com) üzerinde ücretsiz bir proje oluşturun.
2. **SQL Editor** sekmesine girip `supabase/schema.sql` dosyasının içeriğini yapıştırıp çalıştırın.
3. **Project Settings → API** bölümünden `Project URL` ve `anon public` anahtarını alın.
4. Bu bilgileri doğrudan uygulama içindeki **Profil → ☁️ Bulut & Nöral TTS Ayarları** penceresinden kaydedebilir veya `index.html` içindeki `APP_CLOUD_CONFIG` nesnesine yazabilirsiniz:
   ```js
   const APP_CLOUD_CONFIG = {
     supabaseUrl: 'https://SENIN-PROJEN.supabase.co',
     supabaseAnonKey: 'SENIN-ANON-ANAHTARIN',
     ttsEndpoint: '/api/tts'
   };
   ```
5. **Apple ile Giriş (Apple App Store Zorunluluğu):**
   - Supabase **Authentication → Providers → Apple** bölümünden Apple Developer Services ID ve anahtarını ekleyin.
   - Uygulamadaki ` Apple ile Giriş Yap` butonu ve Profil sekmesindeki `🗑️ Hesabı Sil` butonu bu ayarlarla tam uyumlu çalışır.

## 3. Capacitor Kurulumu (Android & iOS)
Node.js (v18+) kurulu bir bilgisayarda proje klasöründe şu komutları çalıştırın:

```bash
npm install
npm run build
npx cap add android
npx cap add ios
npm run cap:sync
```

`npm run build` (`scripts/build-www.mjs`) komutu `index.html`, `manifest.json`, `sw.js` ve `icons/` (`icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `splash-1080x1920.png`) dosyalarını temiz biçimde `www/` klasörüne derler.

### Android (Google Play `.aab` Çıktısı)
1. `npm run cap:android` ile Android Studio'yu açın.
2. `android/app/src/main/AndroidManifest.xml` içine mikrofon iznini ekleyin:
   ```xml
   <uses-permission android:name="android.permission.RECORD_AUDIO" />
   ```
3. **Build → Generate Signed Bundle / APK → Android App Bundle (.aab)** ile imzalı paketi alın.
4. *Not:* Yeni bireysel Google Play hesaplarında yayın öncesi **12 test kullanıcısıyla 14 gün kapalı test** zorunludur.

### iOS (Apple App Store `.ipa` Çıktısı — macOS + Xcode Gerekir)
1. `npm run cap:ios` ile Xcode'u açın.
2. **Signing & Capabilities** sekmesinden Apple Developer Team seçin ve **Sign in with Apple** capability'sini ekleyin.
3. `ios/App/App/Info.plist` dosyasına mikrofon & konuşma izinlerini ekleyin:
   - `NSMicrophoneUsageDescription`: Telaffuz alıştırmaları için mikrofon erişimi gerekir.
   - `NSSpeechRecognitionUsageDescription`: Konuşma tanıma puanlaması için gereklidir.
4. **Product → Archive → Distribute App → App Store Connect** ile yükleyin.

## 4. Mağaza Gönderim Öncesi Son Kontrol Listesi
- [x] Uygulama ikonları (`icons/icon-192.png`, `icons/icon-512.png`, `icons/apple-touch-icon.png`, `icons/splash-1080x1920.png`).
- [ ] Canlı bir Gizlilik Politikası URL'si (uygulama içindeki `⚖️ Gizlilik & Koşullar` penceresi ile uyumlu).
- [ ] Google Play Data Safety ve Apple App Privacy formlarının doldurulması.
