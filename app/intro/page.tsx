const intro =
  "맑은 하늘, 살랑이는 바람, 푸른 나무처럼 편안하고 산뜻한 하루가 최고얌~";

const likes = ["자연", "여행 ✈️", "낭만"];

const links = {
  instagram: "https://www.instagram.com/ede._.75/",
  melon: "https://www.melon.com/album/detail.htm?albumId=11100174",
};

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#203424] px-4 py-8 text-[#233024] sm:px-6 sm:py-10 lg:px-10">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/forest-bg.jpg'), url('/forest-bg.webp')",
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_12%,rgba(247,241,211,0.42),transparent_30%),linear-gradient(115deg,rgba(7,31,16,0.78),rgba(34,74,43,0.4)_45%,rgba(8,22,12,0.84))]" />
      <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#f7f1d8]/20 to-transparent" />

      <section className="relative mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-6xl items-center justify-center">
        <div className="pointer-events-none absolute left-[8%] top-[12%] hidden h-32 w-px rotate-12 bg-[#e8efd8]/45 md:block" />
        <div className="pointer-events-none absolute bottom-[12%] right-[8%] hidden h-24 w-24 rounded-full border border-[#e9f2d8]/35 md:block" />
        <div className="pointer-events-none absolute right-[13%] top-[18%] hidden text-xs tracking-[0.6em] text-[#f7f2df]/60 md:block">
          FOREST
        </div>

        <article className="relative w-full max-w-[46rem] rounded-[1.15rem] border border-[#efe8cf] bg-[#fffdf4] px-5 py-7 shadow-[0_34px_100px_rgba(2,13,5,0.5)] sm:px-8 sm:py-9 lg:px-11 lg:py-10">
          <div className="absolute -left-7 top-28 hidden h-14 w-14 rounded-full border border-[#6f8d5e]/50 sm:block" />
          <div className="absolute -right-5 top-14 h-10 w-10 rounded-full border border-[#9ab184]/55" />
          <div className="absolute bottom-28 right-9 h-px w-24 -rotate-12 bg-[#89a46f]/55" />
          <div className="absolute left-6 top-6 h-2 w-2 rounded-full bg-[#6f8d5e]" />
          <div className="absolute left-10 top-6 h-2 w-2 rounded-full bg-[#bed19e]" />
          <div className="absolute left-14 top-6 h-2 w-2 rounded-full bg-[#e3c67b]" />

          <header className="relative border-b border-[#dbe4c9] pb-6 text-center">
            <p className="text-[0.64rem] font-medium uppercase tracking-[0.5em] text-[#70845e]">
              SUNLIGHT ARCHIVE
            </p>
            <h1 className="mt-4 text-6xl font-bold tracking-tight text-[#24472e] sm:text-7xl lg:text-8xl">
              이다은
            </h1>
            <p className="mx-auto mt-5 max-w-[38rem] text-sm font-light leading-7 text-[#526b48] [line-break:strict] [overflow-wrap:normal] [word-break:keep-all] sm:text-base sm:leading-8">
              {intro}
            </p>
          </header>

          <div className="relative mt-7">
            <div className="absolute -left-3 top-10 z-10 h-20 w-8 rounded-[50%] border border-[#87a86f] border-r-0" />
            <div className="absolute -right-2 bottom-16 z-10 grid gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#5f7f4d]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#9db785]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#d6c177]" />
            </div>

            <div className="relative mx-auto aspect-[4/5] w-full max-w-[34rem] overflow-hidden rounded-[0.8rem] border border-[#d6dec2] bg-[#dfe8cf] shadow-[inset_0_0_0_10px_rgba(255,253,244,0.82)] sm:aspect-[5/6]">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: "url('/profile.jpg')" }}
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,253,244,0.08),rgba(33,71,46,0.18))]" />
              <div className="absolute bottom-4 left-4 rounded-full border border-[#fffdf4]/80 bg-[#fffdf4]/75 px-3 py-1 text-[0.65rem] tracking-[0.22em] text-[#38583b] backdrop-blur-sm">
                DA EUN
              </div>
            </div>
          </div>

          <section className="mt-7 space-y-5 border-y border-[#dbe4c9] py-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <p className="text-[0.62rem] uppercase tracking-[0.32em] text-[#8a9b70]">
                  favorite
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {likes.map((like) => (
                    <span
                      key={like}
                      className="rounded-full border border-[#b9c9a1] px-3 py-1 text-xs text-[#405c3c]"
                    >
                      {like}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[0.62rem] uppercase tracking-[0.32em] text-[#8a9b70]">
                  one word
                </p>
                <p className="mt-2 text-base font-medium leading-7 text-[#2e4a31] [word-break:keep-all]">
                  용기를 가지자
                </p>
              </div>
            </div>

            <div className="grid gap-4 border-t border-[#dbe4c9] pt-5 sm:grid-cols-[8rem_1fr] sm:items-center">
              <a
                href={links.melon}
                target="_blank"
                rel="noopener noreferrer"
                aria-label='신인류의 "희망서" 앨범 멜론 페이지 열기'
                className="group flex aspect-square w-32 items-center justify-center overflow-hidden rounded-[0.65rem] border border-[#cfdaba] bg-[#eef3e6] p-2 shadow-[0_10px_24px_rgba(48,77,49,0.12)]"
              >
                <span
                  aria-hidden="true"
                  className="h-full w-full bg-contain bg-center bg-no-repeat transition duration-500 group-hover:scale-[1.03]"
                  style={{
                    backgroundImage:
                      "url('/album-cover.jpg'), url('/album-cover.png')",
                  }}
                />
              </a>
              <div>
                <p className="text-[0.62rem] uppercase tracking-[0.32em] text-[#8a9b70]">
                  추천 앨범
                </p>
                <p className="mt-2 text-sm font-light leading-6 text-[#334531] [word-break:keep-all]">
                  신인류의 &quot;희망서&quot; 앨범
                  <br />
                  수록곡 전부 너무 좋아요
                </p>
              </div>
            </div>

            <div>
              <p className="text-[0.62rem] uppercase tracking-[0.32em] text-[#8a9b70]">
                instagram
              </p>
              <p className="mt-2 text-sm font-light leading-6 text-[#334531]">
                @ede._.75
              </p>
            </div>
          </section>

          <footer className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <p className="text-[0.62rem] uppercase tracking-[0.36em] text-[#8a9b70]">
              links
            </p>
            <div className="flex gap-2">
              <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#7f9868] px-4 py-2 text-xs tracking-[0.16em] text-[#2f4d31] transition hover:bg-[#ecf2df]"
              >
                GitHub
              </a>
              <a
                href={links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#7f9868] px-4 py-2 text-xs tracking-[0.16em] text-[#2f4d31] transition hover:bg-[#ecf2df]"
              >
                Instagram
              </a>
            </div>
          </footer>
        </article>
      </section>
    </main>
  );
}
