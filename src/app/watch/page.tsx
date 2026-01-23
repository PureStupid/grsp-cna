import AppBar from "@/components/appbar";

export default function WatchPage() {
  return (
    <>
      <AppBar />
      <main className="max-w-3xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-4 text-center">Watch</h1>
        <iframe
          className="w-full aspect-video mb-8"
          loading="lazy"
          width="424"
          height="238"
          src="https://www.youtube.com/embed/XWq5kBlakcQ"
          title="[CNA 24/7 LIVE] Breaking news on Asia and award-winning documentaries and shows"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        ></iframe>
      </main>
    </>
  );
}
