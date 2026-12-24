import type en from '../../en/ui/evaluations'

/** Same shape as locales/en/ui/evaluations.ts. */
const words: typeof en = {
  bars: ['甘め', '標準', '厳しめ'],
  next: '次の回答',
  score: '関連性',
  passRate: '合格率',
  bar: '合格点',
  pass: '合格',
  fail: '不合格',
  answers: [
    '返金には5〜7日かかります。',
    '「設定 > セキュリティ」で再設定できます。',
    '店舗は午前9時に開店します。',
    'たぶん青じゃないですか？',
    'もちろん！猫の詩をどうぞ。',
    'ご注文は月曜日に発送します。',
    '電源を入れ直してみてください。',
    'このプランは3シートを含みます。',
    'たぶんドキュメントにあります。',
    'はい、Python 3.12で動きます。',
  ],
  stamped: (s: string, ok: boolean, bar: string) =>
    `スコア${s}。合格点${bar}で${ok ? '合格' : '不合格'}。`,
  saved: (name: string, v: number, bar: string, p: number, n: number) =>
    `${name}：合格点${bar}。relevance v${v}として保存しました。直近の回答${n}件中${p}件が合格です。`,
  barSay: (name: string, bar: string) => `${name}：合格点${bar}`,
}

export default words
