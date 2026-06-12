// 反例：前端 localhost:5173 请求后端 localhost:8080

fetch('http://localhost:8080/api/users')
  .then(res => res.json())
  .then(data => console.log(data));