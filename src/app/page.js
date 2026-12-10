import { Suspense } from "react";
import HomePage from "./home/page";
import Footer from '@/components/footer/Footer';

export default function Home() {
  return (
    <div>
      <main className="mt-25 mb-10 p-5">
        <Suspense fallback={<span class="skeleton skeleton-text text-center">Loading...</span>}>
          <HomePage></HomePage>
        </Suspense>
      </main>
    </div>
  );
}
