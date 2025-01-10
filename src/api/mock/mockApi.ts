// import axios from 'axios';

export const mockApi = () => {
  return {
    getTransactions: async () => {
      // const url = 'https://677c85f14496848554c6b4bf.mockapi.io/api/v1/users';
      return {
        data: [
          {
            createdAt: '2025-01-06T13:03:32.578Z',
            name: 'Santos Douglas',
            avatar:
              'https://media.istockphoto.com/id/1410538853/photo/young-man-in-the-public-park.jpg?s=612x612&w=0&k=20&c=EtRJGnNOFPJ2HniBSLWKzsL9Xf7GHinHd5y2Tx3da0E=',
            date: '2025/01/06 03:12:33 PM',
            address: '7654mn23456lknAks345661',
            isReceived: false,
            amount: 0.0001,
            token: 'BTC',
            id: '1',
          },
          {
            createdAt: '2025-01-06T22:33:48.406Z',
            name: 'Hannah Cremin',
            avatar:
              'https://t3.ftcdn.net/jpg/03/67/46/48/360_F_367464887_f0w1JrL8PddfuH3P2jSPlIGjKU2BI0rn.jpg',
            date: '2024/12/24 09:25:04 AM',
            address: '12jk34j54jhbv1232jh4345109u',
            isReceived: false,
            amount: 203,
            token: 'TON',
            id: '2',
          },
          {
            createdAt: '2025-01-06T11:11:16.862Z',
            name: 'Roosevelt Nolan V',
            avatar:
              'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2VQ4wu_V9_MirrwEI74HqlO1GAQRThtvrog&s',
            date: '2024/09/29 01:45:32 PM',
            address: '9807af1234kj34586ats12314',
            isReceived: true,
            amount: 3150,
            token: 'USDC',
            id: '3',
          },
          {
            createdAt: '2025-01-06T16:13:11.741Z',
            name: 'Sheila Renner',
            avatar:
              'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_HFQbK0SjP6lVSn7FUknx5MVcXFb5GOW0sA&s',
            date: '2024/06/01 12:49:02 AM',
            address: '87sder12334-0i798as12563as',
            isReceived: false,
            amount: 213,
            token: 'TON',
            id: '4',
          },
          {
            createdAt: '2025-01-06T12:18:38.135Z',
            name: 'Eugene King',
            avatar:
              'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQB3VlIHqJmoDG-I8ml40GACuxG2dn671rKfw&s',
            date: '2024/04/17 04:51:27 PM',
            address: '3489a8srkljr123s-0dfsg',
            isReceived: true,
            amount: 4679,
            token: 'USDC',
            id: '5',
          },
          {
            createdAt: '2025-01-06T11:13:25.951Z',
            name: 'Lynn Jerde',
            avatar:
              'https://img.freepik.com/free-photo/self-portrait-beautiful-chinese-girl_1262-18293.jpg?semt=ais_hybrid',
            date: '2024/01/23 06:29:52 PM',
            address: '12356k7nkljn127665sad12k4j',
            isReceived: false,
            amount: 1,
            token: 'ETH',
            id: '6',
          },
          {
            createdAt: '2025-01-06T16:00:45.635Z',
            name: 'Wesley Runolfsdottir',
            avatar:
              'https://media.istockphoto.com/id/1682296067/photo/happy-studio-portrait-or-professional-man-real-estate-agent-or-asian-businessman-smile-for.jpg?s=612x612&w=0&k=20&c=9zbG2-9fl741fbTWw5fNgcEEe4ll-JegrGlQQ6m54rg=',
            date: '2023/11/24 11:13:25 AM',
            address: '0987123jhg34ghhgca123',
            isReceived: true,
            amount: 2,
            token: 'ETH',
            id: '7',
          },
        ],
      };
    },
    getTokenList: async () => {
      // const url = 'https://677c85f14496848554c6b4bf.mockapi.io/api/v1/token-list';
      return {
        data: [
          {
            tokenCode: 'TON',
            balance: 100,
            tokenName: 'Toncoin',
            balanceInUSD: 300,
            icon: 'https://pbs.twimg.com/profile_images/1602985148219260928/VC-Mraev_400x400.jpg',
            id: '1',
          },
          {
            tokenCode: 'USDC',
            balance: 100,
            tokenName: 'USDC',
            balanceInUSD: 100,
            icon: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbBMfDxr1PrxlKVnOBktTGlNgXSVYUT0LB7Q&s',
            id: '2',
          },
          {
            tokenCode: 'BTC',
            balance: 10,
            tokenName: 'Bitcoin',
            balanceInUSD: 500000,
            icon: 'https://thumbs.dreamstime.com/b/white-bitcoin-sign-icon-black-background-crypto-currency-symbol-vector-illustration-102991544.jpg',
            id: '3',
          },
        ],
      };
    },
  };
};
