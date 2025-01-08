import axios from 'axios';

export const mockApi = () => {
  return {
    getTransactions: async () => {
      const url = 'https://677c85f14496848554c6b4bf.mockapi.io/api/v1/users';
      try {
        const result = await axios.get(url);
        return {
          data: result.data,
        };
      } catch (error) {
        console.log('error on getTransactions: ', error);
      }
    },
    getTokenList: async () => {
      const url = 'https://677c85f14496848554c6b4bf.mockapi.io/api/v1/token-list';
      try {
        const result = await axios.get(url);
        return {
          data: result.data,
        };
      } catch (error) {
        console.log('error on getTokenList: ', error);
      }
    },
  };
};
