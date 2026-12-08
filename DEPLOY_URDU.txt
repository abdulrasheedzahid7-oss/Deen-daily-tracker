روزانہ دینی معمول — مقامی ڈیٹا + Firebase Hosting
ورژن 4.2 Local Edition

اہم خصوصیات
- ہوم، نماز، قرآن، اذکار، تسبیح، اسمائے حسنیٰ، عبادات، رپورٹس، پروفائل اور مزید کے الگ حصے۔
- روزانہ اور ہفتہ وار رپورٹس، رپورٹ کاپی/شیئر، PDF/پرنٹ، ماہانہ گراف۔
- ہر صارف کا ڈیٹا اسی ڈیوائس اور اسی براؤزر کے Local Storage میں محفوظ ہوتا ہے۔
- Firebase Authentication، Firestore اور Realtime Database استعمال نہیں ہوتے۔
- Import/Export سہولت شامل نہیں ہے۔
- Firebase صرف ویب سائٹ ہوسٹ کرنے کے لیے ہے۔

اہم حدود
- براؤزر کا ڈیٹا صاف کرنے، براؤزر بدلنے یا ڈیوائس تبدیل کرنے سے مقامی ریکارڈ دستیاب نہیں رہے گا۔
- ہر موبائل/براؤزر کا ڈیٹا الگ ہے؛ مختلف ڈیوائسز کے درمیان سنک نہیں ہوگا۔
- نماز کے اوقات، قرآنی آیت/حدیث جیسا آن لائن مواد انٹرنیٹ مانگ سکتا ہے؛ بنیادی ٹریکر مقامی طور پر چلتا ہے۔

Firebase پر ڈپلائے کرنے کا طریقہ (Termux)
1) ZIP کو فون میں Extract کریں۔ فولڈر Deen-Daily-Tracker-Offline-Firebase کھولیں۔
2) Termux میں Firebase CLI انسٹال کریں:
   pkg update -y
   pkg install nodejs-lts -y
   npm install -g firebase-tools
3) فولڈر میں جائیں (اپنے فون کے اصل Extract path کے مطابق):
   cd /storage/emulated/0/Download/Deen-Daily-Tracker-Offline-Firebase
4) Firebase میں لاگ اِن کریں:
   firebase login --no-localhost
   دکھائے گئے لنک کو براؤزر میں کھولیں، اجازت دیں، پھر Termux میں verification code پیسٹ کریں۔
5) اپنے موجودہ Firebase پروجیکٹ کو منتخب کریں:
   firebase use --add
   فہرست سے Islam-with-SK کا project ID منتخب کریں (Project settings میں اصل ID دیکھیں؛ ڈسپلے نام نہیں)۔
6) ویب سائٹ اپ لوڈ کریں:
   firebase deploy --only hosting
7) آخر میں Firebase Hosting کا URL ملے گا۔ اسے کھول کر موبائل پر چیک کریں۔

Firebase Console میں Firestore، Realtime Database یا Authentication بنانے کی ضرورت نہیں۔
Hosting کے لیے Spark پلان کافی ہے؛ Firebase کی موجودہ حدود/کوٹہ لاگو ہوگا۔

اگر Firebase CLI پوچھے کہ public directory کیا ہے تو '.' لکھیں۔ اگر single-page app پوچھے تو 'N' لکھیں۔ اگر GitHub deploy پوچھے تو 'N' لکھیں۔
