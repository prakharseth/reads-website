// Awards & recognition, taken from readsorg.com/awards and the India Pride Award post.
// Each entry states only what the certificate, coverage or post itself shows.
export type Award = {
  slug: string;
  year: string;
  date: string;
  title: string;
  by: string;
  place: string;
  category: string;
  d: string;
  source?: string;
  photos: { src: string; alt: string; caption: string; contain?: boolean }[];
};

export const awards: Award[] = [
  {
    slug: "india-pride-award-2025",
    year: "2025",
    date: "November 2025",
    title: "India Pride Award 2025 (Season 5)",
    by: "Presented by Dainik Bhaskar",
    place: "National",
    category: "Agriculture & Horticulture",
    d: "READS was honoured with the India Pride Award 2025 (Season 5), presented by Dainik Bhaskar, for its work in agriculture and horticulture. The award was handed over by Agriculture Minister Shivraj Singh Chouhan and received by Rajesh Gupta, President of READS, for the organisation's efforts in strengthening farming practices and supporting farming communities in Jashpur.",
    source: "https://www.readsorg.com/post/reads-receives-india-pride-award-2025-for-outstanding-work-in-agriculture-and-horticulture",
    photos: [
      { src: "/images/awards/india-pride-2025-ceremony.jpg", alt: "Rajesh Gupta, President of READS, receiving the India Pride Award 2025 on stage", caption: "Award ceremony, India Pride Awards 2025" },
      { src: "/images/awards/india-pride-2025-2.jpg", alt: "The India Pride Award plaque being handed over to READS on stage", caption: "Receiving the award plaque" },
      { src: "/images/awards/india-pride-2025-plaque.jpg", alt: "Dainik Bhaskar India Pride Awards 2025 (Season 5) plaque awarded to Rajesh Gupta, President, READS Jashpur", caption: "The award plaque" },
    ],
  },
  {
    slug: "sant-ishwar-vishisht-seva-samman-2023",
    year: "2023",
    date: "2 October 2023",
    title: "Sant Ishwar Vishisht Seva Samman 2023",
    by: "Sant Ishwar Samman Samiti",
    place: "New Delhi",
    category: "Janjati Kshetra (Tribal Areas)",
    d: "Rural Education and Development Society was honoured with the Sant Ishwar Vishisht Seva Samman for outstanding social service in 2023, in the Janjati Kshetra (tribal areas) category. The ceremony in New Delhi was covered by Jansatta and Dainik Jagran.",
    photos: [
      { src: "/images/awards/sant-ishwar-2023-ceremony.jpg", alt: "READS representatives receiving the Sant Ishwar Samman on stage", caption: "Receiving the Samman, New Delhi" },
      { src: "/images/awards/sant-ishwar-2023-certificate.jpg", alt: "Framed Sant Ishwar Vishisht Seva Samman 2023 certificate for Rural Education and Development Society", caption: "The Samman certificate", contain: true },
      { src: "/images/awards/sant-ishwar-2023-gathering-1.jpg", alt: "Awardees seated together in a hall with national flags", caption: "Awardees' gathering" },
      { src: "/images/awards/sant-ishwar-2023-gathering-2.jpg", alt: "A group photograph of awardees in a hall with national flags", caption: "Awardees' group photograph" },
    ],
  },
  {
    slug: "independence-day-2023-jashpur",
    year: "2023",
    date: "15 August 2023",
    title: "Prashasti Patra – District Independence Day Celebration",
    by: "District Administration, Jashpur",
    place: "Jashpur, Chhattisgarh",
    category: "Horticulture",
    d: "At the district-level Independence Day main celebration 2023 in Jashpur, READS received a Prashasti Patra (certificate of appreciation) from the Collector, Jashpur, for excellent work in the planting of horticulture crops.",
    photos: [
      { src: "/images/awards/independence-day-2023-stage.jpg", alt: "Recipients holding certificates on stage at the Independence Day celebration in Jashpur", caption: "Recipients on stage, Jashpur" },
      { src: "/images/awards/independence-day-2023-certificate.jpg", alt: "Prashasti Patra certificate from the district Independence Day celebration, Jashpur, 15 August 2023", caption: "The Prashasti Patra", contain: true },
    ],
  },
];

/** Newspaper coverage of the awards. */
export const awardCoverage = [
  { src: "/images/awards/sant-ishwar-2023-jansatta.jpg", alt: "Jansatta newspaper report on the Sant Ishwar Samman 2023 ceremony", caption: "Jansatta, New Delhi, 2 October 2023 — Sant Ishwar Samman" },
  { src: "/images/awards/sant-ishwar-2023-jagran.jpg", alt: "Dainik Jagran newspaper report on the Sant Ishwar Samman 2023 ceremony", caption: "Dainik Jagran, New Delhi — Sant Ishwar Samman" },
];
