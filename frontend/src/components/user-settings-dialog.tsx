"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useTranslations } from "next-intl";

type UserSettingsDialogProps = {
  children?: React.ReactNode;
};

export const UserSettingsDialog = ({ children }: UserSettingsDialogProps) => {
  const t = useTranslations("user");

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("userSettings")}</DialogTitle>
        </DialogHeader>
        <div>this is settings content</div>
      </DialogContent>
    </Dialog>
  );
};
