import bcrypt from "bcrypt";
import env from "../config";

// TODO => password hash func
export const hashedPasswordBeforeSaveToDb = async (password: string) => {
  return await bcrypt.hash(password, Number(env.BCRYPT_SALT_ROUNDS));
};

// TODO => validate hashed password with the inputted password
export const validateEncryptedPassword = async (
  plainPassword: string,
  hashedPassword: string,
) => {
  return await bcrypt.compare(plainPassword, hashedPassword);
};
