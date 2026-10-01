// サイト全体で共有するプロフィールデータ。
// TODO: が付いている項目は仮の内容なので、実際の情報に置き換える。

export const site = {
	title: 'Kohei Kumazaki',
	url: 'https://coffeekumazaki.github.io',
	description: '熊崎 亘平 — 科学と、それを学ぶアプリ。いろいろなアルゴリズムとプロトタイプ。',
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
	bio: 'デザインは、理想と現実のあいだに橋をかける仕事だと考えています。天文学の研究からソフトウェアとデータの仕事を経て、いまは科学を学ぶゲームとプロトタイプをつくっています。',
	now: {
		title: '科学を学ぶゲームとプロトタイプづくり', // TODO: 表現を確認
		org: '', // TODO: 公開してよければ所属を入れる
	},
};

// About の自己紹介文（段落ごと）
export const aboutStory: string[] = [
	'デザインは、理想と現実のあいだに橋をかける仕事だと考えています。できるだけ広い領域をカバーしながら、できるだけ少ないルールでそれを実現する方法を探す。その考え方そのものを、自分はデザインと呼んでいます。',
	'学生時代は宇宙論を専攻していました。博士課程まで進み、理論宇宙物理学の理論シミュレーションと観測データの解析を通じて、理論が観測と本当に合っているのかを検証していました。',
	'博士号を取ってからは、ソフトウェアエンジニアリングとデータサイエンスの仕事に移りました。プログラマーとしてテレビゲームをつくるところからキャリアをはじめ、自動運転のシステムのR&Dや様々なデータ分析業務にも携わってきました。振り返ると、なかでも好きだったのは、ソフトウェアのアーキテクチャを考えることや、数理的なアルゴリズムをシステムに実装することでした。',
	'AI がコードを書く時代になって、実装すること自体よりも、理想をどうすれば実現できるかを考えるほうが好きなのだと気づきました。',
	'いちばん力になれるのは、プロジェクトの最初期です。まだつくるものも決まっていない、ふんわりした段階から核になるものを見つけ出し、形にして、仮説を検証しながら磨いていく。ゼロから始まる仕事が得意です。',
	'いまは、科学の楽しさとそれを学ぶためのゲーム、そしていろいろなアルゴリズムとプロトタイプをつくるスタジオで活動しています。ここでは、そのいくつかを紹介します。',
];

// "Between ___ and ___" の空欄に入る組み合わせ。左が理想側、右が現実側。
export const dialPairs: [string, string][] = [
	['Science', 'Technology'],
	['the Ideal', 'the Real'],
	['the Elegant', 'the Possible'],
];

// 自己紹介の 3 本柱
export const pillars = [
	{ name: 'Universe', label: '宇宙論・科学', icon: 'orbit' },
	{ name: 'Technology', label: '数学とアルゴリズム', icon: 'sigma' },
	{ name: 'Engineering', label: '自動運転・プロトタイプ', icon: 'car-front' },
];

// ライブラリのプレイリスト = ブログ記事の分類
export type CategoryKey = 'universe' | 'apps' | 'algorithms' | 'prototypes';

export const categories: { key: CategoryKey; name: string; label: string; icon: string }[] = [
	{ key: 'universe', name: 'Universe', label: '宇宙と科学', icon: 'orbit' },
	{ key: 'apps', name: 'Learning Apps', label: '科学を学ぶゲーム', icon: 'app-window' },
	{ key: 'algorithms', name: 'Algorithms', label: 'アルゴリズム', icon: 'sigma' },
	{ key: 'prototypes', name: 'Prototypes', label: 'プロトタイプ', icon: 'flask-conical' },
];

