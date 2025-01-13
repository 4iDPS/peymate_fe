import * as yup from 'yup';

const prohibitedCharacters = /^[^|\":<>[\]{}`\\';@&%$~!^]*$/;

export const noSpecialCharactersTextSchema = yup
  .string()
  .matches(prohibitedCharacters, 'No symbol characters are allowed')
  .trim();

export const textSchema = yup.string();
