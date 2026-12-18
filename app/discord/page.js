import { redirect } from "next/navigation";
import { DISCORD_INVITE_URL } from "@/lib/site";

// Old /discord links go straight to the server.
export default function DiscordPage() {
  redirect(DISCORD_INVITE_URL);
}