export const socials = [
	{ label: 'GitHub', href: 'https://github.com/CoffeeKumazaki', icon: 'github' },
	{ label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=GBHtJDYAAAAJ', icon: 'graduation-cap' },
	{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/kohei-kumazaki/', icon: 'linkedin' },
	{ label: 'Email', href: 'mailto:kumazaki@iis.u-tokyo.ac.jp', icon: 'mail' },
];

// 「Learning Apps」= 科学を学ぶゲーム。
// TODO: 実際のアプリに置き換える（name / description / href）
export const apps: { name: string; description: string; href?: string; icon: string }[] = [
	{ name: 'TODO: アプリ名', description: 'TODO: 何を学べるアプリか', icon: 'orbit' },
	{ name: 'TODO: アプリ名', description: 'TODO: 何を学べるアプリか', icon: 'atom' },
];

// 「Algorithms」= 代表的なアルゴリズム実装。stars は 2026-10 時点の GitHub の値。
export const algorithms = [
	{
		name: 'kalman_filters',
		description: 'Eigen を使った KF / EKF / UKF の C++ 実装',
		href: 'https://github.com/CoffeeKumazaki/kalman_filters',
		stars: 53,
		lang: 'C++',
	},
	{
		name: 'euler_spiral',
		description: 'クロソイド（Euler spiral）の C++ 実装',
		href: 'https://github.com/CoffeeKumazaki/euler_spiral',
		stars: 33,
		lang: 'C++',
	},
	{
		name: 'adaptive_control',
		description: '適応制御の C++ 実装',
		href: 'https://github.com/CoffeeKumazaki/adaptive_control',
		stars: 11,
		lang: 'C++',
	},
	{
		name: 'astar',
		description: 'A* 探索の C++ 実装',
		href: 'https://github.com/CoffeeKumazaki/astar',
		stars: 1,
		lang: 'C++',
	},
];

// 「Prototypes」= 最近のプロトタイプ（GitHub のリポジトリ）。
// TODO: 説明文を入れる（未記入のものは名前だけ表示する）
export const prototypes: { name: string; description?: string; href: string }[] = [
	{ name: 'world_heritage_atlas', href: 'https://github.com/CoffeeKumazaki/world_heritage_atlas' },
	{ name: 'mcworld_creator', href: 'https://github.com/CoffeeKumazaki/mcworld_creator' },
	{ name: 'minecraft_skin_editor', href: 'https://github.com/CoffeeKumazaki/minecraft_skin_editor' },
	{ name: 'graphDataEditor', href: 'https://github.com/CoffeeKumazaki/graphDataEditor' },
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
}

// 「ディスコグラフィ」= 経歴。新しいものが左。
export const discography: Release[] = [
	{ title: 'Now', year: 'NOW', kind: 'Single', note: '科学を学ぶゲームとプロトタイプ', icon: 'sparkles', latest: true },
	{ title: 'ddot inc.', year: '2023', kind: 'Album', note: 'ddot inc. 創業', icon: 'rocket' },
	{ title: 'Clothoid', year: '2021', kind: 'Album', note: '自動運転の研究開発 · The University of Tokyo', icon: 'car-front' },
	{ title: 'Data Analysis', year: '2018', kind: 'Compilation', note: 'さまざまなデータ分析業務', icon: 'chart-no-axes-column' },
	{ title: 'Game Programmer', year: '2015', kind: 'EP', note: 'テレビゲームの開発', icon: 'gamepad-2' },
	{
		title: 'Faraday Tomography',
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
		title: '生成AI時代の教育',
		year: '2023',
		kind: 'Live',
		note: '自治体の ChatGPT 活用事例を発表 · データサイエンス百景',
		icon: 'presentation',
		href: 'https://ds100.jp/report/r-23011/',
	},
	{
		title: 'ChatGPT でゴミ出し案内',
		year: '2023',
		kind: 'Feature',
		note: '香川県三豊市の実証実験 · RSK山陽放送',
		icon: 'tv',
		href: 'https://newsdig.tbs.co.jp/articles/rsk/512658?display=1',
	},
	{ title: 'Pre-Seminar', year: '2010–2011', kind: 'Live', note: '宇宙論入門 · 量子力学入門', icon: 'school' },
	{
		title: 'Cosmology & Radio Astronomy',
		year: '2010–',
		kind: 'Compilation',
		note: `${research.publications} publications · ${research.presentations} presentations · Google Scholar`,
		icon: 'orbit',
		href: research.scholar,
	},
];
