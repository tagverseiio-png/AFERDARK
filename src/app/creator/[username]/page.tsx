import { Suspense } from "react";
import { CreatorProfileClient } from "@/components/creator/CreatorProfileClient";
import { SkeletonCard } from "@/components/ui/Primitives";

export default async function CreatorProfilePage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  return (
    <Suspense fallback={<SkeletonCard />}>
      <CreatorProfileClient username={username} />
    </Suspense>
  );
}
