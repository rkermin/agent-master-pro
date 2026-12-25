# Agent Master Pro — 2D/3D Agent စာရင်းစနစ်

## သုံးနည်း
- Login: Firebase Auth (username@agent.com ပုံစံ)။ Default password မပါပါ။
- စာရင်းသွင်း: `76:2000` (bulk)၊ `12 R 100` (12+21)၊ `12 500`၊ shortcut: ပါဝါ/နက္ခတ်/အပူး/ညီကို/စုံစုံ/စုံမ/မမ/မစုံ/ထိပ်/နောက်/ပါတ်/ဘရိတ် + ပမာဏ။
- Payout default: 2D x80၊ 3D x500 (Agent အလိုက် ပြင်နိုင်)။ Commission % အလိုက်၊ ကျပ်အပြည့်ဝိုင်းတွက်။
- Limit: Agent limit + Global limit ကျော်ရင် အနီပြ + အသံမြည်။
- Offline: localStorage + Firestore persistence၊ ပြန်ချိတ်ရင် id အလိုက် merge (duplicate မဖြစ်)။

## Master Admin (ပြန်ရောင်းရန် account ထုတ်ပေးစနစ်)
- Master Admin login ဝင်ရင် အောက်ခြေ nav မှာ 👑 Master tab ပေါ်မယ်။
- အဲဒီ tab ကနေ ဝယ်သူအတွက် Username + Password + သက်တမ်း (၃၀/၉၀/၃၆၅ ရက်၊ ကိုယ်ပိုင်ရက်၊ Lifetime) ရွေးပြီး account ထုတ်ပေးနိုင်တယ်။ Master logout မဖြစ်ဘူး။
- Account တစ်ခု = Device တစ်ခု။ ဝယ်သူ ပထမဆုံး login ဝင်တဲ့ဖုန်းနဲ့ အလိုအလျောက် ချိတ်မယ်၊ တခြားဖုန်းက ဝင်လို့မရဘူး။
- Master က account စာရင်းကြည့်၊ ပိတ်/ပြန်ဖွင့်၊ သက်တမ်းတိုး၊ Device Reset (ဖုန်းပြောင်းပေးရန်) လုပ်နိုင်တယ်။
- သက်တမ်းကုန်/ပိတ်ထားတဲ့ account login ဝင်လို့မရဘူး၊ သူ့ appData လည်း rules က ပိတ်ထားတယ်။
- Master က ဝယ်သူ့စာရင်း (bets/appData) ကို ကြည့်လို့မရဘူး — profile (username/active/expiry/device) ပဲ မြင်ရတယ်။

## ပထမဆုံး Master Admin ဖန်တီးရန် (တစ်ကြိမ်သာ၊ Firebase Console မှာ)
1. https://console.firebase.google.com → project `rgyi-3d088` ကိုဖွင့်ပါ။
2. Build → Authentication → Sign-in method → Email/Password ကို Enable လုပ်ပါ။
3. Authentication → Users → Add user → Email: `master@agent.com` (ကြိုက်တဲ့ username သုံးနိုင်၊ ဥပမာ `boss@agent.com`)၊ Password: ကိုယ်တိုင်ရွေးပြီး မှတ်ထားပါ။ Add user နှိပ်ပါ။
4. ဖန်တီးပြီးသား user ရဲ့ **User UID** ကို copy ယူပါ။
5. Build → Firestore Database → Start collection (မရှိသေးရင်) → Collection ID: `users` → Document ID: အပေါ်က **UID အတိအကျ** ထည့်ပါ။
6. အဲဒီ document မှာ field တွေ ထည့်ပါ:
   - `role` (string) = `master`
   - `username` (string) = `master` (အပေါ် email ရှေ့က နာမည်နဲ့ တူရမယ်)
   - `active` (boolean) = `true`
   - `expiresAt` (null) = null
   - `deviceId` (null) = null
   - `createdBy` (string) = `bootstrap`
   - `createdAt` (timestamp) = ယခုအချိန်
7. Firestore Database → Rules tab မှာ ဒီ folder ထဲက `firestore.rules` အကြောင်းအရာကို paste လုပ်ပြီး **Publish** နှိပ်ပါ။ (Rules အသစ် မတင်ရင် Master panel အလုပ်မလုပ်ပါ။)
8. App မှာ Username `master` + အပေါ်က password နဲ့ login ဝင်ပါ။ 👑 Master tab ပေါ်လာရင် အောင်မြင်ပြီ။

## Deploy မလုပ်ခင် လိုအပ်ချက်
1. Firebase project `rgyi-3d088` မှာ `firestore.rules` အသစ် publish လုပ်ပါ (အပေါ် အဆင့် ၇)။
2. Firebase API key ကို HTTP referrer restriction (GitHub Pages domain ပဲ) ထည့်ပါ။ Web config က public ဖြစ်ပေမဲ့ restrict လုပ်ရမယ်။
3. Auth မှာ Email/Password ဖွင့်ထားပါ။ Self-signup မပါပါ — account ကို Master ပဲ ထုတ်ပေးနိုင်တယ်။
4. Device lock က client-side + rules ပေါင်းထားတာ။ Browser data ရှင်းရင် Device ID အသစ်ဖြစ်ပြီး login ပိတ်မိနိုင်တယ် — Master က Device Reset လုပ်ပေးရမယ်။

## ကန့်သတ်ချက်
- ဝယ်သူ password မေ့ရင် app ထဲက ပြန်ထုတ်ပေးလို့မရပါ (Firebase client-side ကန့်သတ်ချက်)။ Firebase Console → Authentication → Users မှာ password reset လုပ်ပေးရမယ်၊ ဒါမှမဟုတ် account အသစ် ထုတ်ပေးရမယ်။
- Account ကို app ထဲက ဖျက်လို့မရပါ — ပိတ် (disable) ရုံပဲ ရတယ်။ လုံးဝဖျက်ချင်ရင် Firebase Console မှာ Auth user + Firestore profile နှစ်ခုလုံး ဖျက်ရမယ်။

## Files
- `index.html` app၊ `manifest.json`+`sw.js` PWA၊ `firestore.rules`၊ `original/` Gemini မူရင်း ၄ ဖိုင် (publish မလုပ်နဲ့)
