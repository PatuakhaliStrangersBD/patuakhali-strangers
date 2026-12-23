# Patuakhali Strangers — ফ্রি ডেমো

এই ZIP-এ responsive ওয়েবসাইটের ফাইল, guest sign-in-ভিত্তিক public text room, এবং Supabase SQL আছে।

## গুরুত্বপূর্ণ সীমাবদ্ধতা
এটি একটি **মডারেটেড পাবলিক কমিউনিটি রুমের starter project**। এটি Two Strangers-এর মতো random one-to-one matching নয়। অপ্রাপ্তবয়স্কদের নিরাপত্তার জন্য অপরিচিতদের সঙ্গে নিয়ন্ত্রণহীন private matching, ব্যক্তিগত তথ্য বিনিময় বা adult chat যোগ করা হয়নি। প্রকাশের আগে দায়িত্বশীল প্রাপ্তবয়স্ক মডারেটর, রিপোর্ট পর্যালোচনা, অপব্যবহার ঠেকানোর ব্যবস্থা এবং গোপনীয়তা নীতি ঠিক করতে হবে। এই starter-এ report জমা হয়, কিন্তু moderator dashboard/automatic moderation এখনো নেই—তাই বাস্তব ব্যবহারকারীর জন্য চালুর আগে তা তৈরি করা জরুরি।

## ফ্রি সেটআপ

### 1) Supabase project
1. https://supabase.com এ গিয়ে account খুলে New project তৈরি করো।
2. Project তৈরি হলে Project Settings → API থেকে **Project URL** এবং **anon/public key** কপি করো।
3. Authentication → Providers-এ **Anonymous Sign-Ins** চালু করো।
4. SQL Editor খুলে `supabase-setup.sql`-এর সব SQL paste করে Run করো।

### 2) ওয়েবসাইটে key বসানো
`app.js` ফাইল খুলে এই দুই জায়গায় নিজের তথ্য বসাও:
- `PASTE_SUPABASE_PROJECT_URL`
- `PASTE_SUPABASE_ANON_KEY`

শুধু Supabase-এর anon/public key ব্যবহার করবে। **service_role key কখনো browser code-এ দেবে না।**

### 3) GitHub ও Vercel-এ publish
1. https://github.com এ account খুলে New repository তৈরি করো।
2. ZIP extract করে সব ফাইল repository-তে upload করো।
3. https://vercel.com এ GitHub দিয়ে sign in করো।
4. Add New → Project থেকে repository import করে Deploy চাপো।
5. Deploy শেষ হলে Vercel একটি `*.vercel.app` address দেবে।

## ফাইল
- `index.html` — ওয়েবসাইটের কাঠামো
- `style.css` — ডিজাইন
- `app.js` — guest chat logic
- `supabase-setup.sql` — database ও RLS policies
- `README-BN.md` — সেটআপ নির্দেশনা

## প্রকাশের আগে করণীয়
- Moderator/admin dashboard ও report review ব্যবস্থা যোগ করা।
- rate limit, spam protection, abuse monitoring এবং message retention policy ঠিক করা।
- জেলার সদস্যপদ যাচাইয়ের পদ্ধতি ও privacy notice প্রকাশ করা।
- অপ্রাপ্তবয়স্কদের জন্য নিরাপদ নীতিমালা ও দায়িত্বশীল মডারেশন নিশ্চিত করা।
- বাস্তব ডেটা দিয়ে পরীক্ষা না করে public launch কোরো না।

ফ্রি প্ল্যানের সীমা ও শর্ত সময়ের সঙ্গে বদলাতে পারে।
