// サイト全体で共有するプロフィールデータ。
// TODO: が付いている項目は仮の内容なので、実際の情報に置き換える。

export const site = {
	title: 'Kohei Kumazaki',
	url: 'https://coffeekumazaki.github.io',
	description: '熊崎 亘平 — 科学と、それを学ぶアプリ。いろいろなアルゴリズムとツール。',
};

export const profile = {
	name: 'Kohei Kumazaki',
	nameJa: '熊崎 亘平',
	handle: 'CoffeeKumazaki',
	penName: 'Coffee Kuma',
	degree: 'Ph.D.',
	initials: 'KK',
	location: 'Tokyo, Japan',
	timezone: 'Asia/Tokyo',
	email: 'kumazaki@iis.u-tokyo.ac.jp',
	followers: 129, // GitHub のフォロワー数（2026-10 時点）
	repos: 36, // GitHub の公開リポジトリ数（2026-10 時点）
	// 肩書き（About の右パネル）。bio はページの説明文に使う。
	roles: ['博士（理学）', 'ソフトウェア・アーキテクト', 'ソフトウェア・エンジニア', '株式会社ddot 代表'],
	bio: 'ソフトウェアアーキテクト・エンジニアです。株式会社ddot の代表として、科学を学ぶゲームや教材、アルゴリズムを使ったプロダクトをつくっています。',
	now: {
		title: 'AI プロダクト開発・科学教材づくり・STEM 教室の運営',
		org: '株式会社ddot',
	},
};

// About の自己紹介文（段落ごと）
export const aboutStory: string[] = [
	'博士（理学）、ソフトウェアアーキテクト・エンジニア\n株式会社ddot の代表として、科学を学ぶゲームや教材、\nAIや数理アルゴリズムを活用したプロダクトをつくっています。',
	'仕組みを設計するのが好きです。理想と現実のあいだに橋をかけること、\nつまり、できるだけ広い領域を、できるだけ少ないルールで実現する方法を探すこと。\nそれが、自分の考えるデザインです。',
	'名古屋大学で宇宙論を専攻し、博士号を取得しました。\n理論宇宙物理学のシミュレーションと観測データの解析で、\n理論が観測と合っているかを検証していました。',
	'その後はソフトウェアエンジニアリングとデータサイエンスの道に進み、\nゲーム開発、自動運転システムの R&D、さまざまなデータ分析に携わってきました。\n得意なのは、ソフトウェアのアーキテクチャ設計と、\n数理的なアルゴリズムをシステムに実装することです。',
	'最も力を発揮できるのは、プロジェクトの最初期です。\nつくるものがまだ決まっていない段階から核になるものを見つけ、\n形にし、仮説を検証しながら磨いていきます。\nAI がコードを書くいまは、実装そのものより、\n理想をどう実現するかを考えることに関心があります。',
	'また、スタートアップや大学、NPO、企業の研究開発チームと組んで、\nAI を使ったプロダクトやアルゴリズムの設計・開発を、\n立ち上げの段階から手伝っています。\n地方や、AI・IT がまだ届きにくい業界で、技術を現場に根づかせるサポートもしています。',
	'そのほか、科学の楽しさを伝えるために、放課後の STEM 教室「Pitagora STEM Lab」の運営と\n教材づくりもしています。このサイトでは、そうした仕事の一部を紹介しています。',
];

// "Between ___ and ___" の空欄に入る組み合わせ。左が理想側、右が現実側。
export const dialPairs: [string, string][] = [
	['Science', 'Technology'],
	['the Ideal', 'the Real'],
	['the Elegant', 'the Possible'],
];

// ライブラリのプレイリスト = 取り組みのテーマ。
// 作品・講演・参加プロジェクトは topics で、ブログ記事は frontmatter の category で振り分ける。
export type CategoryKey = 'ai' | 'education' | 'algorithms';

// label は名前の言い換えではなく、そのテーマで何をしているかを書く。
export const categories: { key: CategoryKey; name: string; label: string; icon: string }[] = [
	{ key: 'ai', name: 'AI', label: 'AI プロダクトの設計・開発と、現場への導入支援', icon: 'sparkles' },
	{ key: 'education', name: 'Education', label: '楽しく科学を学ぶ STEM 教室の運営と教材開発', icon: 'school' },
	{ key: 'algorithms', name: 'Algorithms', label: 'ルート最適化や制御などの数理アルゴリズムの実装', icon: 'sigma' },
];

// 自己紹介の 3 本柱（ライブラリのプレイリストと同じ）
export const pillars = categories.map(({ name, label, icon }) => ({ name, label, icon }));

