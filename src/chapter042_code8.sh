# 安装 Lighthouse（如果未安装）
npm install -g lighthouse

# 对生产环境地址执行审计，输出 HTML 报告
lighthouse http://localhost:3000 --output html --output-path ./lighthouse-report.html

# 只审计性能和最佳实践
lighthouse http://localhost:3000 --only-categories=performance,best-practices --output html