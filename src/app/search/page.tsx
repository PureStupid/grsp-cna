import AppBar from "@/components/appbar";
import SearchUI from "@/components/search/SearchUI";

export default function SearchPage() {
  return (
    <>
      <AppBar />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">You searched for</h1>
        <SearchUI />
      </main>
    </>
  );
}
