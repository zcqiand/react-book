export const adminClientsCreateClient = (
  createOAuthClientRequest: CreateOAuthClientRequest,
  options?: AxiosRequestConfig,
): Promise<AxiosResponse<OAuthClient>> => {
  return axios.post(`/api/v1/admin/clients`, createOAuthClientRequest, options);
};