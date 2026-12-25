-- إدخال التصنيفات الـ 12 الرئيسية
insert into public.categories (name, slug, sort_order) values
  ('المطاعم والمقاهي', 'restaurants-cafes', 1),
  ('تجارة التجزئة', 'retail', 2),
  ('النقل والسيارات', 'transport-auto', 3),
  ('الصحة', 'health', 4),
  ('السياحة والإقامة', 'tourism-stay', 5),
  ('الخدمات البترولية', 'petroleum-services', 6),
  ('خدمات عامة', 'public-services', 7),
  ('قاعات المناسبات', 'events-halls', 8),
  ('الاتصالات', 'telecom', 9),
  ('الخدمات الهندسية والمقاولات', 'engineering-contracting', 10),
  ('رياضة وترفيه', 'sports-entertainment', 11),
  ('إعلام', 'media', 12)
on conflict (slug) do nothing;

-- إدخال أبرز مناطق وشوارع رأس غارب المستخرجة من البيانات
insert into public.districts (name, slug) values
  ('شارع الإذاعة', 'el-ezaa'),
  ('شارع الجنينة', 'el-genena'),
  ('شارع الحرية', 'el-horreya'),
  ('شارع الجيش', 'el-geish'),
  ('شارع المعاشات', 'el-maashat'),
  ('المجمع التجاري', 'commercial-complex'),
  ('منطقة الكمين', 'el-kameen'),
  ('منطقة المينا', 'el-mina'),
  ('منطقة الموظفين / 608 / مساكن', 'employees-housing'),
  ('طريق الغردقة / الزعفرانة', 'highways'),
  ('مناطق أخرى برأس غارب', 'other-areas')
on conflict (slug) do nothing;

-- دالة مساعدة لإدخال النشاط وربطه بالتصنيف والمنطقة تلقائياً
do $$
declare
  c_food uuid := (select id from public.categories where slug = 'restaurants-cafes');
  c_retail uuid := (select id from public.categories where slug = 'retail');
  c_auto uuid := (select id from public.categories where slug = 'transport-auto');
  c_health uuid := (select id from public.categories where slug = 'health');
  c_stay uuid := (select id from public.categories where slug = 'tourism-stay');
  c_oil uuid := (select id from public.categories where slug = 'petroleum-services');
  c_pub uuid := (select id from public.categories where slug = 'public-services');
  c_hall uuid := (select id from public.categories where slug = 'events-halls');
  c_tel uuid := (select id from public.categories where slug = 'telecom');
  c_eng uuid := (select id from public.categories where slug = 'engineering-contracting');
  c_sport uuid := (select id from public.categories where slug = 'sports-entertainment');
  c_media uuid := (select id from public.categories where slug = 'media');

  d_ezaa uuid := (select id from public.districts where slug = 'el-ezaa');
  d_genena uuid := (select id from public.districts where slug = 'el-genena');
  d_horreya uuid := (select id from public.districts where slug = 'el-horreya');
  d_geish uuid := (select id from public.districts where slug = 'el-geish');
  d_maashat uuid := (select id from public.districts where slug = 'el-maashat');
  d_complex uuid := (select id from public.districts where slug = 'commercial-complex');
  d_kameen uuid := (select id from public.districts where slug = 'el-kameen');
  d_mina uuid := (select id from public.districts where slug = 'el-mina');
  d_housing uuid := (select id from public.districts where slug = 'employees-housing');
  d_high uuid := (select id from public.districts where slug = 'highways');
  d_other uuid := (select id from public.districts where slug = 'other-areas');
