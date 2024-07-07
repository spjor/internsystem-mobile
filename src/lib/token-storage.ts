export const getAccessToken = () => localStorage.getItem('accessToken');

export const storeAccessToken = (accessToken: string) => localStorage.setItem('accessToken', accessToken);

export const clearAccessToken = () => localStorage.removeItem('accessToken');
