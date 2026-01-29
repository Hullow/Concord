import { AvatarStatus } from "@/components/avatar-status";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Label } from "@/components/ui/typography";
import {
  IconChevronDown,
  IconHeadphones,
  IconHeadphonesOff,
  IconMicrophone,
  IconMicrophoneOff,
  IconPhoneEnd,
  IconSettings,
} from "@tabler/icons-react";
import { useTranslations } from "next-intl";

type UserControlPanelProps = {
  isMicrophoneMuted: boolean;
  isHeadphonesMuted: boolean;
  isInVoiceChannel: boolean;
};

export const UserControlPanel = ({
  isMicrophoneMuted,
  isHeadphonesMuted,
  isInVoiceChannel,
}: UserControlPanelProps) => {
  const t = useTranslations("userControlPanel");

  return (
    <div>
      {isInVoiceChannel && (
        <div className="flex flex-row items-center justify-between gap-2">
          <Label.Sm>{t("voiceConnected")}</Label.Sm>

          <Button variant="ghost" size="icon-sm">
            <IconPhoneEnd />
          </Button>
        </div>
      )}

      <div className="flex items-center justify-between gap-2">
        <AvatarStatus
          username="John Doe"
          status="online"
          avatar="https://github.com/shadcn.png"
        />

        <div className="flex items-center gap-2">
          <ButtonGroup hoverAll>
            <Button variant="ghost" size="icon-sm">
              {isMicrophoneMuted ? <IconMicrophoneOff /> : <IconMicrophone />}
            </Button>
            <Button variant="ghost" size="icon-sm" className="w-4">
              <IconChevronDown />
            </Button>
          </ButtonGroup>
          <ButtonGroup hoverAll>
            <Button variant="ghost" size="icon-sm">
              {isHeadphonesMuted ? <IconHeadphonesOff /> : <IconHeadphones />}
            </Button>
            <Button variant="ghost" size="icon-sm" className="w-4">
              <IconChevronDown />
            </Button>
          </ButtonGroup>
          <Button variant="ghost" size="icon-sm">
            <IconSettings />
          </Button>
        </div>
      </div>
    </div>
  );
};
