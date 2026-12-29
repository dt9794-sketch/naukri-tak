# WhatsApp/Telegram पोस्टर (1080x1350, 2x)
- `current-affairs.js`: रोज़ का करेंट अफेयर्स पोस्टर (A = एक बड़ा विषय, B = 5 सवाल, जवाब के साथ)। QR और लिंक YouTube चैनल का।
- `banner.js`: साइट और चालू भर्तियों का बैनर।
- चलाने के लिए काम वाले अलग फ़ोल्डर में `npm i qrcode @fontsource/baloo-2 @fontsource/anek-devanagari`, फिर वहीं से `NODE_PATH=$PWD/node_modules:$(npm root -g) node <repo>/src/poster/current-affairs.js`। PNG उसी फ़ोल्डर में बनते हैं।
- सरकारी लोगो, नेताओं की फ़ोटो या दूसरों का डिज़ाइन न लगाएँ। हर तथ्य कम से कम दो स्रोतों से मिलाएँ।
- `done.json`: जो सवाल और विषय आ चुके, दोबारा न लें।
