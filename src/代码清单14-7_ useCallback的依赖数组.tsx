//  依赖为空：函数不依赖任何可变状态
const handleClick = useCallback(() => {
  console.log(' clicked');
}, []);

//  依赖 state：函数使用当前的 count 值
const handleClickWithCount = useCallback(() => {
  console.log(` count is ${count}`);
}, [count]);

//  多个依赖：函数使用 searchText 和 sortOrder
const handleSearch = useCallback((query: string) => {
  console.log(`Searching ${query} with order ${sortOrder}`);
}, [searchText, sortOrder]);