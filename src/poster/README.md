# WhatsApp/Telegram पोस्टर (1080x1350, 2x)
- `current-affairs.js`: रोज़ का करेंट अफेयर्स पोस्टर (A = एक बड़ा विषय, B = 5 सवाल, जवाब के साथ)। नीचे दो QR: WhatsApp कम्युनिटी (`src/jobs.js` के `WHATSAPP` से) और YouTube चैनल (उपयोगकर्ता, 29-12-2026)। वेबसाइट पर QR नहीं लगाना।
- `banner.js`: साइट और चालू भर्तियों का बैनर।
- चलाने के लिए काम वाले अलग फ़ोल्डर में `npm i qrcode @fontsource/baloo-2 @fontsource/anek-devanagari`, फिर वहीं से `NODE_PATH=$PWD/node_modules:$(npm root -g) node <repo>/src/poster/current-affairs.js`। PNG उसी फ़ोल्डर में बनते हैं।
- सरकारी लोगो, नेताओं की फ़ोटो या दूसरों का डिज़ाइन न लगाएँ। हर तथ्य कम से कम दो स्रोतों से मिलाएँ।
- `done.json`: जो सवाल और विषय आ चुके, दोबारा न लें।
- नीचे QR के बगल में केवल एक भर्ती का छोटा बॉक्स। भर्ती अपने आप चुनी जाती है, 7 दिन से पहले दोबारा नहीं (अंतिम तारीख आज या कल हो तो आ सकती है)। हिसाब `jobs-shown.json` में, रोज़ commit करें।

- `teachers.js`: शिक्षकों और कोचिंग को भेजने का बैनर (`naukritak-teachers-1.png` से `-3.png`), इसी तरह चलता है।
