export const idlFactory = ({ IDL }) => {
  const User = IDL.Record({
    principal: IDL.Text,
    name: IDL.Opt(IDL.Text),
    createdAt: IDL.Nat64,
    isActive: IDL.Opt(IDL.Bool),
    email: IDL.Opt(IDL.Text),
    updatedAt: IDL.Nat64,
    privateKey: IDL.Opt(IDL.Text),
    telegramId: IDL.Text,
  });
  return IDL.Service({
    checkLogin: IDL.Func([IDL.Text, IDL.Text], [IDL.Bool], []),
    createUser: IDL.Func(
      [IDL.Text, IDL.Text, IDL.Opt(IDL.Text), IDL.Opt(IDL.Text), IDL.Opt(IDL.Text)],
      [IDL.Bool],
      [],
    ),
    deleteUser: IDL.Func([IDL.Text, IDL.Text], [IDL.Bool], []),
    encrypted_symmetric_key: IDL.Func([IDL.Text, IDL.Vec(IDL.Nat8)], [IDL.Text], []),
    getUser: IDL.Func([IDL.Text, IDL.Text], [IDL.Opt(User)], ['query']),
    isUserExist: IDL.Func([IDL.Text], [IDL.Bool], []),
    listUsers: IDL.Func([], [IDL.Vec(IDL.Tuple(IDL.Text, User))], ['query']),
    symmetric_key_public_key: IDL.Func([], [IDL.Text], []),
    updateUser: IDL.Func(
      [IDL.Text, IDL.Opt(IDL.Text), IDL.Opt(IDL.Text), IDL.Opt(IDL.Bool), IDL.Opt(IDL.Text)],
      [IDL.Bool],
      [],
    ),
  });
};
export const init = ({ IDL }) => {
  return [];
};