export const socials = [
	{ label: 'GitHub', href: 'https://github.com/CoffeeKumazaki', icon: 'github' },
	{ label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=GBHtJDYAAAAJ', icon: 'graduation-cap' },
	{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/kohei-kumazaki/', icon: 'linkedin' },
	{ label: 'Email', href: 'mailto:kumazaki@iis.u-tokyo.ac.jp', icon: 'mail' },
];

// 作品カードのジャケット絵（components/WorkCover.astro で描く）。無いものはアイコンを出す。
export type CoverArt = 'solitaire' | 'kalman' | 'clothoid' | 'adaptive' | 'astar' | 'atlas' | 'voxel' | 'skin' | 'graph' | 'bridge';

// 「Learning Apps」= 科学を学ぶゲーム。
export const apps: { name: string; description: string; href?: string; icon: string; art?: CoverArt; topics?: CategoryKey[] }[] = [
	{
		name: '化学ソリティア',
		description: 'カードを並べながら化学を学ぶソリティア',
		href: 'https://elemental-solitaire.vercel.app',
		icon: 'flask-round',
		art: 'solitaire',
		topics: ['education'],
	},
	{
		name: 'Pitagora STEM Lab',
		description: 'Minecraft を使った放課後の STEM 教室と、科学を学ぶ教材',
		icon: 'pickaxe',
		topics: ['education'],
	},
];

// 「Algorithms」= 代表的なアルゴリズム実装。stars は 2026-10 時点の GitHub の値。
// title の \u200b（ゼロ幅スペース）は、狭いカードで語の切れ目だけで折り返すための目印。
export const algorithms: {
	name: string; // リポジトリ名
	title: string; // 表示名
	description: string;
	href: string;
	stars: number;
	lang: string;
	art?: CoverArt;
	topics?: CategoryKey[];
}[] = [
	{
		name: 'kalman_filters',
		title: 'カルマン\u200bフィルタ',
		description: 'Eigen を使った KF / EKF / UKF の C++ 実装',
		href: 'https://github.com/CoffeeKumazaki/kalman_filters',
		stars: 54,
		lang: 'C++',
		art: 'kalman',
		topics: ['algorithms'],
	},
	{
		name: 'euler_spiral',
		title: 'クロソイド曲線',
		description: '曲率が弧長に比例して変わる緩和曲線（Euler spiral）の C++ 実装',
		href: 'https://github.com/CoffeeKumazaki/euler_spiral',
		stars: 33,
		lang: 'C++',
		art: 'clothoid',
		topics: ['algorithms'],
	},
	{
		name: 'adaptive_control',
		title: '適応制御',
		description: 'モデル規範型適応制御（MRAC）の C++ 実装',
		href: 'https://github.com/CoffeeKumazaki/adaptive_control',
		stars: 11,
		lang: 'C++',
		art: 'adaptive',
		topics: ['algorithms'],
	},
	{
		name: 'astar',
		title: 'A* 経路探索',
		description: 'GUI デモ付きの C++ 実装',
		href: 'https://github.com/CoffeeKumazaki/astar',
		stars: 1,
		lang: 'C++',
		art: 'astar',
		topics: ['algorithms'],
	},
];

// 「Apps & Tools」= 自作のアプリやツール（GitHub のリポジトリか公開ページ）。
// title の \u200b（ゼロ幅スペース）は、狭いカードで語の切れ目だけで折り返すための目印。
export const tools: { name: string; title: string; description?: string; href: string; art?: CoverArt; topics?: CategoryKey[] }[] = [
	{
		name: 'bridgedesk',
		title: 'BridgeDesk',
		description: '1組のキーボードとマウスで Mac・Windows・Linux を操作',
		href: 'https://coffeekumazaki.github.io/bridgedesk/',
		art: 'bridge',
	},
	{
		name: 'world_heritage_atlas',
		title: '世界遺産\u200bアトラス',
		description: '世界遺産を地図・年表・つながりから探索する Web アトラス',
		href: 'https://world-heritage-atlas.com/',
		art: 'atlas',
	},
	{ name: 'mcworld_creator', title: 'Minecraft 地形\u200bジェネレータ', description: '標高データ・OpenStreetMap・PLATEAU から Minecraft のワールドをつくる', href: 'https://github.com/CoffeeKumazaki/mcworld_creator', art: 'voxel' },
	{ name: 'minecraft_skin_editor', title: 'Minecraft スキン\u200bエディタ', description: '展開図に塗ると 3D モデルにすぐ反映される Web エディタ', href: 'https://github.com/CoffeeKumazaki/minecraft_skin_editor', art: 'skin' },
	{ name: 'graphDataEditor', title: 'グラフデータ\u200bエディタ', description: '画像を下敷きにノードとエッジを描く C++ ツール', href: 'https://github.com/CoffeeKumazaki/graphDataEditor', art: 'graph' },
];

// リリースの種別は「その時期の長さと、ひとつにまとまっているか」で選ぶ。
// Album = 数年かけた章 / EP = 1〜2年の一区切り / Single = いま取り組んでいるひとつ /
// Compilation = 小さな仕事の寄せ集め / Live = 登壇・講義 / Feature = 出演
export type ReleaseKind = 'Album' | 'EP' | 'Single' | 'Compilation' | 'Live' | 'Feature';

export interface Release {
	title: string;
	year: string;
	kind: ReleaseKind;
	note: string;
	icon: string;
	href?: string;
	latest?: boolean;
	topics?: CategoryKey[];
}

// 「ディスコグラフィ」= 経歴。新しいものが左。
export const discography: Release[] = [
	{ title: 'Now', year: 'NOW', kind: 'Single', note: 'AI プロダクト開発・科学教材づくり・STEM 教室の運営', icon: 'sparkles', latest: true },
	{ title: 'Founder & CEO · ddot inc.', year: '2023', kind: 'Album', note: 'ddot inc. 創業', icon: 'rocket' },
	{ title: 'R&D Engineer · Autonomous Driving', year: '2021', kind: 'Album', note: '自動運転の研究開発 · The University of Tokyo', icon: 'car-front' },
	{ title: 'Data Analyst', year: '2019', kind: 'Compilation', note: '人工衛星画像の分析、時系列予測、因果推論など', icon: 'chart-no-axes-column' },
	{ title: 'Game Programmer', year: '2015', kind: 'EP', note: 'テレビゲームの開発', icon: 'gamepad-2' },
	{
		title: 'Ph.D. · Cosmology',
		year: '2010',
		kind: 'Album',
		note: '宇宙論の研究 · Ph.D. · Nagoya · Groningen',
		icon: 'orbit',
	},
];

export const research = {
	publications: 9,
	presentations: 17,
	scholar: 'https://scholar.google.com/citations?user=GBHtJDYAAAAJ',
};

// 「On Tour」= 学歴と職歴の拠点。車で巡る順（左が過去、右がいま）。
// TODO: 修士・博士の年、東大の在籍期間が分かれば note に足す
export type Landmark = 'toyoda' | 'groningen' | 'wsrt' | 'lofar' | 'game' | 'adrd' | 'akamon' | 'now';

export const tour: { landmark: Landmark; place: string; note: string }[] = [
	{ landmark: 'toyoda', place: 'Nagoya University', note: 'B.S. Physics 2006 · M.S. / Ph.D. Cosmology 2015' },
	{ landmark: 'groningen', place: 'University of Groningen', note: '留学 · 共同研究 2013' },
	{ landmark: 'wsrt', place: 'Westerbork (WSRT)', note: '前景除去の研究' },
	{ landmark: 'lofar', place: 'LOFAR', note: '低周波の電波干渉計' },
	{ landmark: 'game', place: 'Game Studio', note: 'ゲームプログラマー · 2015' },
	{ landmark: 'adrd', place: 'Autonomous Driving R&D', note: '自動運転の R&D エンジニア · 2018' },
	{ landmark: 'akamon', place: 'The University of Tokyo', note: '生産技術研究所 · 2021' },
	{ landmark: 'now', place: 'ddot inc.', note: 'NOW · 2023–' },
];

// 「Appears On」= 他の人の場に参加したもの（登壇・出演・講義・共著）。新しいものが左。
export const appearsOn: Release[] = [
	{
		title: '物理と実業',
		year: '2026',
		kind: 'Live',
		note: '名古屋大学物理学教室 憲章記念講演会 · ddot CEO として講演',
		icon: 'mic',
		href: 'https://www.phys.nagoya-u.ac.jp/docs/CMD2026.pdf',
	},
	{
		title: 'IdeaBloom',
		year: '2025–',
		kind: 'Feature',
		note: '京都先端科学大学の研究プロジェクト · システム開発・改修',
		icon: 'sprout',
		topics: ['ai'],
	},
	{
		title: '生成AI時代の教育',
		year: '2023',
		kind: 'Live',
		note: '自治体の ChatGPT 活用事例を発表 · データサイエンス百景',
		icon: 'presentation',
		href: 'https://ds100.jp/report/r-23011/',
		topics: ['ai', 'education'],
	},
	{
		title: 'ChatGPT でゴミ出し案内',
		year: '2023',
		kind: 'Feature',
		note: '香川県三豊市の実証実験 · RSK山陽放送',
		icon: 'tv',
		href: 'https://newsdig.tbs.co.jp/articles/rsk/512658?display=1',
		topics: ['ai'],
	},
	{
		title: 'Pre-Seminar',
		year: '2010–2011',
		kind: 'Live',
		note: '宇宙論入門 · 量子力学入門',
		icon: 'school',
		topics: ['education'],
	},
	{
		title: 'Cosmology & Radio Astronomy',
		year: '2010–',
		kind: 'Compilation',
		note: `${research.publications} publications · ${research.presentations} presentations · Google Scholar`,
		icon: 'orbit',
		href: research.scholar,
	},
];
