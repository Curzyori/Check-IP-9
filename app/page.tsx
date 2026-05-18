import Header from "@/components/Header";
import Footer from "@/components/Footer";
import IPCard from "@/components/IPCard";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1 flex items-center justify-center p-lg md:p-xxl">
        <IPCard />
      </main>
      <Footer />
    </>
  );
}
