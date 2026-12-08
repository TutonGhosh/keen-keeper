import Banner from "@/components/banner/Banner";
import { Suspense } from "react";

export default function Home() {
  return (
    <div>
      <main className="my-20 p-5 text-center">
        <Suspense fallback={<span class="skeleton skeleton-text text-center">Loading...</span>}>
          <Banner></Banner>
        </Suspense>
      </main>
    </div>
  );
}
