function useActionState<State>(
  action: (prevState: State, formData: FormData) => Promise<State>,
  initialState: State,
  permalink?: string
): [state: State, formAction: (formData: FormData) => void, isPending: boolean];