// ブログ記事まわりの小さなユーティリティ。

/** 日本語は 1 分あたり約 500 文字として読了時間（分）を見積もる。コードブロックは除く。 */
export function readingMinutes(body: string | undefined): number {
	if (!body) return 1;
	const text = body
		.replace(/^---[\s\S]*?---/, '')
		.replace(/```[\s\S]*?```/g, '')
		.replace(/\s+/g, '');
	return Math.max(1, Math.round(text.length / 500));
}

const dateFmt = new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

export function formatDate(d: Date): string {
	return dateFmt.format(d);
}
