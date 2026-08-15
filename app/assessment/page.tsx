import AssessmentForm from "@/components/assessment/AssessmentForm";
import Navbar from "@/components/layout/Navbar";

export default function AssessmentPage() {
  return (
    <main className="min-h-screen px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      <Navbar />
      <div className="pointer-events-none fixed inset-0 bg-grid opacity-40" />

      <div className="pointer-events-none fixed right-[15%] top-20 h-72 w-72 rounded-full bg-primary/10 blur-[120px]" />

      <div className="pointer-events-none fixed bottom-10 left-[10%] h-64 w-64 rounded-full bg-violet-500/5 blur-[100px]" />

      <div className="relative">
        <AssessmentForm />
      </div>
    </main>
  );
}
