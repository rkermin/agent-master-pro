# Agent Master Pro — 2D/3D Agent စာရင်းစနစ်

## သုံးနည်း
- Login: Firebase Auth (username@agent.com ပုံစံ)။ Default password မပါပါ — Admin က Firebase Console မှာ account ဖန်တီးပေးရမယ်။
- စာရင်းသွင်း: `76:2000` (bulk)၊ `12 R 100` (12+21)၊ `12 500`၊ shortcut: ပါဝါ/နက္ခတ်/အပူး/ညီကို/စုံစုံ/စုံမ/မမ/မစုံ/ထိပ်/နောက်/ပါတ်/ဘရိတ် + ပမာဏ။
- Payout default: 2D x80၊ 3D x500 (Agent အလိုက် ပြင်နိုင်)။ Commission % အလိုက်၊ ကျပ်အပြည့်ဝိုင်းတွက်။
- Limit: Agent limit + Global limit ကျော်ရင် အနီပြ + အသံမြည်။
- Offline: localStorage + Firestore persistence၊ ပြန်ချိတ်ရင် id အလိုက် merge (duplicate မဖြစ်)။

## Deploy မလုပ်ခင် လိုအပ်ချက်
1. Firebase project `rgyi-3d088` မှာ `firestore.rules` publish လုပ်ပါ (per-user only)။
2. Firebase API key ကို HTTP referrer restriction (GitHub Pages domain ပဲ) ထည့်ပါ။ Web config က public ဖြစ်ပေမဲ့ restrict လုပ်ရမယ်။
3. Auth မှာ Email/Password ဖွင့်၊ buyer account တွေ Admin ကိုယ်တိုင် ဖန်တီးပါ။ Self-signup မပါပါ။
4. Device lock က client-side ပဲမို့ rules + account ထိန်းချုပ်မှုနဲ့ပဲ ကာကွယ်နိုင်တယ်။

## Files
- `index.html` app၊ `manifest.json`+`sw.js` PWA၊ `firestore.rules`၊ `original/` Gemini မူရင်း ၄ ဖိုင် (publish မလုပ်နဲ့)
