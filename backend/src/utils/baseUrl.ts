import env from "../config";

export const urlFrontEnd = !env.isProd
  ? env.DEV_CLIENT_URL
  : env.PROD_CLIENT_URL;
