// 深层更新：逐层展开
const deepUpdated = {
  ...nested,
  info: {
    ...nested.info,
    score: 100,
  },
};
// 此时 nested.info.score 仍然是 90，deepUpdated.info.score 是 100