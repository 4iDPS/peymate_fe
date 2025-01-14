import * as yup from 'yup';
import Decimal from 'decimal.js';

export const decimalSchema = yup.mixed((input): input is Decimal => input instanceof Decimal);
