const submit = useMutation({
  mutationFn: (id: string) =>
    receiptsActFlowReceiving({ ids: [id], action: "submit", operator: "current-user" }),
  onSuccess: () => queryClient.invalidateQueries({ queryKey: ["receipts"] }),
});