import { Navbar } from "@/components/ui/navbar";
import { Footer } from "@/components/ui/footer";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* Global Glowing Background Effect - Adaptive for Dark/Light */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden mix-blend-screen dark:mix-blend-normal opacity-60 dark:opacity-30">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-500/30 blur-[120px] animate-pulse" />
        <div className="absolute top-[20%] right-[-5%] w-[30%] h-[30%] rounded-full bg-purple-500/30 blur-[100px] animate-pulse delay-1000" />
        <div className="absolute bottom-[-10%] left-[20%] w-[50%] h-[50%] rounded-full bg-cyan-500/20 blur-[140px]" />
      </div>

      <Navbar />
      <main className="flex-1 relative z-10 pt-16">
        {children}
      </main>
      <Footer />
    </>
  );
}
