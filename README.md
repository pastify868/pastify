# Pastify

## वेबसाइट चलाना
इस पूरे फ़ोल्डर को किसी HTTPS होस्ट (Netlify, GitHub Pages आदि) पर डालें। कंप्यूटर पर जाँचने के लिए: `python3 -m http.server`

## बिना कंप्यूटर कोडिंग के Android पर
होस्ट की हुई साइट Android Chrome में खोलें → मेन्यू → "Install app".

## APK बनाना (Node.js 20+, Android Studio, JDK 21 चाहिए)
    npm install
    npm run android:add
    npx cap open android
Android Studio में: Build → Build APK(s)। कंटेंट बदलने के बाद `npm run android:sync`।
Play Store के लिए signed App Bundle (AAB) बनानी होगी।

## अपना चैनल और वीडियो जोड़ना (सभी यूज़र के लिए)
`js/data.js` में `CONFIG.channelUrl` और `CONFIG.videos` भरें।
API key डालें तो Google Cloud Console में उसे अपनी वेबसाइट और सिर्फ़ YouTube Data API तक सीमित करें; ऐप में डाली key कोई भी देख सकता है।

## कंटेंट बदलना
लेख, टाइमलाइन, मैप: `js/data.js`; क्विज़: `js/quiz-data.js`. फ़ाइल बदलने पर `sw.js` में CACHE का नाम बढ़ा दें।

## ध्यान दें
स्कोर और बुकमार्क हर डिवाइस पर अलग सेव होते हैं (कोई लॉगिन/सर्वर नहीं)। मैप सरलीकृत है।
