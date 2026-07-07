import { createUser } from './actions'

export default function NewUserPage() {
  return (
    <form action={createUser}>
      <input name="name" />
      <input name="email" type="email" />
      <button type="submit">创建</button>
    </form>
  )
}