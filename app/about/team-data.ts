/* Roster for the About page. Edit names and roles here; the page lays out the
   dropdowns from this data. A member with no `photo` or `name` shows a dashed
   placeholder. */

import type { StaticImageData } from "next/image";
import mateo from "../../public/team/MateoBuiles.png";
import delina from "../../public/team/DelinaMekonnen.png";
import sanya from "../../public/team/SanyaKhurana.png";
import marco from "../../public/team/MarcoPuchetti.png";
import shayavan from "../../public/team/ShayavanShridar.png";
import arub from "../../public/team/ArubSyed.png";
import gabriel from "../../public/team/GabrielLonuzzo.png";

export type Member = {
  name?: string;
  role: string;
  program?: string;
  photo?: StaticImageData;
};

export type Group = {
  title: string;
  members: Member[];
  /* Shown when `members` is empty. */
  empty?: string;
};

export type Team = {
  id: string;
  title: string;
  note: string;
  /* Members shown directly inside the team, above its groups. */
  members?: Member[];
  memberLabel?: string;
  groups?: Group[];
  footnote?: string;
};

const vacancy = (role: string): Member => ({ role });
const TBA = "[Members to be added]";

export const TEAMS: Team[] = [
  {
    id: "management",
    title: "Management",
    note: "President, advisors and six teams",
    groups: [
      {
        title: "President",
        members: [{ name: "Mateo Builes", role: "President", program: "Engineering Physics, Level IV", photo: mateo }],
      },
      {
        title: "Technical advisors",
        members: [
          { name: "Shayavan Shridar", role: "Technical Advisor", program: "Engineering Physics, Level V", photo: shayavan },
          { name: "Arub Syed", role: "Technical Advisor", program: "Mechanical Engineering & Management, Level IV", photo: arub },
          { name: "Gabriel Lonuzzo", role: "Technical Advisor", program: "Masters, Biomedical Engineering", photo: gabriel },
        ],
      },
      {
        title: "Finance",
        members: [
          { name: "Delina Mekonnen", role: "VP Finance", program: "Computer Engineering & Management, Level IV", photo: delina },
          vacancy("VP Finance"),
        ],
      },
      {
        title: "Marketing",
        members: [vacancy("VP Marketing"), vacancy("Marketing team member"), vacancy("Marketing team member")],
      },
      {
        title: "Outreach",
        members: [
          { name: "Sanya Khurana", role: "Co-VP Outreach", program: "Engineering Physics & Management, Level IV", photo: sanya },
          { name: "Marco Puchetti", role: "Co-VP Outreach", program: "Mechanical Engineering, Level III", photo: marco },
          vacancy("Outreach team member"),
          vacancy("Outreach team member"),
        ],
      },
      { title: "Communications", members: [vacancy("VP Communications"), vacancy("VP Communications")] },
      { title: "Events", members: [], empty: TBA },
      {
        title: "Project development",
        members: [vacancy("Project Manager"), vacancy("Project Manager"), vacancy("Project Manager")],
      },
    ],
  },
  {
    id: "solaris",
    title: "SOLARIS",
    note: "Active · 4 subteams",
    members: [
      { name: "Tharani Elilvannan", role: "Co-Project Manager", program: "Electrical Engineering, Level III" },
      { name: "Chloe Hoang", role: "Co-Project Manager", program: "Engineering Physics, Level IV" },
      { name: "Parul Hedau", role: "Electrical Design Team Lead", program: "Science, Level IV" },
    ],
    memberLabel: "Project leads",
    groups: ["Mechanical", "Electrical", "Software", "Science"].map((title) => ({
      title,
      members: [],
      empty: "[Subteam lead and members to be added]",
    })),
    footnote: "[Name the fifth subteam.]",
  },
  {
    id: "stellarscope",
    title: "Stellarscope",
    note: "2023–2024",
    members: [
      { name: "Kamyar Lakdashti", role: "Project Manager", program: "Electrical Engineering, Level IV" },
      { name: "Dhavin Tandon", role: "Electrical Engineering Team Lead", program: "Electrical Engineering, Level IV" },
      { name: "Marco Puchetti", role: "Mechanical Engineering Team Lead", program: "Mechanical Engineering, Level III", photo: marco },
    ],
    memberLabel: "Project leads",
  },
  {
    id: "stratogene",
    title: "StratoGene",
    note: "2023–2024",
    members: [],
    footnote: "[Add the StratoGene leads and team members.]",
  },
];
