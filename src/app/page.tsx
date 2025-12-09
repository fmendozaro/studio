import { Header } from "@/components/header";
import { VideoPlayer } from "@/components/video-player";
import { ShortcutsPanel } from "@/components/shortcuts-panel";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Home() {
  const videoPoster = PlaceHolderImages.find(img => img.id === 'video-poster-1');

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          <div className="md:col-span-2">
            <h1 className="text-3xl md:text-4xl font-black font-headline tracking-tight mb-4">
              Seamless Video Navigation
            </h1>
            <p className="text-muted-foreground mb-8 text-lg">
              This is a demonstration of <span className="font-bold text-primary">FocusFlow</span>. Click the button below the video to activate keyboard controls for the progress bar, then use your arrow keys to seek.
            </p>
            <VideoPlayer
              src="http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
              poster={videoPoster?.imageUrl || "https://picsum.photos/seed/bunny/1280/720"}
            />
          </div>
          <aside className="md:col-span-1">
            <ShortcutsPanel />
          </aside>
        </div>
      </main>
      <footer className="w-full text-center p-6 text-muted-foreground text-sm">
        Built for <span className="font-bold">FocusFlow</span>.
      </footer>
    </div>
  );
}
