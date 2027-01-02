#!/bin/bash
# जाँच, बिल्ड, push, लाइव होने का इंतज़ार, फिर issue में जवाब। DRY=1 हो तो नमूने पर चलता है और कुछ push नहीं होता
set -u
R="$GITHUB_REPOSITORY"; EV="$GITHUB_EVENT_PATH"; [ -n "$DRY" ] && EV=.github/panel/namoona.json
jawab(){ [ -n "$DRY" ] && { echo "जवाब: $1"; return; }; gh issue comment "$NUM" -R "$R" --body "$1" >/dev/null; gh issue close "$NUM" -R "$R" ${2:+--reason "$2"} >/dev/null; }
git config user.name github-actions; git config user.email 41898282+github-actions[bot]@users.noreply.github.com
ok=""
for i in 1 2 3 4 5; do
  git fetch -q origin main && git reset -q --hard origin/main; B=$(git rev-parse HEAD)
  node .github/panel/lagao.mjs "$EV" || { jawab "❌ साइट पर नहीं लगा। $(cat /tmp/nt-msg 2>/dev/null || echo 'फ़ॉर्म पढ़ने में दिक्कत आई।')" "not planned"; [ -n "$DRY" ] && exit 1; exit 0; }
  if ! node src/build.js > /tmp/nt-build 2>&1; then cat /tmp/nt-build; jawab "❌ साइट पर नहीं लगा, साइट पहले जैसी ही है। वजह: $(grep -m1 '^Error' /tmp/nt-build | cut -c1-300)" "not planned"; exit 1; fi
  cat /tmp/nt-build; git add -A; git diff --cached --stat | tail -12
  if git diff --cached --quiet; then jawab "यह पहले से साइट पर है, कुछ नहीं बदला।"; exit 0; fi
  [ -n "$DRY" ] && { grep -q 'चेतावनी: तैयार झलक' /tmp/nt-build && exit 1; gh api "repos/$R/pages/builds/latest" --jq '"pages: "+.status'; echo "नमूना ठीक चला"; exit 0; }
  git commit -q -m "एडमिन पेज से: #$NUM"; git push -q origin HEAD:main && { ok=1; break; }; sleep $((RANDOM%8+3))
done
[ -z "$ok" ] && { jawab "❌ अभी नहीं लगा, साइट पर दूसरा अपडेट चल रहा था। एडमिन पेज से दोबारा भेजें।" "not planned"; exit 1; }
# bot के push से Pages अपने आप नहीं बनता, इसलिए यहाँ से कहते हैं
gh api -X POST "repos/$R/pages/builds" --jq .status || true
W=$(sha256sum < src/turant.json); live=""
for i in $(seq 1 40); do sleep 6; [ "$(curl -s "https://naukritak.online/src/turant.json?t=$RANDOM$i" | sha256sum)" = "$W" ] && { live=1; break; }; done
if [ -n "$live" ]; then jawab "✅ लाइव हो गया। $(cat /tmp/nt-msg)"; else jawab "✅ लग गया है, 5 से 10 मिनट में साइट पर दिखेगा। $(cat /tmp/nt-msg)"; fi
BEFORE=$B node .github/google/suchna.mjs || true
