import type en from '../../en/ui/datasets-game'

/** Same shape as locales/en/ui/datasets-game.ts. */
const words: typeof en = {
  name: 'OpenLIT 装箱。方向键选择和移动，空格拿起和放入，Escape 退出。',
  lives: '生命',
  hint: '把样本从传送带拖进箱子',
  hintTouch: '把样本从传送带拖进箱子',
  goal: '填满一行或一列就会打包。别让好样本掉进垃圾桶。',
  over: '生命用完了！',
  brag: (score: string) => `我把好样本装进箱子，省下了 ${score}。搬家公司，请联系我。`,
  version: (v: string) => `${v} 已保存`,
  broken: '有裂纹的是坏数据，留给垃圾桶',
  sly: '坏样本现在看起来像好的，留意裂纹',
  spoiled: '坏数据！',
  lost: '丢了一个好样本！',
}

export default words
