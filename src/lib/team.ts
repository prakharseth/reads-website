// The READS team, in the order it is shown on Our Members and About Us.
// - photo: file in public/images/team. Leave it out to show the standard avatar.
// - title and bio: shown in the profile pop-up. Without a bio the card has no "Read more".
// - Board Members are listed by name and role only.

export type TeamGroup = "Office Bearers" | "Board Members" | "Management";

export type TeamMember = {
  name: string;
  role: string;
  group: TeamGroup;
  photo?: string;
  title?: string;
  bio?: string[];
};

export const team: TeamMember[] = [
  {
    name: "Rajesh Gupta",
    role: "President",
    group: "Office Bearers",
    photo: "/images/team/rajesh-gupta.jpg",
    title: "President & Founder Member",
    bio: [
      "Rajesh Gupta is a Founder Member and President of the Rural Education and Development Society (READS), an organization dedicated to rural and tribal development since 2005. As the President, he provides strategic leadership, institutional direction, and governance oversight, guiding the organization's vision, long-term priorities, and commitment to inclusive and sustainable development. He plays a pivotal role in strengthening institutional partnerships and fostering collaboration with government agencies, development institutions, funding partners, and other stakeholders to advance community-focused development initiatives.",
      "Under his leadership, READS works across Jashpur, Balrampur, and Surajpur districts of Chhattisgarh, focusing on sustainable livelihoods, tribal development, agriculture and horticulture, watershed and natural resource management, Farmer Producer Organizations (FPOs), and women’s empowerment. He encourages community participation, grassroots institution building, and sustainable approaches that strengthen the capacities of rural households. Through his leadership and long-term commitment to the organization's mission, he strives to expand development opportunities, strengthen institutional effectiveness, and create lasting positive change in the lives of rural and tribal communities.",
    ],
  },
  {
    name: "Manoj Kumar Gupta",
    role: "Secretary",
    group: "Office Bearers",
    photo: "/images/team/manoj-kumar-gupta.jpg",
    title: "Founder Member & Secretary",
    bio: [
      "Manoj Kumar Gupta is a Founder Member and Secretary of the Rural Education and Development Society (READS). In his role as Secretary, he contributes to the organization's administrative coordination, record-keeping, documentation, and communication related to institutional activities. He supports the coordination of meetings, organizational proceedings, and follow-up on key decisions, helping maintain smooth and systematic functioning within the organization.",
      "Through his continued association with READS, he contributes to maintaining coordination between the governing body, staff, and project teams. His role supports the organized execution of institutional responsibilities and development activities, helping READS pursue its mission of serving rural and tribal communities.",
    ],
  },
  {
    name: "Govardhan Hota",
    role: "Treasurer",
    group: "Office Bearers",
    photo: "/images/team/govardhan-hota.jpg",
    title: "Founder Member, Treasurer & Technical Expert",
    bio: [
      "Govardhan Hota is a Founder Member and Treasurer of the Rural Education and Development Society (READS), contributing to the organization's financial oversight, accountability, and administrative functioning. He supports responsible financial management and helps ensure that institutional resources are managed effectively in alignment with the organization's objectives and development priorities.",
      "Beyond his institutional responsibilities, he is a technical expert specializing in watershed development and sustainable agriculture. He has contributed to READS' WADI and watershed initiatives, particularly in soil and water conservation and natural resource management. As an Agriculture Master Trainer, he provides practical training and technical guidance to project staff and farmers, strengthening their technical skills and encouraging the adoption of improved agricultural practices. His combined institutional, technical, and training contributions support effective project implementation and sustainable agricultural development across rural and tribal communities.",
    ],
  },
  {
    name: "Dr. Ravi Singh",
    role: "Member",
    group: "Board Members",
  },
  {
    name: "Miss Arshi Hanfi",
    role: "Member",
    group: "Board Members",
  },
  {
    name: "Mrs. Priya Ali",
    role: "Member",
    group: "Board Members",
  },
  {
    name: "Mr. Rajeshwar Saahu",
    role: "Member",
    group: "Board Members",
  },
  {
    name: "Amit Pandey",
    role: "Accountant & MIS Coordinator",
    group: "Management",
    title: "Accountant & MIS Coordinator",
    bio: [
      "Amit Pandey has been associated with the Rural Education and Development Society (READS) since 2007–08, bringing extensive experience in accounting, financial management, and Management Information System (MIS) operations. His responsibilities include maintaining books of accounts, recording financial transactions, preparing financial statements, compiling project-wise expenditure reports, and managing financial documentation in accordance with organizational requirements.",
      "He holds a Master of Commerce (M.Com) degree and contributes to MIS management, financial data compilation, report preparation, and systematic maintenance of project records. His work supports accurate financial reporting, transparency, accountability, and timely availability of information for project monitoring and organizational decision-making, contributing to the effective financial and administrative functioning of READS.",
    ],
  },
  {
    name: "Vaibhav Kumar Yadav",
    role: "Project Manager",
    group: "Management",
    photo: "/images/team/vaibhav-kumar-yadav.jpg",
    title: "Project Manager | Rural Development & Sustainable Livelihoods",
    bio: [
      "Vaibhav Kumar Yadav is a rural development professional holding a Master of Social Work (MSW) degree from Mahatma Gandhi Kashi Vidyapith (MGKVP) University, Varanasi. He has been associated with the Rural Education and Development Society (READS), Jashpur, since September 2013, bringing over 13 years of experience in project management and community development. He oversees project planning, implementation, monitoring, and stakeholder coordination across Jashpur, Balrampur, and Surajpur districts of Chhattisgarh. His experience spans NABARD-supported TDF/WADI and watershed development projects, sustainable livelihoods, Farmer Producer Organization (FPO) strengthening, SHG promotion, women’s empowerment, and health and nutrition initiatives. He has also managed NABFOUNDATION’s Kuposhan Se Bachav project, promoting nutrition awareness, community health, and kitchen gardens among tribal families.",
      "His professional experience includes working with development partners such as NABARD, NABFOUNDATION, and the Azim Premji Foundation, coordinating with stakeholders, guiding field teams, strengthening community institutions, and supporting effective project implementation. He also gained research experience as a Project Associate at the Centre for Indian Knowledge Systems, IIT Roorkee, under a research project focused on indigenous and local knowledge systems, fintech solutions, and comprehensive tribal development in Chhattisgarh. Committed to inclusive and sustainable development, Vaibhav works to empower tribal communities, strengthen rural livelihoods, promote women's economic participation, and support resilient and self-reliant rural communities across Northern Chhattisgarh.",
    ],
  },
  {
    name: "Satyam Bhardwaj",
    role: "Senior Information Technology Manager and PR Head",
    group: "Management",
  },
  {
    name: "Sevak Ram Bhagat",
    role: "Project Coordinator",
    group: "Management",
    photo: "/images/team/sevak-ram-bhagat.jpg",
    title: "Project Coordinator | TDF/WADI Project",
    bio: [
      "Sevak Ram Bhagat has been working with READS since 2010, supporting the implementation of TDF/WADI projects aimed at improving the livelihoods of tribal and rural farming communities. His work focuses on field coordination, farmer engagement, orchard development, and promoting good agricultural practices to support the long-term sustainability of WADI plantations.",
      "He works closely with farmers and field teams to facilitate project activities, encourage improved horticultural practices, and monitor plantation development. His contribution supports community participation, productive land use, and sustainable livelihood opportunities for tribal families. He is currently working in Jashpur Block, Jashpur District, Chhattisgarh, India.",
    ],
  },
  {
    name: "Kapil Yadav",
    role: "Project Coordinator",
    group: "Management",
    photo: "/images/team/kapil-yadav.jpg",
    title: "Project Coordinator | TDF/WADI Project",
    bio: [
      "Kapil Yadav has been associated with the Rural Education and Development Society (READS) since 2009, contributing to the implementation of TDF/WADI projects focused on tribal development and sustainable livelihoods. He supports field-level project planning, coordination, and monitoring of orchard-based livelihood initiatives, helping tribal farmers adopt horticultural practices and improve the productive use of their land.",
      "His responsibilities include coordinating with farmers, facilitating field activities, supporting plantation management, and monitoring project progress. Through his continued engagement with WADI initiatives, he contributes to strengthening tribal livelihoods, promoting horticulture, and creating sustainable income opportunities for rural households. He is currently working in Pratappur Block, Surajpur District, Chhattisgarh, India.",
    ],
  },
  {
    name: "Bhupdev Netam",
    role: "Project Coordinator",
    group: "Management",
    title: "Project Coordinator | TDF/WADI Project",
    bio: [
      "Bhupdev Netam has been associated with READS since 2010, contributing to the field implementation and coordination of TDF/WADI projects. He supports tribal farmers in developing orchard-based farming systems, improving plantation management, and integrating horticulture into their livelihood strategies.",
      "His responsibilities include coordinating field-level activities, facilitating farmer interactions, supporting technical guidance, and monitoring project progress. Through his work with farming communities, he contributes to strengthening agricultural practices, improving the utilization of available land resources, and promoting sustainable livelihoods among tribal households. He is currently working in Manora Block, Jashpur District, Chhattisgarh, India.",
    ],
  },
];

/** Everyone in one group, in display order. */
export const teamIn = (group: TeamGroup) => team.filter((m) => m.group === group);

/** The groups in display order, with their section address and size. */
export const teamGroups = (["Office Bearers", "Board Members", "Management"] as const).map((group) => ({
  group,
  id: group.toLowerCase().replace(/ /g, "-"),
  count: teamIn(group).length,
}));
