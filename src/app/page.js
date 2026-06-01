
import MidSection from "./components/commons/midsection1"
import MidSection2 from "./components/commons/midsection2"


export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
     
      <main className="mx-auto flex max-w-7xl flex-1 flex-col gap-10 px-6 py-12 md:px-8">
        <MidSection />
        <MidSection2 />
      </main>
      
    </div>
  )
}
