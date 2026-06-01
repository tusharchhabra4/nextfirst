"use client";

export default function BackToTop() {
  return (
    <button
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        })
      }
      className="inline-block bg-[#020826] text-white px-6 py-3 rounded-full text-sm font-medium transition hover:bg-[#020826]/90"
    >
      Back to Top
    </button>
  );
}