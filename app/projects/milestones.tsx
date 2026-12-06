/*
  Milestone timeline shared by the StratoGene and SOLARIS pages. Same design as
  Stellarscope: name and date above a line, solid dots for milestones reached,
  hollow dots for the ones still ahead, and a ringed end point. `done` is how
  many milestones have been reached, counted from the first.
*/

export type Milestone = { title: string; date: string };

function Check() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" className="block">
      <path d="M3 7.5l2.6 2.6L11 4.5" stroke="#fff" strokeWidth="2" strokeLinecap="square" />
    </svg>
  );
}

export default function Milestones({ items, done }: { items: Milestone[]; done: number }) {
  const n = items.length;
  return (
    <>
      {/* Wide screens: horizontal timeline */}
      <ol
        className="hidden list-none md:grid"
        style={{ gridTemplateColumns: `repeat(${n - 1}, minmax(0, 1fr)) 140px` }}
      >
        {items.map((m, i) => {
          const last = i === n - 1;
          const reached = i < done;
          return (
            <li key={m.title} className="flex flex-col gap-6">
              <div className="flex-1">
                <p
                  className={`leading-[1.2] tracking-[-0.03em] ${
                    last ? "text-right text-2xl font-semibold" : "pr-5 text-xl font-medium"
                  } ${reached || last ? "text-[#111]" : "text-[#4a4a4f]"}`}
                >
                  {m.title}
                </p>
                <p
                  className={`mt-2 text-[15px] ${
                    last ? `text-right font-medium ${reached ? "text-[#111]" : "text-[#6b6b70]"}` : "pr-5 text-[#6b6b70]"
                  }`}
                >
                  {m.date}
                </p>
              </div>
              <div
                className="relative h-0.5"
                style={{
                  background: last ? "transparent" : reached ? "#111" : "#a0a0a6",
                  marginRight: i === n - 2 ? "-140px" : 0,
                }}
              >
                {last ? (
                  <span
                    className={`absolute -top-[11px] right-0 flex h-6 w-6 items-center justify-center rounded-full ${
                      reached ? "bg-[#111]" : "border-2 border-[#111] bg-white"
                    }`}
                    style={reached ? { boxShadow: "0 0 0 6px rgba(17,17,17,0.14)" } : undefined}
                  >
                    {reached && <Check />}
                  </span>
                ) : (
                  <span
                    className={`absolute -top-1.5 left-0 h-3.5 w-3.5 rounded-full ${
                      reached ? "bg-[#111]" : "border-2 border-[#111] bg-white"
                    }`}
                  />
                )}
              </div>
            </li>
          );
        })}
      </ol>

      {/* Small screens: vertical timeline */}
      <ol className="m-0 flex list-none flex-col gap-6 border-l-2 border-[#111] p-0 pl-6 md:hidden">
        {items.map((m, i) => {
          const last = i === n - 1;
          const reached = i < done;
          return (
            <li key={m.title} className="relative">
              <span
                className={`absolute top-1 rounded-full ${reached ? "bg-[#111]" : "border-2 border-[#111] bg-white"} ${
                  last
                    ? "-left-[38px] flex h-6 w-6 items-center justify-center"
                    : "-left-[31px] h-3.5 w-3.5"
                }`}
              >
                {last && reached && <Check />}
              </span>
              <p className={`tracking-[-0.03em] ${last ? "text-2xl font-semibold" : "text-xl font-medium"}`}>
                {m.title}
              </p>
              <p className="mt-1 text-[15px] text-[#6b6b70]">{m.date}</p>
            </li>
          );
        })}
      </ol>
    </>
  );
}
