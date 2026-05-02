const likes = [
  { label: "\uC790\uC5F0", emoji: "\uD83C\uDF3F" },
  { label: "\uC5EC\uD589", emoji: "\u2708\uFE0F" },
  { label: "\uB0AD\uB9CC", emoji: "\uD83E\uDEE7" },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#fffaf0] px-5 py-10 text-stone-800 sm:px-8 sm:py-14">
      <section className="relative mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-4xl items-center justify-center">
        <div className="absolute left-3 top-8 text-4xl opacity-60 sm:left-10 sm:text-5xl">
          {"\uD83E\uDEE7"}
        </div>
        <div className="absolute right-2 top-24 text-2xl opacity-50 sm:right-16 sm:text-4xl">
          {"\uD83E\uDEE7"}
        </div>
        <div className="absolute bottom-16 left-8 text-3xl opacity-45 sm:bottom-20 sm:left-20">
          {"\uD83E\uDEE7"}
        </div>
        <div className="absolute bottom-8 right-8 text-5xl opacity-40 sm:right-24">
          {"\uD83E\uDEE7"}
        </div>

        <div className="relative w-full rounded-[2.5rem] border border-emerald-100 bg-white/65 px-6 py-10 shadow-[0_24px_80px_rgba(21,128,61,0.14)] backdrop-blur-sm sm:rounded-[3rem] sm:px-10 sm:py-12">
          <div className="absolute -right-5 -top-5 h-24 w-24 rounded-full bg-sky-100/70 blur-sm" />
          <div className="absolute -bottom-6 -left-4 h-28 w-28 rounded-full bg-emerald-100/70 blur-sm" />

          <div className="relative text-center [font-family:var(--font-geist-sans),ui-rounded,'Arial_Rounded_MT_Bold','Apple_SD_Gothic_Neo',sans-serif]">
            <p className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-bold text-emerald-700 shadow-sm">
              <span>{"\uBC14\uB78C\uCC98\uB7FC \uAC00\uBCCD\uAC8C"}</span>
              <span>{"\uD83C\uDF31"}</span>
            </p>

            <h1 className="mt-6 text-5xl font-black text-emerald-950 sm:text-7xl">
              {"\uC774\uB2E4\uC740"}
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-base font-semibold leading-8 text-stone-600 sm:text-lg">
              {
                "\uB9D1\uC740 \uD558\uB298, \uC0B4\uB791\uC774\uB294 \uBC14\uB78C, \uD478\uB978 \uB098\uBB34\uCC98\uB7FC \uD3B8\uC548\uD558\uACE0 \uC0B0\uB73B\uD55C \uD558\uB8E8\uB97C \uC88B\uC544\uD574\uC694."
              }
            </p>

            <div className="mt-9 grid gap-4 sm:grid-cols-3">
              {likes.map((item) => (
                <div
                  key={item.label}
                  className="rounded-[2rem] border border-emerald-100 bg-[#fffffb]/90 px-5 py-6 shadow-[0_12px_30px_rgba(22,101,52,0.08)] transition hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(22,101,52,0.12)]"
                >
                  <p className="text-xs font-bold text-emerald-600">
                    {"\uC88B\uC544\uD558\uB294 \uAC83"}
                  </p>
                  <p className="mt-3 text-2xl font-black text-stone-800">
                    {item.label} <span>{item.emoji}</span>
                  </p>
                </div>
              ))}
            </div>

            <div className="mx-auto mt-9 max-w-md rounded-[2rem] border border-emerald-200 bg-emerald-50/90 px-6 py-5 shadow-inner">
              <p className="text-3xl font-black text-emerald-700 sm:text-4xl">
                {"\uC6A9\uAE30\uB97C \uAC00\uC9C0\uC790!"}
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
