import MemberPage from "@/components/MemberPage";
import { minjiData } from "@/data/members";

export default function MinjiPage() {
  return <MemberPage member={minjiData} />;
}