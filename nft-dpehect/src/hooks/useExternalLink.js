import { useRouter } from "next/router";

export const useExternalLink = () => {
  const router = useRouter();

  const toDiscord = () => {
    router.push("https://discord.gg/2BDzCvSTVc");
  };

  const toGitHub = () => {
    router.push("https://github.com/Dpehect/nfthost");
  };

  const toTiktok = () => {
    router.push("https://www.tiktok.com/@dpehectofficial");
  };

  return {
    toDiscord,
    toGitHub,
    toTiktok,
  };
};
