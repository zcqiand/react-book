'use server'  // 文件顶部声明

export async function createUser(formData: FormData) {
  const name = formData.get('name') as string
  const email = formData.get('email') as string
  // 直接连接数据库，无需 API 路由
  await db.user.create({ data: { name, email } })
  // 可以调用任何服务端能力：revalidatePath、redirect 等
  revalidatePath('/users')
}