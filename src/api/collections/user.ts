import { AxiosInstance } from 'axios';

interface userAPIProps {
  axios: AxiosInstance;
}

export function userAPI({ axios }: userAPIProps) {
  return {
    async getUser({ telegramId, principal }: { telegramId: string; principal: string }) {
      try {
        const response = await axios.get(`/user/${telegramId}/${principal}`);
        console.log(response);
        return response.data;
      } catch (error) {
        console.error(error);
      }
    },
  };
}
