export interface Token {
  telegramId: string;
  principal: string;
  jti: string;
  iat: number;
  exp: number;
}
