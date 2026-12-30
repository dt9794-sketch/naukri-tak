# करंट अफेयर्स पाक्षिक (PDF, 15 पेज)
- हर 15 दिन का एक अंक (उपयोगकर्ता, 30-12-2026)। अंक की फ़ाइल `ank-NN.js`, `ank-01.js` को ढाँचा मानें; अंक क्रम से: द्वितीय, तृतीय...
- चलाना: scratchpad के काम वाले फ़ोल्डर से (`qrcode`, `@fontsource/baloo-2`, `@fontsource/anek-devanagari` लगे हों): `NM=node_modules NODE_PATH=$PWD/node_modules:$(npm root -g) node <repo>/src/magazine/build.js ank-NN`। PDF और हर पेज का PNG वहीं बनता है।
- तथ्य PIB की विज्ञप्ति खोलकर ही लिखें, उसकी संख्या साथ में। सूची: https://www.pib.gov.in/allRel.aspx?lang=1&reg=3 (महीने भर की सब विज्ञप्तियाँ)। PIB के बाहर का तथ्य (0) कम से कम दो स्रोतों से मिलाएँ।
- भर्तियाँ केवल वे, जिनकी पूरी जानकारी (`tb`) साइट पर है; build बाकी को रोकता है।
- सरकारी लोगो, नेताओं या खिलाड़ियों की फ़ोटो नहीं।
