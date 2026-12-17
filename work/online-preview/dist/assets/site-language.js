(() => {
  const translations = new Map([
    ['源头工厂网', ['Source Factory Network', 'メーカー直結ネット']],
    ['源头工厂网 · 全球源头工厂采购平台', ['Source Factory Network | Global Sourcing', 'メーカー直結ネット｜グローバル調達']],
    ['源头工厂网 · 面向全球的源头工厂采购平台', ['Source Factory Network · Global sourcing platform', 'メーカー直結ネット・グローバル調達プラットフォーム']],
    ['商家入驻    |    帮助中心    |    手机端', ['Join as a supplier | Help | Mobile', '出店登録｜ヘルプ｜モバイル版']],
    ['登录 / 注册', ['Log in / Sign up', 'ログイン／新規登録']],
    ['商家入驻', ['Join as a supplier', 'サプライヤー登録']],
    ['发布采购需求', ['Post a sourcing request', '調達リクエストを投稿']],
    ['找全球源头工厂，', ['Find factories worldwide. ', '世界のメーカーを探す。']],
    ['安心更靠谱', ['Source with confidence.', '安心の直接調達。']],
    ['按产品、材质或工艺找厂，也可以浏览已收录的产业带。', ['Find factories by product, material, or process, or explore featured manufacturing hubs.', '製品・素材・加工方法からメーカーを探すか、掲載されている産業集積地をご覧ください。']],
    ['例如：找潮州做 316 不锈钢保温杯、可 OEM、起订 500 以内的工厂', ['Example: OEM factory for 316 stainless steel tumblers, MOQ 500 or less', '例：316ステンレス製ボトルのOEM工場、最小ロット500個以下']],
    ['AI 语义', ['AI-powered', 'AI検索']],
    ['AI 找厂', ['AI Factory Finder', 'AIメーカー検索']],
    ['热门搜索', ['Popular searches', '人気の検索']],
    ['澄海玩具', ['Chenghai toys', '澄海のおもちゃ']],
    ['潮州陶瓷', ['Chaozhou ceramics', '潮州の陶磁器']],
    ['揭阳五金', ['Jieyang hardware', '掲陽の金物']],
    ['汕头内衣', ['Shantou underwear', '汕頭の下着']],
    ['汕头 · 潮州 · 揭阳', ['Shantou · Chaozhou · Jieyang', '汕頭・潮州・掲陽']],
    ['首页', ['Home', 'ホーム']],
    ['找工厂', ['Find factories', 'メーカーを探す']],
    ['找产品', ['Find products', '製品を探す']],
    ['澄海玩具产业带', ['Chenghai toy manufacturing hub', '澄海のおもちゃ産業']],
    ['招标采购', ['Tenders', '入札・調達']],
    ['企业资讯', ['Company news', '企業ニュース']],
    ['按品类找源头工厂', ['Find manufacturers by category', '品目からメーカーを探す']],
    ['从毛绒、电动和益智玩具开始，了解定制与交付。', ['Explore customization and delivery for plush, electronic, and educational toys.', 'ぬいぐるみ・電動玩具・知育玩具の特注生産と納品について確認できます。']],
    ['浏览产业带', ['Explore manufacturing hubs', '産業集積地を見る']],
    ['采购指南', ['Sourcing guide', '調達ガイド']],
    ['把第一份询盘写清楚', ['Write a clear first inquiry', '最初の問い合わせをわかりやすく']],
    ['准备产品规格、起订量和打样要求，让报价更容易比较。', ['Specify product requirements, minimum quantities, and samples to make quotes easier to compare.', '仕様・最小ロット・試作条件を整理し、見積もりを比較しやすくします。']],
    ['查看询盘指南', ['Read the inquiry guide', '問い合わせガイドを見る']],
    ['查找公开采购机会', ['Find public procurement opportunities', '公開調達案件を探す']],
    ['查看按行业整理的采购公告，并打开官方原文。', ['Browse notices by industry and open the official announcements.', '業種別の調達公告を閲覧し、公式の原文を確認できます。']],
    ['查看采购公告', ['Browse procurement notices', '調達公告を見る']],
    ['企业档案', ['Company profiles', '企業情報']],
    ['查看企业公开资料', ['View public company information', '企業の公開情報を見る']],
    ['OEM 询盘', ['OEM inquiries', 'OEM問い合わせ']],
    ['提交定制与打样需求', ['Request customization and samples', 'カスタマイズ・試作を依頼']],
    ['准备规格与起订量', ['Prepare specifications and minimum quantities', '仕様と最小ロットを整理']],
    ['样品与验收', ['Samples & inspection', 'サンプルと検品']],
    ['打样确认与质量验收', ['Sample approval and quality inspection', '試作品承認と品質検査']],
    ['梳理打样到量产的交付节点', ['Plan delivery milestones from samples to production', '試作から量産までの納品工程を確認']],
    ['查看官方公告原文', ['Read official tender notices', '公式公告の原文を見る']],
    ['按地区和产业找厂', ['Find factories by region and industry', '地域・業種から工場を探す']],
    ['选择地区，查看已收录的产业带。', ['Choose a region to see listed manufacturing hubs.', '地域を選び、掲載されている産業集積地をご覧ください。']],
    ['浏览企业档案', ['Browse company profiles', '企業情報を見る']],
    ['地区', ['Region', '地域']],
    ['全部地区', ['All regions', 'すべての地域']],
    ['中国', ['China', '中国']],
    ['亚洲其他地区', ['Rest of Asia', 'アジアのその他の地域']],
    ['欧洲', ['Europe', 'ヨーロッパ']],
    ['美洲', ['Americas', '南北アメリカ']],
    ['非洲', ['Africa', 'アフリカ']],
    ['大洋洲', ['Oceania', 'オセアニア']],
    ['该地区暂未收录产业带。', ['No manufacturing hubs are listed for this region yet.', 'この地域の産業集積地はまだ掲載されていません。']],
    ['澄海玩具礼品产业带', ['Chenghai toy & gift manufacturing', '澄海の玩具・ギフト産業']],
    ['潮州陶瓷卫浴产业带', ['Chaozhou ceramics & sanitaryware manufacturing', '潮州の陶磁器・衛生陶器産業']],
    ['揭阳五金不锈钢产业带', ['Jieyang hardware & stainless steel manufacturing', '掲陽の金物・ステンレス産業']],
    ['汕头内衣家居服产业带', ['Shantou underwear & loungewear manufacturing', '汕頭の下着・ルームウェア産業']],
    ['潮阳纺织面料产业带', ['Chaoyang textile manufacturing', '潮陽の繊維産業']],
    ['饶平食品加工产业带', ['Raoping food processing', '饒平の食品加工業']],
    ["产业来源", ["Industry source", "産業情報の出典"]],
    ["深圳宝安电子信息产业带", ["Bao’an electronics cluster", "深圳・宝安の電子情報産業"]],
    ["佛山顺德家具产业带", ["Shunde furniture cluster", "仏山・順徳の家具産業"]],
    ["绍兴柯桥纺织产业带", ["Keqiao textile cluster", "紹興・柯橋の繊維産業"]],
    ["越南纺织服装产业", ["Vietnam textiles and apparel", "ベトナムの繊維・衣料産業"]],
    ["日本爱知汽车产业带", ["Aichi automotive cluster", "愛知の自動車産業"]],
    ["德国巴登-符腾堡汽车产业带", ["Baden-Württemberg automotive cluster", "バーデン＝ヴュルテンベルクの自動車産業"]],
    ["墨西哥汽车与零部件产业", ["Mexico automotive and parts industry", "メキシコの自動車・部品産業"]],
    ["个产业带", ["manufacturing hubs", "の産業集積地"]],
    ["找相关工厂", ["Find factories", "関連工場を探す"]],
    ["行业场景示意图", ["Illustrative industry imagery", "産業イメージ画像"]],
    ["中国 · 广东汕头", ["China · Shantou, Guangdong", "中国・広東省汕頭"]],
    ["中国 · 广东潮州", ["China · Chaozhou, Guangdong", "中国・広東省潮州"]],
    ["中国 · 广东揭阳", ["China · Jieyang, Guangdong", "中国・広東省掲陽"]],
    ["中国 · 广东深圳", ["China · Shenzhen, Guangdong", "中国・広東省深圳"]],
    ["中国 · 广东佛山", ["China · Foshan, Guangdong", "中国・広東省仏山"]],
    ["中国 · 浙江绍兴", ["China · Shaoxing, Zhejiang", "中国・浙江省紹興"]],
    ["越南", ["Vietnam", "ベトナム"]],
    ["日本 · 爱知县", ["Japan · Aichi", "日本・愛知県"]],
    ["德国 · 巴登-符腾堡州", ["Germany · Baden-Württemberg", "ドイツ・バーデン＝ヴュルテンベルク州"]],
    ["墨西哥", ["Mexico", "メキシコ"]],
    ["全球玩具礼品制造基地", ["Toy and gift manufacturing hub", "玩具・ギフトの製造拠点"]],
    ["中国瓷都核心产区", ["Ceramics manufacturing hub", "陶磁器の製造拠点"]],
    ["五金制品集群高地", ["Hardware manufacturing cluster", "金属製品の産業集積地"]],
    ["内衣家居服产业集群", ["Underwear and loungewear cluster", "下着・ルームウェア産業集積地"]],
    ["针织面料集散中心", ["Knitted fabrics hub", "ニット生地の集積地"]],
    ["休闲食品加工基地", ["Snack food processing hub", "食品加工拠点"]],
    ["玩具", ["Toys", "玩具"]],
    ["礼品", ["Gifts", "ギフト"]],
    ["潮玩", ["Designer toys", "デザイナーズトイ"]],
    ["日用瓷", ["Tableware", "日用陶磁器"]],
    ["卫浴", ["Sanitaryware", "衛生陶器"]],
    ["工艺瓷", ["Art ceramics", "工芸陶磁器"]],
    ["不锈钢", ["Stainless steel", "ステンレス"]],
    ["厨具", ["Cookware", "調理器具"]],
    ["门窗", ["Doors & windows", "建具"]],
    ["内衣", ["Underwear", "下着"]],
    ["家居服", ["Loungewear", "ルームウェア"]],
    ["泳装", ["Swimwear", "水着"]],
    ["针织", ["Knitwear", "ニット"]],
    ["蕾丝", ["Lace", "レース"]],
    ["辅料", ["Trims", "副資材"]],
    ["肉制品", ["Meat products", "食肉加工品"]],
    ["茶叶", ["Tea", "茶葉"]],
    ["海产", ["Seafood", "水産品"]],
    ["电子信息", ["Electronics", "電子情報"]],
    ["电子元器件", ["Components", "電子部品"]],
    ["智能硬件", ["Smart hardware", "スマート機器"]],
    ["家具", ["Furniture", "家具"]],
    ["木制品", ["Wood products", "木製品"]],
    ["家居", ["Home goods", "生活用品"]],
    ["纺织", ["Textiles", "繊維"]],
    ["面料", ["Fabrics", "生地"]],
    ["成衣", ["Garments", "既製服"]],
    ["服装", ["Apparel", "衣料"]],
    ["汽车", ["Automotive", "自動車"]],
    ["零部件", ["Parts", "部品"]],
    ["工业制造", ["Manufacturing", "工業製造"]],
    ["显示更多", ["Show more", "もっと見る"]],
    ["收起", ["Show less", "折りたたむ"]],
  ]);

  const picker = document.querySelector('#site-language');
  if (!picker) return;

  const root = document.querySelector('#page-home');
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      return node.parentElement.closest('script,style,#site-language,[contenteditable]')
        ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
    },
  });
  const entries = [];
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const original = node.nodeValue.trim();
    if (translations.has(original)) entries.push([node, original]);
  }
  // Translate the sample prompt, which is the initial text in the editable search field.
  const field = root.querySelector('[contenteditable]');
  const prompt = field?.textContent.trim();
  const originalTitle = document.title;
  const languages = ['zh-CN', 'en', 'ja'];
  let activePrompt = prompt;
  let preferred;
  try { preferred = localStorage.getItem('source-factory-language'); } catch {}

  function apply(language) {
    const column = languages.indexOf(language) - 1;
    const translate = (value) => translations.get(value)?.[column] ?? value;
    picker.value = language;
    document.documentElement.lang = language;
    document.title = translate(originalTitle);
    entries.forEach(([node, original]) => { node.nodeValue = translate(original); });
    if (prompt && field.textContent.trim() === activePrompt) field.textContent = translate(prompt);
    activePrompt = translate(prompt);
    if (typeof fit === 'function') fit();
  }

  picker.addEventListener('change', () => {
    apply(picker.value);
    try { localStorage.setItem('source-factory-language', picker.value); } catch {}
  });
  apply(languages.includes(preferred) ? preferred : 'zh-CN');
})();
