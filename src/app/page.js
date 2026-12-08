import Banner from "@/components/banner/Banner";
import Friends from "@/components/friends/Friends";
import { Suspense } from "react";

export default function Home() {
  return (
    <div>
      <main className="my-20 p-5">
        <Suspense fallback={<span class="skeleton skeleton-text text-center">Loading...</span>}>
          <Banner></Banner>
        </Suspense>
        <Friends></Friends>
      </main>
    </div>
  );
}
