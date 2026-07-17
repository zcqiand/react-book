'use client'
import { useActionState } from 'react'
import { createUser } from './actions'

export function NewUserForm() {
  const [state, formAction, isPending] = useActionState(
    async (prev: any, formData: FormData) => {
      const result = await createUser(formData)
      return { success: result.ok, message: result.message }
    },
    { success: null, message: '' }
  )
  return (
    <form action={formAction}>
      <input name="name" />
      <button disabled={isPending}>
        {isPending ? '创建中...' : '创建'}
      </button>
      {state.message && <p>{state.message}</p>}
    </form>
  )
}