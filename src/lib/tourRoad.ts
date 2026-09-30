// On Tour の座標。SVG の描画（ビルド時）と車の位置合わせ（ブラウザ）で同じ値を使う。
// 座標は SVG の px（viewBox と 1:1）。奥行きはオブリーク投影で右上へ伸ばす。

export const TOUR_W = 2860;
export const TOUR_H = 236;
/** 建物が建つ地平線（奥行き 0）の y */
export const GROUND = 182;
/** 奥行き 1 あたりの画面上のずれ（右へ DX、上へ DY） */
export const DX = 0.62;
export const DY = 0.42;
/** 車の手前側の側面が乗る奥行き（道の中ほど。マイナスは手前） */
export const CAR_D = -30;

/** 車の接地点の y（道は平らなので一定） */
export function roadY(_x: number): number {
	return GROUND - CAR_D * DY;
}
