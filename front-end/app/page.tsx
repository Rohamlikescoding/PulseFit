import { Suspense } from "react";
import { MainView } from "../src/components/views/MainView";
import { HomeSkeleton } from "../src/components/skeletons/HomeSkeleton";

export const metadata = {
  title: "پالس‌فیت | نمای امروز",
  description:
    "ریتم تمرین، جلسهٔ امروز و حجم تمرین‌تان را در یک نگاه ببینید.",
};

export default function HomePage() {
  return (
    <Suspense fallback={<HomeSkeleton />}>
      <MainView />
    </Suspense>
  );
}
