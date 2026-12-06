import Image from "next/image";
import { TEAMS, type Group, type Member, type Team } from "./team-data";

/*
  Team dropdowns for the About page. Native <details> elements, so they open
  and close without any client JavaScript and every name stays in the page.
*/

const LINE = "border-t border-[#434347]";

function Plus({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0 transition-transform duration-200 group-open:rotate-45"
    >
      <path d="M12 4v16M4 12h16" stroke="#fff" strokeWidth="1.75" strokeLinecap="square" />
    </svg>
  );
}

function Person({ member }: { member: Member }) {
  const named = Boolean(member.name);
  return (
    <div className="flex items-center gap-3.5">
      {member.photo ? (
        <Image
          src={member.photo}
          alt={member.name ?? ""}
          width={72}
          height={72}
          sizes="72px"
          className="h-[72px] w-[72px] shrink-0 rounded-full object-cover"
        />
      ) : (
        <div className="flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-full border border-dashed border-[#6b6b70] text-[11px] text-[#929297]">
          [Photo]
        </div>
      )}
      <div className="min-w-0">
        <p className={`text-[17px] font-medium tracking-[-0.02em] ${named ? "text-white" : "text-[#929297]"}`}>
          {member.name ?? "[Name]"}
        </p>
        <p className="mt-0.5 text-sm text-[#c9c9ce]">{member.role}</p>
        <p className="mt-0.5 text-xs leading-[1.35] text-[#929297]">{member.program ?? "[Program, Level]"}</p>
      </div>
    </div>
  );
}

function PeopleGrid({ members }: { members: Member[] }) {
  return (
    <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
      {members.map((member, i) => (
        <Person key={`${member.name ?? member.role}-${i}`} member={member} />
      ))}
    </div>
  );
}

function SubGroup({ group }: { group: Group }) {
  return (
    <details className={`group ${LINE}`}>
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
        <span className="text-xl font-medium tracking-[-0.025em] text-[#e6e6ea]">{group.title}</span>
        <Plus size={18} />
      </summary>
      <div className="pb-6 pt-1">
        {group.members.length > 0 ? (
          <PeopleGrid members={group.members} />
        ) : (
          <p className="text-sm text-[#929297]">{group.empty}</p>
        )}
      </div>
    </details>
  );
}

function TeamRow({ team }: { team: Team }) {
  return (
    <details className={`group ${LINE}`} id={team.id}>
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 [&::-webkit-details-marker]:hidden">
        <span className="text-[clamp(1.5rem,3vw,2rem)] font-medium tracking-[-0.03em] text-[#e6e6ea]">
          {team.title}
          <span className="ml-3.5 text-[15px] font-normal tracking-normal text-[#929297]">{team.note}</span>
        </span>
        <Plus size={26} />
      </summary>
      <div className="flex flex-col gap-7 pb-9 pt-1">
        {team.members && team.members.length > 0 && (
          <>
            {team.memberLabel && (
              <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#929297]">{team.memberLabel}</p>
            )}
            <PeopleGrid members={team.members} />
          </>
        )}
        {team.groups && (
          <div>
            {team.groups.map((group) => (
              <SubGroup key={group.title} group={group} />
            ))}
            <div className={LINE} />
          </div>
        )}
        {team.footnote && <p className="text-sm text-[#929297]">{team.footnote}</p>}
      </div>
    </details>
  );
}

export default function TeamDropdowns() {
  return (
    <div>
      {TEAMS.map((team) => (
        <TeamRow key={team.id} team={team} />
      ))}
      <div className={LINE} />
    </div>
  );
}
