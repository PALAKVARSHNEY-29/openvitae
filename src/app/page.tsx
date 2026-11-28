import { cvRepository } from "@/server/cv-repository";
import { DashboardView } from "@/components/dashboard/DashboardView";

export default async function HomePage() {
  const items = await cvRepository.listCVs();

  return <DashboardView initialItems={items} />;
}
