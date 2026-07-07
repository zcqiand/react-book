//  错误：ORM 模型实例包含方法，不可序列化
const user = await UserModel.findById(1);
return <UserCard user={user} />;  // user.save() 等方法无法序列化

//  正确：只提取需要的字段
const user = await UserModel.findById(1);
const userData = { id: user.id, name: user.name, email: user.email };
return <UserCard user={userData} />;