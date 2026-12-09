import { Suspense } from "react";
import HomePage from "./home/page";

export default function Home() {
  return (
    <div>
      <main className="my-20 p-5">
        <Suspense fallback={<span class="skeleton skeleton-text text-center">Loading...</span>}>
          <HomePage></HomePage>
        </Suspense>
      </main>
    </div>
  );
}
