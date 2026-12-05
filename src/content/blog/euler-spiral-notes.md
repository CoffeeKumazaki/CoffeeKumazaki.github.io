---
title: クロソイド曲線と車の軌道
description: 曲率が弧長に比例して変化する Euler spiral を、C++ で実装したときのメモ。
date: 2026-04-21
tags: [autonomous-driving, cpp, math]
category: algorithms
draft: true
---

> これはデザイン確認用のサンプル記事です。公開前に書き換えてください。

## 緩和曲線とは

直線からいきなり円弧に入ると、曲率が不連続に跳ねて、ハンドルを瞬間的に切る必要が出てきます。道路の設計ではこれを避けるために、直線と円弧のあいだに「緩和曲線」を挟みます。その代表がクロソイド（Euler spiral）です。

クロソイドでは、曲率 κ が弧長 s に比例します。

$$
\kappa(s) = \frac{s}{A^2}
$$

A はクロソイドパラメータで、曲がり具合の「ゆるさ」を決めます。一定の速さで走れば、ハンドルも一定の角速度で切っていけばよい、ということになります。

## C++ で位置を求める

位置は Fresnel 積分で表されますが、実装では弧長を細かく刻んで数値積分するのが手軽です。向き θ は曲率の積分なので s² に比例します。

```cpp
Point clothoid(double s, double A, int n = 1000) {
  double x = 0, y = 0, ds = s / n;
  for (int i = 0; i < n; ++i) {
    double si = (i + 0.5) * ds;
    double th = si * si / (2 * A * A);
    x += std::cos(th) * ds;
    y += std::sin(th) * ds;
  }
  return {x, y};
}
```

中点で角度を評価しているので、刻み幅に対して 2 次の精度になります。

## まとめ

実装は [euler_spiral](https://github.com/CoffeeKumazaki/euler_spiral) に置いています。次の記事では、実際の車両モデルに載せて追従させてみます。
