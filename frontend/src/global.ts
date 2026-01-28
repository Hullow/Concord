import auth from "@/i18n/messages/en/auth.json";
import common from "@/i18n/messages/en/common.json";
import demo from "@/i18n/messages/en/demo.json";
import server from "@/i18n/messages/en/server.json";

declare module "next-intl" {
  interface AppConfig {
    Messages: {
      demo: typeof demo;
      auth: typeof auth;
      common: typeof common;
      server: typeof server;
    };
  }
}
	