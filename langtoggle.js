/* =========================================================
   SIMRAN — JA/EN language toggle (robust)
   - matches by whitespace-stripped Japanese text (so <br>/spaces don't break it)
   - translates a broad set of text elements; never flattens elements that
     contain a link; restores original markup on switch back to JA
   - persists choice; sets <html lang>; JA strings absent from the dict stay JA
   ========================================================= */
(function () {
  var STORE = 'simran-lang';

  var DICT = {
    // ---- nav ----
    "ホーム": "Home", "ホテル清掃": "Hotel Cleaning", "インド料理": "Indian Cuisine",
    "厨房ダクト": "Kitchen Duct", "会社概要": "Company", "お問い合わせ": "Contact",
    // ---- buttons / common labels ----
    "くわしく見る": "Learn more", "サービス内容": "Our Services", "なぜ必要か": "Why It Matters",
    "事業内容を見る": "View Services", "ホテル清掃を見る": "View Hotel Cleaning",
    "厨房ダクト清掃を見る": "View Duct Cleaning", "会社概要を見る": "About the Company",
    "料理を見る": "View the Food", "店舗情報": "Store Info", "3つの事業を見る": "Explore Our Businesses",
    "食べログを見る": "View on Tabelog", "マップで開く": "Open in Maps",
    "Google マップで開く": "Open in Google Maps", "食べログのページを見る": "View on Tabelog",
    "事業 01": "Business 01", "事業 02": "Business 02", "事業 03": "Business 03",
    // ---- home hero ----
    "記憶に残る、清潔と、もてなし。": "Cleanliness & hospitality, made to remember.",
    "株式会社シムランは、京都を拠点に「ホテル清掃」「インド料理」「厨房ダクト清掃」の3つの事業を展開。名だたるホテルの現場から、街角の一皿まで——人と場所を、見えないところから支えます。":
      "Based in Kyoto, SIMRAN runs three businesses — hotel cleaning, Indian cuisine, and kitchen-duct cleaning. From the floors of renowned hotels to a plate on the corner, we support people and places from behind the scenes.",
    // ---- home: the name ----
    "記憶 ・ 想起 ・ 瞑想": "Memory · Recollection · Meditation",
    "「シムラン」とは、サンスクリット語の Smaraṇa（記憶・想起）に由来し、“常に心を込め、丁寧に思いを尽くす” という精神を表す言葉です。":
      "“Simran” comes from the Sanskrit Smaraṇa (memory, recollection) — a word for the spirit of always working with care and devotion.",
    "その名のとおり、私たちは一つひとつの現場に心を込めます。お客様の目に触れない客室の隅、厨房のダクトの奥、そして一皿のスパイスの香りまで——「記憶に残る仕事」を積み重ねること。それが、シムランの原点です。":
      "True to that name, we put our heart into every site — the corners of a guest room, deep inside a kitchen duct, the aroma of a single dish. Building work worth remembering is where SIMRAN begins.",
    "京都の地で2021年に創業して以来、清掃と食という異なる二つの領域で、“もてなしの土台” をつくり続けています。":
      "Founded in Kyoto in 2021, we keep building the foundation of hospitality across two different fields: cleaning and food.",
    // ---- home: businesses ----
    "3つの事業": "Our Three Businesses",
    "ホテル清掃・客室清掃": "Hotel & Room Cleaning",
    "インド料理店Delhi": "Indian Restaurant Delhi", "厨房ダクト清掃": "Kitchen Duct Cleaning",
    "京都の名だたるホテル・施設で、客室から館内・厨房までを清掃。感染対策を踏まえた、満足度の高いハウスキーピングを提供します。":
      "We clean guest rooms, public areas and kitchens at renowned hotels and facilities in Kyoto — high-quality housekeeping with thorough hygiene measures.",
    "来日20年のインド人シェフが腕を振るう、京都・壬生のインド料理専門店。本場のスパイスとタンドール料理を、ハラール対応で。":
      "An authentic Indian restaurant in Mibu, Kyoto, led by an Indian chef with 20 years in Japan — real spices and tandoor dishes, halal-friendly.",
    "火災リスクと衛生に直結する、厨房の排気ダクト内部を専門に洗浄。フード・グリスフィルターから天井裏のダクトまで徹底対応します。":
      "We specialize in cleaning kitchen exhaust hoods and grease filters — tackling the oil buildup that drives fire risk and hygiene problems.",
    // ---- home: track record ----
    "これまでの実績": "Track Record",
    "京都・滋賀の名だたるホテル・宿泊施設の現場で、客室清掃やスチュワード業務に携わってきました。その経験を、いま担当する一室一室の品質に活かしています。":
      "We have worked at renowned hotels and lodging facilities across Kyoto and Shiga, handling room cleaning and stewarding — and we bring that experience to the quality of every room we care for today.",
    "名だたるホテル・宿泊施設": "renowned hotels & facilities",
    "名だたるホテルでの清掃": "Cleaning at Renowned Hotels", "施設基準への対応": "Meeting Each Standard",
    "スチュワード業務": "Stewarding", "対応エリア": "Service Area",
    "京都・滋賀の宿泊施設で、客室清掃に携わってきた経験があります。": "We have cleaned guest rooms at lodging facilities across Kyoto and Shiga.",
    "施設ごとに異なる品質基準へ、丁寧に寄り添います。": "We carefully adapt to each facility's quality standards.",
    "厨房の食器洗浄から料理運搬まで、現場を支えます。": "From dishwashing to food transport, we support the kitchen floor.",
    "東京・名古屋・大阪・京都・滋賀・福岡・沖縄。": "Tokyo · Nagoya · Osaka · Kyoto · Shiga · Fukuoka · Okinawa.",
    "東京・名古屋・大阪・京都・滋賀・福岡・沖縄": "Tokyo · Nagoya · Osaka · Kyoto · Shiga · Fukuoka · Okinawa",
    "東京・名古屋・大阪・京都・滋賀・福岡・沖縄に対応。": "Serving Tokyo, Nagoya, Osaka, Kyoto, Shiga, Fukuoka & Okinawa.",
    // ---- home: company profile ----
    "会社概要": "Company Profile",
    "清掃で 信頼 を、食で もてなし を。": "Trust through cleaning, hospitality through food.",
    "京都・壬生に拠点を置き、ふたつの異なる仕事で、人と場所を支えています。":
      "Based in Mibu, Kyoto, supporting people and places through two distinct lines of work.",
    "法人名": "Company", "設立": "Established", "所在地": "Address", "取引銀行": "Bank",
    "事業内容": "Services", "関連事業": "Affiliated Business", "連絡先": "Phone",
    "株式会社 シムラン": "SIMRAN Corporation Co., Ltd.",
    "2021年10月": "October 2021", "京都中央信用金庫": "Kyoto Chuo Shinkin Bank",
    "Indian Restaurant Delhi（インド料理レストラン）": "Indian Restaurant Delhi",
    "京都市中京区壬生馬場町 19-15": "19-15 Mibu Babacho, Nakagyo-ku, Kyoto",
    "ホテルなどの清掃業務（客室・施設・厨房）／特殊清掃・特別清掃・グリーンキーピング業務／スチュワード業務（食器洗浄・料理運搬など）／厨房ダクト清掃／飲食店運営":
      "Cleaning for hotels (rooms, facilities, kitchens) / specialist & deep cleaning, green keeping / stewarding (dishwashing, food transport) / kitchen-duct cleaning / restaurant operation",
    // ---- CTAs (shared) ----
    "ホテルの客室清掃のこと。まずは、ご相談から。": "Hotel room cleaning — let's start with a conversation.",
    "施設の規模やご要望に合わせて、最適なプランをご提案します。お見積り・ご相談は無料です。":
      "We tailor the right plan to your facility's size and needs. Quotes and consultations are free.",
    "施設の規模や課題に合わせて、最適なプランをご提案します。お見積り・ご相談は無料です。":
      "We tailor the right plan to your facility's size and challenges. Quotes and consultations are free.",
    "施設の規模や運営体制に合わせて、最適なプランをご提案します。お見積り・ご相談は無料です。":
      "We tailor the right plan to your facility's size and operation. Quotes and consultations are free.",
    "店舗の規模・厨房設備に合わせて、清掃範囲と費用をご提案します。お見積り・ご相談は無料です。":
      "We propose the scope and cost to fit your venue and equipment. Quotes and consultations are free.",
    // ---- footer ----
    "京都を拠点に、ホテル清掃・客室清掃、インド料理レストラン Delhi、厨房ダクト清掃の3事業を展開する株式会社シムラン。":
      "SIMRAN — a Kyoto-based company running three businesses: hotel & room cleaning, the Indian restaurant Delhi, and kitchen-duct cleaning.",
    "京都・滋賀を拠点に、ホテル・施設の清掃とスチュワード業務を提供。ハラール対応インド料理レストラン「Delhi」も運営しています。":
      "Based in Kyoto and Shiga, providing cleaning and stewarding for hotels and facilities — and running the halal-friendly Indian restaurant “Delhi.”",
    "インド料理 Delhi": "Indian Restaurant Delhi", "お問い合わせフォーム": "Contact Form",
    "営業時間 11:00–24:00（不定休）": "Hours 11:00–24:00 (irregular holidays)",
    "京都市中京区壬生馬場町19-15": "19-15 Mibu Babacho, Nakagyo-ku, Kyoto",

    // ---- hotel-cleaning page ----
    "客室の隅々まで、見えない品質を。": "Unseen quality, down to every corner.",
    "京都・滋賀の名だたるホテルで、客室から館内・厨房まで。感染対策を踏まえた高品質なハウスキーピングと、経験あるスタッフによる特殊清掃・スチュワード業務を提供します。":
      "At renowned hotels in Kyoto and Shiga — from guest rooms to public areas and kitchens. High-quality housekeeping with hygiene measures, plus specialist cleaning and stewarding by experienced staff.",
    "整えられた客室は、施設そのものの信頼をつくります。私たちの仕事は、お客様の目に触れないところにこそ宿ります。":
      "A well-made room builds trust in the whole property. Our work lives precisely where guests never see it.",
    "清掃は「終わってあたりまえ」と言われる仕事です。だからこそ、ベッドメイクの一辺、水回りの一筋、空気の匂いまで——細部への責任を、チーム全員で共有しています。感染対策を徹底し、ホテルのブランドを裏側から支えます。":
      "Cleaning is judged only when something's wrong. That's why every edge of a bed, every line in the bathroom, even the scent of the air — the whole team shares responsibility for the details, supporting each hotel's brand from behind.",
    "清掃サービス": "Cleaning Services", "客室清掃": "Guest Room Cleaning",
    "館内・厨房清掃": "Public Area & Kitchen Cleaning",
    "特殊清掃・グリーンキーピング": "Specialist Cleaning & Green Keeping",
    "チェックアウト後の客室を、次のお客様を迎える状態へ。ベッドメイク、水回り、アメニティ補充まで、ホテルの基準に沿って丁寧に仕上げます。":
      "We return a checked-out room to a state ready for the next guest — bed making, bathrooms and amenity restocking, all finished to the hotel's standard.",
    "ベッドメイク・リネン交換": "Bed making & linen change",
    "バス・トイレ・洗面の衛生清掃": "Bath, toilet & basin sanitizing",
    "客室点検・アメニティ補充": "Room inspection & amenity restocking",
    "ロビー・廊下などの共用部から、厨房・バックヤードまで。施設全体の清潔と衛生を、運営リズムに合わせて維持します。":
      "From lobbies and corridors to kitchens and back-of-house, we keep the whole facility clean and hygienic in step with its operating rhythm.",
    "共用部・パブリックスペース清掃": "Public-space cleaning",
    "厨房・調理場の衛生管理": "Kitchen hygiene management",
    "定期清掃・スポット対応": "Regular & spot cleaning",
    "通常清掃では対応が難しい現場も、経験あるスタッフが対応。施設内グリーンの定期メンテナンスも承ります。":
      "Experienced staff handle sites that ordinary cleaning can't, and we also maintain indoor greenery on a regular schedule.",
    "経験者による特殊清掃": "Specialist cleaning by pros",
    "原状回復・特別清掃": "Restoration & deep cleaning",
    "施設内グリーンの管理": "Indoor greenery care",
    "厨房での食器洗浄から料理運搬まで。宴会・レストラン運営を支える、包括的なスチュワード業務に対応します。":
      "From dishwashing to food transport, we provide comprehensive stewarding that supports banquet and restaurant operations.",
    "食器・調理器具の洗浄": "Dish & utensil washing",
    "料理運搬・配膳サポート": "Food transport & serving support",
    "厨房オペレーション補助": "Kitchen operation support",
    "ご依頼の流れ": "How We Work", "お問い合わせ": "Contact",
    "現地確認・お見積り": "Site Visit & Quote", "体制づくり": "Team Setup", "運用・改善": "Operate & Improve",
    "施設規模・課題・ご希望の頻度をお聞かせください。": "Tell us your facility's size, challenges and preferred frequency.",
    "現場を確認し、最適なプランと費用をご提案します。": "We inspect the site and propose the best plan and cost.",
    "必要な人員と手順を整え、品質基準を共有します。": "We arrange the right staff and procedures and share quality standards.",
    "定期的に品質を点検し、現場に合わせて改善します。": "We review quality regularly and improve to fit the site.",
    "一室一室に、同じ品質を。": "The same quality, room after room.",
    "清掃の実績": "Cleaning Track Record",
    "宿泊施設での清掃経験": "Experience at Lodging Facilities",
    "施設ごとの品質基準に合わせ、丁寧に仕上げます。": "We finish to each facility's quality standard with care.",
    "食器洗浄・料理運搬など、厨房の現場も支えます。": "We also support the kitchen — dishwashing, food transport and more.",
    "京都・滋賀の複数のホテルで、客室清掃に携わってきました。": "We have handled room cleaning at several hotels across Kyoto and Shiga.",
    "客室清掃・スチュワード業務のご相談はこちらから。": "Talk to us about room cleaning and stewarding.",

    // ---- duct page ----
    "火を扱う場所の、いちばん奥まで。": "All the way into where the fire works.",
    "厨房の排気ダクト内部には、油煙が少しずつ蓄積します。火災リスクと衛生に直結するこの「見えない場所」を、フード・グリスフィルターから天井裏のダクトまで専門に洗浄します。":
      "Oil and smoke build up inside a kitchen's exhaust system. We specialize in cleaning these hidden places — from hoods and grease filters to the ductwork above — where fire risk and hygiene are at stake.",
    "ダクト内部の油汚れは、火災の主要因のひとつ。見えないからこそ、放置されがちな場所です。":
      "Grease inside the ducts is a leading cause of fire — and because it's out of sight, it's easily neglected.",
    "火災の主要因": "a leading cause of fire",
    "調理で生じる油煙は、フードを通って排気ダクトの内部に少しずつ付着します。蓄積した油は引火しやすく、ダクト火災の原因に。また、悪臭や害虫、排気効率の低下にもつながります。定期的な内部洗浄が、厨房の安全と衛生を守ります。":
      "Cooking smoke passes through the hood and gradually coats the inside of the exhaust system. The buildup ignites easily and can cause duct fires, plus odors, pests and poor ventilation. Regular cleaning protects your kitchen's safety and hygiene.",
    "清掃範囲": "Scope of Work", "フード・グリスフィルター": "Hood & Grease Filter",
    "もっとも油が溜まりやすいフードとフィルターを取り外し、こびりついた油汚れを徹底洗浄。日々の清掃では落としきれない部分まで対応します。":
      "We remove the hood and filters where oil collects most and deep-clean the baked-on grease — reaching what daily cleaning can't.",
    "レンジフードの分解洗浄": "Hood disassembly & cleaning",
    "グリスフィルターの脱脂洗浄": "Grease-filter degreasing",
    "周辺の油汚れ除去": "Surrounding grease removal",
    "仕上げ・報告": "Finishing & Reporting",
    "洗浄後は周辺を原状回復し、作業内容を記録としてご報告。次回の推奨時期もあわせてご案内します。":
      "After cleaning we restore the surroundings and report the work with records — including a recommended date for the next service.",
    "作業前後の状態を記録": "Before/after records",
    "周辺の清掃・原状回復": "Surrounding cleanup & restoration",
    "定期清掃プランのご提案": "Regular-cleaning plan proposal",
    "清掃で得られること": "What Cleaning Brings",
    "火災リスク低減": "Lower Fire Risk", "衛生環境の維持": "Better Hygiene",
    "排気効率の回復": "Restored Airflow", "設備の長寿命化": "Longer Equipment Life",
    "引火しやすい蓄積油を除去し、ダクト火災の予防に。": "Removing flammable grease buildup helps prevent duct fires.",
    "悪臭・害虫の原因を断ち、清潔な厨房を保ちます。": "Cuts off odors and pests, keeping the kitchen clean.",
    "詰まりを解消し、換気・空調の効率を取り戻します。": "Clears clogs and restores ventilation and airflow.",
    "ファンや設備への負荷を減らし、長く使えます。": "Reduces strain on fans and equipment for a longer life.",
    "厨房ダクトの状態が気になったら、まずはご相談ください。": "Wondering about your kitchen duct? Start with a chat.",
    "レンジフード": "Range Hood", "排気ダクト": "Exhaust Duct", "屋外排気": "Outdoor Exhaust",

    // ---- restaurant page ----
    "スパイスは、もうひとつの仕事。": "Spice is our other craft.",
    "来日20年のインド人シェフが腕を振るう、京都・壬生のインド料理専門店「Delhi」。本場のスパイスとタンドール料理を、ご要望に応じてハラール対応で。香りで、記憶に残る一皿を。":
      "“Delhi,” an Indian restaurant in Mibu, Kyoto, led by a chef with 20 years in Japan. Authentic spices and tandoor dishes, halal on request — a plate you'll remember by its aroma.",
    "料理を見る": "View the Food",
    "何種類ものスパイスを、その日の料理に合わせて調合する。本場の味は、手間を惜しまないこと から生まれます。":
      "Dozens of spices, blended to the day's dish. Authentic taste comes from never sparing the effort.",
    "手間を惜しまないこと": "never sparing the effort",
    "Delhi のシェフは、インドで培った技術を携えて来日し、京都で20年。タンドール窯で焼き上げるナンやタンドリーチキン、じっくり煮込んだスパイスカレーは、現地の家庭やレストランの味そのもの。ご要望に応じて、厳格なハラールにも対応します。":
      "Delhi's chef came to Japan with skills honed in India and has spent 20 years in Kyoto. Naan and tandoori chicken from the tandoor, slow-simmered spice curries — the real taste of Indian homes and restaurants. Strict halal is available on request.",
    "スパイスの香りが、京都の街角で旅をつくる。": "The scent of spice turns a Kyoto street corner into a journey.",
    "料理の一例": "A Taste of the Menu",
    "本場のスパイスカレー": "Authentic Spice Curry", "タンドリーチキン": "Tandoori Chicken",
    "サモサ・前菜": "Samosa & Starters", "ターリー（盛り合わせ）": "Thali (Assorted Plate)",
    "本場の味を、気軽に。": "Authentic taste, made easy.",
    "スパイスは本格的でも、構えなくて大丈夫。辛さは 1辛〜4辛 から選べるので、辛いものが苦手な方やお子さまでも安心です。日本の方にも親しみやすい味つけで、はじめてのインド料理にもぴったり。本場の一皿を、肩肘張らずに楽しんでください。":
      "The spices are real, but there's no need to brace yourself. Choose your heat from level 1 to 4, so it's easy even for kids or anyone who dislikes spicy food. Flavors are approachable for Japanese palates too — perfect for your first Indian meal. Enjoy an authentic plate, no fuss.",
    "1辛〜4辛": "levels 1–4",
    "本格インド料理を、毎日でも通えるお手頃価格で。ランチもディナーも、財布にやさしい。":
      "Authentic Indian food at prices easy enough for an everyday visit — gentle on your wallet at lunch and dinner alike.",
    "メニュー": "Menu",
    "カレーは単品でご注文いただけます（ナン or ライスをお選びください）。ディナーセットは、カレー・タンドリーチキン・ナン・ドリンク・スープ付きでお得です。":
      "Curries are available à la carte (choose naan or rice). Dinner sets are great value — curry, tandoori chicken, naan, a drink and soup included.",
    "セットメニュー": "Set Menus", "カレー（単品）": "Curry (à la carte)",
    "ナン・ライス・ビリヤニ": "Naan · Rice · Biryani", "サイド・ドリンク": "Sides · Drinks",
    "ディナーセット": "Dinner Set",
    "ディナーセットDinner Set": "Dinner Set", "インディアンディナーセット": "Indian Dinner Set",
    "タンドリーセット": "Tandoori Set", "ニューデリースペシャルセット": "New Delhi Special Set",
    "キーマカレー": "Keema Curry", "チキンカレー": "Chicken Curry", "マトンカレー": "Mutton Curry",
    "シーフードカレー": "Seafood Curry", "野菜カレー／豆カレー": "Vegetable / Dal Curry",
    "ナン": "Naan", "チーズナン": "Cheese Naan", "ライス": "Rice", "チキンビリヤニ": "Chicken Biryani",
    "タンドリーチキン 2P": "Tandoori Chicken (2pc)", "サモサ 2P": "Samosa (2pc)",
    "炭火焼料理 5種": "Mixed Tandoori Platter (5)", "マンゴーラッシー": "Mango Lassi",
    "辛さ 1辛〜4辛から選べる": "Heat: choose levels 1–4",
    "ハラール 対応（要望に応じて）": "Halal: on request",
    "ベジ メニューあり": "Vegetarian: available", "テイクアウト 可": "Takeout: available",
    "※ 価格は税込・予告なく変更となる場合があります。詳しくは店頭メニューをご覧ください。":
      "* Prices include tax and may change without notice. Please see the in-store menu for details.",
    "店名": "Name", "電話": "Phone", "営業時間": "Hours", "定休日": "Closed", "対応": "Options",
    "不定休": "Irregular holidays",
    "Indian Restaurant Delhi（デリー）": "Indian Restaurant Delhi",
    "京都市中京区壬生馬場町 19-15 市バス「壬生」周辺": "19-15 Mibu Babacho, Nakagyo-ku, Kyoto (near “Mibu” bus stop)",
    "市バス「壬生」周辺": "Near “Mibu” city bus stop",
    "11:00 – 24:00 ランチ・ディナー通し営業": "11:00–24:00 (open through lunch & dinner)",
    "ランチ・ディナー通し営業": "Open through lunch & dinner",
    "ハラール対応（要望に応じて）／テイクアウト可": "Halal on request / takeout available",
    "本場のスパイスを、京都・壬生で。": "Authentic spice, here in Mibu, Kyoto.",
    "ご予約・お問い合わせはお電話、または食べログから承ります。":
      "Reservations and inquiries by phone or via Tabelog.",

    // ---- contact page ----
    "清掃・スチュワード業務のご相談、お見積り、レストランのお問い合わせなど、下記フォームまたはお電話にてお気軽にご連絡ください。":
      "For cleaning and stewarding inquiries, quotes, or restaurant questions, please reach us via the form below or by phone.",
    "食べログからのお問い合わせ・ご予約も承ります。": "We also accept inquiries and reservations via Tabelog.",
    "食べログのページを見る": "View on Tabelog",
    "お問い合わせありがとうございます。内容を確認のうえ、担当者よりご連絡いたします。": "Thank you for your inquiry. We'll review it and get back to you shortly.",
    "お問い合わせ種別": "Inquiry type",
    "清掃・スチュワードのご相談": "Cleaning / stewarding inquiry",
    "お見積り": "Request a quote",
    "レストランについて": "About the restaurant",
    "採用について": "Careers / recruiting",
    "その他": "Other",
    "京都・滋賀の名だたるホテル・宿泊施設の現場で、客室清掃やスチュワード業務に携わってきました。培った経験を、いま担当する一室一室の品質に活かしています。":
      "We have worked at renowned hotels and lodging facilities across Kyoto and Shiga, handling room cleaning and stewarding — and we bring that experience to the quality of every room we care for today.",
    "スパイスは本格的でも、構えなくて大丈夫。辛さは 1辛〜4辛 からお選びいただけるので、辛いものが苦手な方やお子さまでも安心です。日本の方にも親しみやすい味つけで、はじめてのインド料理にもぴったり。本場の一皿を、肩肘張らずに楽しんでください。":
      "The spices are real, but there's no need to brace yourself. Choose your heat from level 1 to 4, so it's easy even for kids or anyone who dislikes spicy food. Flavors are approachable for Japanese palates too — perfect for your first Indian meal. Enjoy an authentic plate, no fuss.",
    "受付時間 11:00–24:00（不定休）": "Hours 11:00–24:00 (irregular holidays)",
    "担当：西村": "Contact: Nishimura",
    "※ 携帯電話をもらい次第、番号を変更します。": "* The number will be updated once the mobile phone is provided.",
    "受付時間 9:00–17:00": "Hours 9:00–17:00",
    "レストラン Delhi": "Restaurant Delhi",
    "※ こちらはデザイン確認用のデモ送信です。": "* This is a demo submission for design preview only.",
    "必須": "Required", "会社名・施設名": "Company / facility name", "電話番号": "Phone number",
    "お名前": "Your name", "メールアドレス": "Email address", "お問い合わせ内容": "Your message",
    "送信する": "Send", "送信": "Send", "送信しました": "Sent",
    "送信いただいた内容は、お問い合わせ対応の目的にのみ使用します。":
      "Your information is used only to respond to your inquiry.",
    "お電話": "By phone", "メール": "Email", "アクセス": "Access"
  };

  /* build a whitespace-stripped lookup so <br>/spaces never block a match */
  function strip(s) { return (s || '').replace(/[\s→➝↗»]/g, ''); }
  var NORM = {};
  Object.keys(DICT).forEach(function (k) { NORM[strip(k)] = DICT[k]; });

  var SEL = 'h1,h2,h3,h4,h5,h6,p,a,li,dt,dd,figcaption,button,label,option,small,b,span,.duct-label,.form-ok';
  var nodes = [];
  function collect() {
    var roots = document.querySelectorAll('.site-header, main, .site-footer');
    var seen = new Set();
    roots.forEach(function (root) {
      root.querySelectorAll(SEL).forEach(function (el) { if (!seen.has(el)) { seen.add(el); nodes.push(el); } });
    });
  }

  function firstTextNode(el) {
    for (var n = el.firstChild; n; n = n.nextSibling) {
      if (n.nodeType === 3 && n.textContent.trim()) return n;
    }
    return null;
  }

  function apply(lang) {
    document.documentElement.lang = lang === 'en' ? 'en' : 'ja';
    try { localStorage.setItem(STORE, lang); } catch (e) {}
    document.querySelectorAll('.lang-btn').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-lang') === lang);
    });
    var JARE = /[\u3040-\u30ff\u4e00-\u9faf]/;
    nodes.forEach(function (el) {
      try {
        if (el.classList && el.classList.contains('lang-btn')) return;
        var containsLink = el.tagName !== 'A' && el.querySelector && el.querySelector('a');

        var hasChildEl = el.children && el.children.length > 0;

        if (lang === 'en') {
          var enFull = NORM[strip(el.textContent)];
          if (hasChildEl) {
            var t0 = firstTextNode(el);
            var lead = t0 ? t0.textContent : '';
            var leadKey = lead ? strip(lead) : '';
            var enLead = leadKey ? NORM[leadKey] : null;
            // is there Japanese in a DIRECT text node other than the lead?
            // (Japanese inside child elements is fine — those translate themselves.)
            var otherBareJa = false;
            for (var c = el.firstChild; c; c = c.nextSibling) {
              if (c !== t0 && c.nodeType === 3 && JARE.test(c.textContent)) { otherBareJa = true; break; }
            }
            if (!otherBareJa && enLead != null) {
              if (el.__lead == null) el.__lead = lead;
              t0.textContent = enLead + ' ';
              el.__t = 'lead';
            } else if (enFull != null && !containsLink) {
              if (el.__html == null) el.__html = el.innerHTML;
              el.textContent = enFull;
              el.__t = 'full';
            }
          } else if (enFull != null) {
            if (el.__html == null) el.__html = el.innerHTML;
            el.textContent = enFull;
            el.__t = 'full';
          }
        } else {
          // restore JA only for elements we actually translated
          if (el.__t === 'full' && el.__html != null) el.innerHTML = el.__html;
          else if (el.__t === 'lead' && el.__lead != null) {
            var tn = firstTextNode(el);
            if (tn) tn.textContent = el.__lead;
          }
        }
      } catch (e) {}
    });
    // form placeholders
    document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(function (el) {
      if (el.__jaPh == null) el.__jaPh = el.getAttribute('placeholder') || '';
      var ph = NORM[strip(el.__jaPh)];
      el.setAttribute('placeholder', (lang === 'en' && ph != null) ? ph : el.__jaPh);
    });
  }

  function init() {
    collect();
    document.querySelectorAll('.lang-btn').forEach(function (b) {
      b.addEventListener('click', function () { apply(b.getAttribute('data-lang')); });
    });
    var cur = 'ja';
    try { cur = localStorage.getItem(STORE) || 'ja'; } catch (e) {}
    apply(cur);
    setTimeout(function () { var s = document.querySelector('.scene'); if (s) s.classList.add('shown'); }, 2600);
  }

  if (document.readyState !== 'loading') init();
  else document.addEventListener('DOMContentLoaded', init);
})();