begin
  insert into public.businesses (name, slug, category_id, subcategory_name, district_id, address, phone, whatsapp, status) values
  -- 1. المطاعم والمقاهي (29)
  ('مارشيملو - Marshmallow', 'marshmallow-rg', c_food, 'حلويات ومأكولات خفيفة', d_other, 'امتداد شارع بي تيك', '01092383292', '01092383292', 'approved'),
  ('كافتريا الجيش', 'cafeteria-elgeish', c_food, 'كافيتريا', d_kameen, 'الكمين', null, null, 'approved'),
  ('كافتيريا مشوار', 'cafeteria-meshwars', c_food, 'كافيتريا', d_other, null, '01111844434', '01111844434', 'approved'),
  ('كافتيريا الفرسان', 'cafeteria-elforsan', c_food, 'كافيتريا', d_high, 'طريق رأس غارب - الغردقة', '01062651910', '01062651910', 'approved'),
  ('90 بيج كارا', '90-big-kara', c_food, 'كافيه', d_other, 'شارع مسايا', '01012419444', '01012419444', 'approved'),
  ('Bonanitta coffee', 'bonanitta-coffee', c_food, 'كافيه', d_other, 'أبو بكر الصديق', '01009353930', '01009353930', 'approved'),
  ('Freska gharib', 'freska-gharib', c_food, 'كافيه', d_other, 'مكتب AMK، خلف جمعية الأشراف أمام', '01098110722', '01098110722', 'approved'),
  ('Latino Coffee Shop', 'latino-coffee-shop', c_food, 'كافيه', d_ezaa, 'شارع الإذاعة', '01006536560', '01006536560', 'approved'),
  ('Leila Café', 'leila-cafe', c_food, 'كافيه', d_ezaa, 'شارع الإذاعة', '01014960118', '01014960118', 'approved'),
  ('On_the_way', 'on-the-way', c_food, 'كافيه', d_other, 'بجوار مكتب التأمينات', '01097395036', '01097395036', 'approved'),
  ('الكشك', 'el-koshk', c_food, 'كافيه', d_genena, 'شارع الجنينة', '01013674563', '01013674563', 'approved'),
  ('ريست كافيه', 'rest-cafe', c_food, 'كافيه', d_other, null, null, null, 'approved'),
  ('كافيه الالتراس', 'ultras-cafe', c_food, 'كافيه', d_other, 'شارع الملك سعود', null, null, 'approved'),
  ('كافيه شارع المعز', 'elmoez-cafe', c_food, 'كافيه', d_geish, 'شارع الجيش', '01091759373', '01091759373', 'approved'),
  ('مراسى ان', 'marasy-inn', c_food, 'كافيه', d_other, null, null, null, 'approved'),
  ('مسايا كافيه', 'masaya-cafe', c_food, 'كافيه', d_other, 'شارع الشيخ فاضل', null, null, 'approved'),
  ('Best Drink', 'best-drink', c_food, 'كافيه ومشروبات', d_other, 'شارع 43', '01003660665', '01003660665', 'approved'),
  ('Insta Cafe & Restaurant', 'insta-cafe-restaurant', c_food, 'كافيه ومطعم', d_housing, 'نادي النصر - منطقة الموظفين', null, null, 'approved'),
  ('كريب وصاية - رأس غارب Crepe Wesaya', 'crepe-wesaya', c_food, 'كريب ومأكولات خفيفة', d_other, 'بجوار موقف السقاله و أمام Moon eyes', '01014049887', '01014049887', 'approved'),
  ('Sphinx house', 'sphinx-house', c_food, 'مطعم', d_kameen, 'منطقة الكمين', '01030652001', '01030652001', 'approved'),
  ('الخليج رست', 'elkhaleej-rest', c_food, 'مطعم', d_high, 'طريق رأس غارب - الزعفرانة', null, null, 'approved'),
  ('قرمشة', 'qarmasha', c_food, 'مطعم', d_other, 'Oraby', '01070077013', '01070077013', 'approved'),
  ('اسماك مرجان - Morgan Fish', 'morgan-fish', c_food, 'مطعم أسماك', d_geish, 'شارع الجيش', '01024509547', '01024509547', 'approved'),
  ('مطعم أسماك البسيونى', 'elbasyouni-fish', c_food, 'مطعم أسماك', d_genena, 'شارع الجنينه', '01070750009', '01070750009', 'approved'),
  ('دليشس فلافل', 'delicious-falafel', c_food, 'مطعم فلافل', d_other, null, null, null, 'approved'),
  ('Downtown restaurant and cafe', 'downtown-restaurant', c_food, 'مطعم وكافيه', d_mina, 'المينا', '01005355020', '01005355020', 'approved'),
  ('بازوكا', 'bazooka-rg', c_food, 'مطعم ووجبات سريعة', d_genena, 'شارع الجنينة', '16455', null, 'approved'),
  ('قهوة بيت بخيت', 'beit-bakheet', c_food, 'مقهى', d_other, 'شارع قناة السويس', null, null, 'approved'),
  ('Burger Box', 'burger-box', c_food, 'وجبات سريعة', d_other, null, '01018231113', '01018231113', 'approved'),

  -- 2. تجارة التجزئة (28)
  ('معرض أثاث خشب يعمر بيتك', 'khashab-furniture', c_retail, 'أثاث', d_ezaa, 'شارع الإذاعة', '01067311141', '01067311141', 'approved'),
  ('معرض أولاد خفاجي للاجهزة الكهربائية', 'awlad-khafagy', c_retail, 'أجهزة كهربائية', d_genena, 'شارع الحنينه', '01067837888', '01067837888', 'approved'),
  ('المجمع للأجهزة والأدوات المنزلية', 'elmogamaa-home', c_retail, 'أجهزة وأدوات منزلية', d_complex, 'المجمع التجاري', '01111657378', '01111657378', 'approved'),
  ('معرض المصطفى لمستلزمات الكهرباء والديكور', 'elmostafa-decor', c_retail, 'أدوات كهربائية وديكور', d_mina, 'بجوار نادي العاملين وبترول مصر', '01070779268', '01070779268', 'approved'),
  ('Elwakeel Co.', 'elwakeel-co', c_retail, 'إلكترونيات', d_horreya, 'شارع الحرية', '01003633985', '01003633985', 'approved'),
  ('B.TECH - Ras Ghareb', 'btech-ras-ghareb', c_retail, 'إلكترونيات وأجهزة منزلية', d_complex, 'ميدان المجمع التجاري', '0223220621', null, 'approved'),
  ('الحلبى ماركت', 'elhalaby-market', c_retail, 'بقالة', d_other, 'شارع 22', '01080409779', '01080409779', 'approved'),
  ('صقر قريش', 'saqr-quraish', c_retail, 'بقالة ومواد غذائية', d_ezaa, 'شارع الإذاعة', '01273824101', '01273824101', 'approved'),
  ('GLC Paints Showroom - Alam Alwan', 'glc-alam-alwan', c_retail, 'دهانات', d_other, null, '01005106510', '01005106510', 'approved'),
  ('عالم الألوان - Colour World', 'colour-world', c_retail, 'دهانات', d_horreya, 'أمام مستشفى رأس غارب', '01009890072', '01009890072', 'approved'),
  ('إشطه ماركت', 'eshta-market', c_retail, 'سوبر ماركت', d_genena, 'أشطة ماركت - شارع الجنينة', '01011004079', '01011004079', 'approved'),
  ('كحيل ماركت', 'koheil-market', c_retail, 'سوبر ماركت', d_other, null, '01016655005', '01016655005', 'approved'),
  ('Total One Stop Tools Station Ras Ghareb', 'total-tools-rg', c_retail, 'عدد وأدوات', d_ezaa, 'شارع الاذاعه', '01002439172', '01002439172', 'approved'),
  ('حامل المسك للعطور', 'hamel-elmesk', c_retail, 'عطور', d_other, 'شارع الاتحاد محل حامل المسك للعطور بجوار مسجد الشهداء امام طيور الجنه للملابس', '01017370665', '01017370665', 'approved'),
  ('نور الذهب للعطور', 'nour-elzahab', c_retail, 'عطور', d_genena, 'شارع الجنينة', '01126214272', '01126214272', 'approved'),
  ('Cat لمستلزمات الأمن الصناعي', 'cat-safety', c_retail, 'مستلزمات أمن صناعي', d_genena, 'شارع الجنينة', '01060168833', '01060168833', 'approved'),
  ('القصر العيني للمستلزمات والاجهزه الطبية', 'kasr-elainy-med', c_retail, 'مستلزمات طبية', d_complex, 'ميدان الحريه المجمع التجاري', '01004022257', '01004022257', 'approved'),
  ('ETAL', 'etal-kitchens', c_retail, 'معرض مطابخ وشبابيك', d_horreya, 'Etal معرض شبابيك ومطابخ ايتال, شارع الحرية', '01111577591', '01111577591', 'approved'),
  ('زينه للمفروشات', 'zeina-textiles', c_retail, 'مفروشات', d_horreya, 'شارع الحرية', '01003465836', '01003465836', 'approved'),
  ('مكتبة ايماجن', 'imagine-library', c_retail, 'مكتبة وأدوات مكتبية', d_maashat, 'المعاشات ، امام، مدرسة عمر بن الخطاب', '01275335452', '01275335452', 'approved'),
  ('Dalida''s Boutique', 'dalidas-boutique', c_retail, 'ملابس', d_other, null, '01044314393', '01044314393', 'approved'),
  ('KOKY kids wear', 'koky-kids-wear', c_retail, 'ملابس أطفال', d_geish, 'شارع الجيش', '01006621344', '01006621344', 'approved'),
  ('البيت التركى لملابس المحجبات', 'turkish-house-hijab', c_retail, 'ملابس محجبات', d_maashat, 'الفرع الاول اول طريق المعاشات امام معمل المختبر الفرع الثانى السقاله بجوار مول اكا الغردقة', '01092602272', '01092602272', 'approved'),
  ('العابد للمنظفات والورقيات', 'elabed-detergents', c_retail, 'منظفات وورقيات', d_genena, 'شارع الجنينة', '01018374740', '01018374740', 'approved'),
  ('كننى الحدايد و البويات', 'kanny-hardware', c_retail, 'مواد بناء ودهانات', d_ezaa, 'شارع الإذاعة', '01007222783', '01007222783', 'approved'),
  ('مجمدات المهندس', 'elmohandes-frozen', c_retail, 'مواد غذائية مجمدة', d_genena, 'شارع الجنينة', '01065087712', '01065087712', 'approved'),
  ('محل ديزني للهدايا', 'disney-gifts', c_retail, 'هدايا', d_maashat, 'شارع المعاشات', '01006621347', '01006621347', 'approved'),
  ('Wasla', 'wasla-electronics', c_retail, 'هواتف وإلكترونيات', d_maashat, 'شارع المعاشات, امام عطور الإيمان', '01289359591', '01289359591', 'approved'),

  -- 3. النقل والسيارات (8)
  ('التعاون (CPC)', 'cpc-station', c_auto, 'محطة وقود', d_other, null, null, null, 'approved'),
  ('النيل', 'nile-station', c_auto, 'محطة وقود', d_other, null, null, null, 'approved'),
  ('مصر للبترول', 'misr-petroleum', c_auto, 'محطة وقود', d_other, null, null, null, 'approved'),
  ('وطنية', 'wataniya-station', c_auto, 'محطة وقود', d_other, null, null, null, 'approved'),
  ('Shell Authorized Retailer - Al Mahaba', 'shell-almahaba', c_auto, 'موزع زيوت وخدمات سيارات', d_horreya, '6 شارع الحرية', '01001314690', '01001314690', 'approved'),
  ('Shell Authorized Retailer - Al Shayeb', 'shell-alshayeb', c_auto, 'موزع زيوت وخدمات سيارات', d_ezaa, 'شارع الإذاعة', '01228190080', '01228190080', 'approved'),
  ('Shell Authorized Retailer - Nesr Al Bareya', 'shell-nesr-albareya', c_auto, 'موزع زيوت وخدمات سيارات', d_high, 'طريق رأس غارب - الغردقة', '01007401051', '01007401051', 'approved'),
  ('ورشة إصلاح كاوتش غارب', 'ghareb-tire-repair', c_auto, 'ورشة خدمة سيارات', d_other, null, null, null, 'approved'),

  -- 4. الصحة (7)
  ('صيدلة الوليد', 'elwaleed-pharmacy', c_health, 'صيدلية', d_other, 'عبد السلام عارف', '01010888053', '01010888053', 'approved'),
  ('صيدلية دكتور ريموندا', 'remonda-pharmacy', c_health, 'صيدلية', d_ezaa, 'شارع الإذاعة', '01005622065', '01005622065', 'approved'),
  ('عيادات آسر التخصصية - Asser Clinics', 'asser-clinics', c_health, 'عيادات طبية', d_maashat, '١٨ شارع المعاشات (الاذاعة) - أعلى محل لافلى للهدايا - أعلى عيادة د. غطاس', '01002343853', '01002343853', 'approved'),
  ('عيادات تراست للأسنان والطب', 'trust-dental-clinics', c_health, 'عيادة أسنان', d_ezaa, 'شارع الاذاعه', '01127253153', '01127253153', 'approved'),
  ('عيادة د. هشام الشريف للعيون', 'hesham-elsherif-eye', c_health, 'عيادة عيون', d_other, null, '01022881317', '01022881317', 'approved'),
  ('مستشفى راس غارب المركزى', 'ras-ghareb-hospital', c_health, 'مستشفى', d_horreya, 'شارع الحرية، بجوار سنترال رأس غارب', '0653642050', null, 'approved'),
  ('المختبر - معامل مؤمنة كامل', 'almokhtabar-rg', c_health, 'معمل تحاليل', d_genena, 'شارع الجنينة، تقاطع شارع الإذاعة', '0653628821', null, 'approved'),

  -- 5. السياحة والإقامة (5)
  ('رأس غارب فندق الصفوة البحر الأحمر', 'alsafwa-hotel', c_stay, 'فندق', d_other, null, '01004446941', '01004446941', 'approved'),
  ('فندق الامير بالاس', 'elamir-palace-hotel', c_stay, 'فندق', d_maashat, 'شارع المعاشات', '0653626852', null, 'approved'),
  ('فندق السلطانة سلمى', 'sultana-salma-hotel', c_stay, 'فندق', d_other, null, null, null, 'approved'),
  ('فندق علي بالاس', 'ali-palace-hotel', c_stay, 'فندق', d_other, null, null, null, 'approved'),
  ('منتجع ألف ليلة وليلة', 'alf-leila-resort', c_stay, 'منتجع', d_horreya, 'ش الحريه. امام محطة الاذاعه والتليفزيون', '01028561628', '01028561628', 'approved'),

  -- 6. الخدمات البترولية (4)
  ('Alrowad Petroleum Technical Services Co.', 'alrowad-petroleum', c_oil, 'خدمات بترولية', d_other, null, '01001227112', '01001227112', 'approved'),
  ('Frsanco Petrolum Services', 'frsanco-petroleum', c_oil, 'خدمات بترولية', d_other, '9 شارع عرابى شقة 4', '01224967764', '01224967764', 'approved'),
  ('General Petroleum Company Ras Ghraib', 'gpc-ras-ghareb', c_oil, 'شركة بترول', d_other, null, null, null, 'approved'),
  ('Gupco-Gulf of Suez Petroleum Co.', 'gupco-ras-ghareb', c_oil, 'شركة بترول', d_other, null, null, null, 'approved'),

  -- 7. خدمات عامة (3)
  ('كمين راس غارب', 'kameen-ras-ghareb', c_pub, 'شرطة', d_kameen, 'منطقة الكمين', null, null, 'approved'),
  ('مسجد حمزه بن عبدالمطلب', 'hamza-mosque', c_pub, 'مسجد', d_geish, 'شارع الجيش', null, null, 'approved'),
  ('مسجد فاطمة الزهراء', 'fatma-elzahraa-mosque', c_pub, 'مسجد', d_housing, 'منطقة 608', null, null, 'approved'),

  -- 8. قاعات المناسبات (3)
  ('قاعة جاردينيا', 'gardenia-hall', c_hall, 'قاعة أفراح ومناسبات', d_other, 'أوركيدا', '01062212909', '01062212909', 'approved'),
  ('قاعة فورسيزون رأس غارب', 'fourseason-hall', c_hall, 'قاعة أفراح ومناسبات', d_housing, 'ال100 وحده بجوار نادي الفتح', '01062212909', '01062212909', 'approved'),
  ('قاعه اوركيدا', 'orchida-hall', c_hall, 'قاعة أفراح ومناسبات', d_other, null, '01062212909', '01062212909', 'approved'),

  -- 9. الاتصالات (2)
  ('Vodafone Ras Gharib', 'vodafone-ras-ghareb', c_tel, 'متجر اتصالات', d_horreya, 'شارع الحرية', '0225292888', null, 'approved'),
  ('ميدو لخدمات المحمول', 'mido-mobile', c_tel, 'متجر هواتف', d_complex, 'شارع الحريه -المجمع التجاري', '01288880355', '01288880355', 'approved'),

  -- 10. الخدمات الهندسية والمقاولات (2)
  ('هندسة كهرباء راس غارب', 'ras-ghareb-electricity', c_eng, 'خدمات كهربائية', d_ezaa, 'شارع الإذاعة', '01226089222', '01226089222', 'approved'),
  ('مكتب فنون للديكور', 'fonoon-decor', c_eng, 'ديكور وتشطيبات', d_geish, 'بجوار جمعيه الاشراف، وجامع حمزة, شارع الجيش', '01003810759', '01003810759', 'approved'),

  -- 11. رياضة وترفيه (2)
  ('A20 Gym', 'a20-gym', c_sport, 'صالة رياضية', d_housing, 'مساكن الصحراويه أما وحده مرور', '01005092101', '01005092101', 'approved'),
  ('نادى العاملين', 'workers-club', c_sport, 'نادٍ اجتماعي', d_mina, 'منطقة الميناء', null, null, 'approved'),

  -- 12. إعلام (1)
  ('جريدة البحر الأحمر', 'red-sea-newspaper', c_media, 'صحيفة', d_other, null, '01091053857', '01091053857', 'approved')
  on conflict (slug) do nothing;
end $$;