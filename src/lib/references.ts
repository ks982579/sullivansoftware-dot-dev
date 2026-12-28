export interface Reference {
  /** APA form, "Family, I.". An organisation is a single name without a comma. */
  authors: string[];
  /** Only for 21 or more authors: APA 7 lists the first 19, then the last. */
  finalAuthor?: string;
  /** Year, or "Year, Month Day" for a web page. */
  date: string;
  title: string;
  /** Journal name. Leave out for a web page published by its own author. */
  container?: string;
  volume?: string;
  issue?: string;
  pages?: string;
  note?: string;
  url: string;
}

const NO_DATE = "n.d.";

const catalogue = {
  acasAdjustments: {
    authors: ["Acas"],
    date: `${NO_DATE}-a`,
    title: "Adjustments for neurodiversity",
    url: "https://www.acas.org.uk/reasonable-adjustments/adjustments-for-neurodiversity",
  },
  acasNeuroinclusive: {
    authors: ["Acas"],
    date: `${NO_DATE}-b`,
    title: "Making your organisation neuroinclusive",
    url: "https://www.acas.org.uk/neurodiversity-at-work/making-your-organisation-neuroinclusive",
  },
  acasUnderstanding: {
    authors: ["Acas"],
    date: `${NO_DATE}-c`,
    title: "Understanding neurodiversity",
    url: "https://www.acas.org.uk/neurodiversity-at-work",
  },
  bai2019: {
    authors: ["Bai, D.", "Yip, B. H. K.", "Windham, G. C.", "Sourander, A.", "Francis, R.", "Yoffe, R.", "Glasson, E.", "Mahjani, B.", "Suominen, A.", "Leonard, H.", "Gissler, M.", "Buxbaum, J. D.", "Wong, K.", "Schendel, D.", "Kodesh, A.", "Breshnahan, M.", "Levine, S. Z.", "Parner, E. T.", "Hansen, S. N."],
    finalAuthor: "Sandin, S.",
    date: "2019",
    title: "Association of genetic and environmental factors with autism in a 5-country cohort",
    container: "JAMA Psychiatry",
    volume: "76",
    issue: "10",
    pages: "1035–1043",
    url: "https://doi.org/10.1001/jamapsychiatry.2019.1411",
  },
  botha2024: {
    authors: ["Botha, M.", "Chapman, R.", "Giwa Onaiwu, M.", "Kapp, S. K.", "Stannard Ashley, A.", "Walker, N."],
    date: "2024",
    title: "The neurodiversity concept was developed collectively: An overdue correction on the origins of neurodiversity theory",
    container: "Autism",
    volume: "28",
    issue: "6",
    pages: "1591–1594",
    url: "https://doi.org/10.1177/13623613241237871",
  },
  boyd2026: {
    authors: ["Boyd, C.", "Wrigley, M.", "Mulligan, A.", "Adamis, D.", "Kirley, A.", "Dudley, J.", "Liddy, N.", "Bramham, J."],
    date: "2026",
    title: "An evaluation of the efficacy and acceptability of the National Clinical Programme for ADHD in adults in Ireland",
    container: "Irish Journal of Psychological Medicine",
    note: "Advance online publication.",
    url: "https://doi.org/10.1017/ipm.2025.10151",
  },
  crompton2020: {
    authors: ["Crompton, C. J.", "Ropar, D.", "Evans-Williams, C. V. M.", "Flynn, E. G.", "Fletcher-Watson, S."],
    date: "2020",
    title: "Autistic peer-to-peer information transfer is highly effective",
    container: "Autism",
    volume: "24",
    issue: "7",
    pages: "1704–1712",
    url: "https://doi.org/10.1177/1362361320919286",
  },
  diBlasio2019: {
    authors: ["Di Blasio, S.", "Shtrepi, L.", "Puglisi, G. E.", "Astolfi, A."],
    date: "2019",
    title: "A cross-sectional survey on the impact of irrelevant speech noise on annoyance, mental health and well-being, performance and occupants’ behavior in shared and open-plan offices",
    container: "International Journal of Environmental Research and Public Health",
    volume: "16",
    issue: "2",
    pages: "Article 280",
    url: "https://doi.org/10.3390/ijerph16020280",
  },
  faraone2019: {
    authors: ["Faraone, S. V.", "Larsson, H."],
    date: "2019",
    title: "Genetics of attention deficit hyperactivity disorder",
    container: "Molecular Psychiatry",
    volume: "24",
    issue: "4",
    pages: "562–575",
    url: "https://doi.org/10.1038/s41380-018-0070-0",
  },
  faraone2021: {
    authors: ["Faraone, S. V.", "Banaschewski, T.", "Coghill, D.", "Zheng, Y.", "Biederman, J.", "Bellgrove, M. A.", "Newcorn, J. H.", "Gignac, M.", "Al Saud, N. M.", "Manor, I.", "Rohde, L. A.", "Yang, L.", "Cortese, S.", "Almagor, D.", "Stein, M. A.", "Albatti, T. H.", "Aljoudi, H. F.", "Alqahtani, M. M. J.", "Asherson, P."],
    finalAuthor: "Wang, Y.",
    date: "2021",
    title: "The World Federation of ADHD international consensus statement: 208 evidence-based conclusions about the disorder",
    container: "Neuroscience & Biobehavioral Reviews",
    volume: "128",
    pages: "789–818",
    url: "https://doi.org/10.1016/j.neubiorev.2021.01.022",
  },
  hargitai2025: {
    authors: ["Hargitai, L. D.", "Laan, E. L. M.", "Schippers, L. M.", "Livingston, L. A.", "Fairchild, G.", "Shah, P.", "Hoogman, M."],
    date: "2025",
    title: "The role of psychological strengths in positive life outcomes in adults with ADHD",
    container: "Psychological Medicine",
    volume: "55",
    pages: "Article e278",
    url: "https://doi.org/10.1017/S0033291725101232",
  },
  hull2017: {
    authors: ["Hull, L.", "Petrides, K. V.", "Allison, C.", "Smith, P.", "Baron-Cohen, S.", "Lai, M.-C.", "Mandy, W."],
    date: "2017",
    title: "“Putting on my best normal”: Social camouflaging in adults with autism spectrum conditions",
    container: "Journal of Autism and Developmental Disorders",
    volume: "47",
    issue: "8",
    pages: "2519–2534",
    url: "https://doi.org/10.1007/s10803-017-3166-5",
  },
  ihrec: {
    authors: ["Irish Human Rights and Equality Commission"],
    date: NO_DATE,
    title: "Disability and work",
    url: "https://www.ihrec.ie/your-rights/disability/work",
  },
  kenny2016: {
    authors: ["Kenny, L.", "Hattersley, C.", "Molins, B.", "Buckley, C.", "Povey, C.", "Pellicano, E."],
    date: "2016",
    title: "Which terms should be used to describe autism? Perspectives from the UK autism community",
    container: "Autism",
    volume: "20",
    issue: "4",
    pages: "442–462",
    url: "https://doi.org/10.1177/1362361315588200",
  },
  koldas2025: {
    authors: ["Koldas, M.", "Dounavi, K.", "MacCarthaigh, M.", "Dillenburger, K."],
    date: "2025",
    title: "Facilitators and barriers to employment of neurodivergent individuals: A systematic literature review of employee and employer experiences",
    container: "Journal of Autism and Developmental Disorders",
    note: "Advance online publication.",
    url: "https://doi.org/10.1007/s10803-025-07139-6",
  },
  lai2019: {
    authors: ["Lai, M.-C.", "Kassee, C.", "Besney, R.", "Bonato, S.", "Hull, L.", "Mandy, W.", "Szatmari, P.", "Ameis, S. H."],
    date: "2019",
    title: "Prevalence of co-occurring mental health diagnoses in the autism population: A systematic review and meta-analysis",
    container: "The Lancet Psychiatry",
    volume: "6",
    issue: "10",
    pages: "819–829",
    url: "https://doi.org/10.1016/S2215-0366(19)30289-5",
  },
  loomes2017: {
    authors: ["Loomes, R.", "Hull, L.", "Mandy, W. P. L."],
    date: "2017",
    title: "What is the male-to-female ratio in autism spectrum disorder? A systematic review and meta-analysis",
    container: "Journal of the American Academy of Child & Adolescent Psychiatry",
    volume: "56",
    issue: "6",
    pages: "466–474",
    url: "https://doi.org/10.1016/j.jaac.2017.03.013",
  },
  mortazavi2026: {
    authors: ["Mortazavi, M.", "Guevara, J.", "Diaz, J.", "Tran, S.", "Ziaei Jam, H.", "Reeves, C.", "Batalov, S.", "Jepsen, K.", "Bainbridge, M.", "Besterman, A. D.", "Gymrek, M.", "Palmer, A. A.", "Sebat, J."],
    date: "2026",
    title: "Long-read genome sequencing improves detection and functional interpretation of structural and repeat variants in autism",
    container: "Cell Genomics",
    volume: "6",
    issue: "5",
    pages: "Article 101186",
    url: "https://doi.org/10.1016/j.xgen.2026.101186",
  },
  natividadAvila2026: {
    authors: ["Natividad Avila, M.", "Jung, S.", "Satterstrom, F. K.", "Fu, J. M.", "Levy, T.", "Sloofman, L. G.", "Klei, L.", "Pichardo, T.", "Marquez, D.", "Stevens, C. R.", "Cusick, C. M.", "Ames, J. L.", "Campos, G. S.", "Cerros, H.", "Chaskel, R.", "Costa, C. I. S.", "Cuccaro, M. L.", "Lopez, A. d. P.", "Fernandez, M."],
    finalAuthor: "Buxbaum, J. D.",
    date: "2026",
    title: "Deleterious coding variation associated with autism is shared across ancestries",
    container: "Nature Medicine",
    volume: "32",
    issue: "4",
    pages: "1519–1529",
    url: "https://doi.org/10.1038/s41591-026-04228-6",
  },
  nimh: {
    authors: ["National Institute of Mental Health"],
    date: NO_DATE,
    title: "Attention-deficit/hyperactivity disorder (ADHD)",
    url: "https://www.nimh.nih.gov/health/topics/attention-deficit-hyperactivity-disorder-adhd",
  },
  petty2023: {
    authors: ["Petty, S.", "Tunstall, L.", "Richardson, H.", "Eccles, N."],
    date: "2023",
    title: "Workplace adjustments for autistic employees: What is ‘reasonable’?",
    container: "Journal of Autism and Developmental Disorders",
    volume: "53",
    issue: "1",
    pages: "236–244",
    url: "https://doi.org/10.1007/s10803-021-05413-x",
  },
  prykeHobbes2023: {
    authors: ["Pryke-Hobbes, A.", "Davies, J.", "Heasman, B.", "Livesey, A.", "Walker, A.", "Pellicano, E.", "Remington, A."],
    date: "2023",
    title: "The workplace masking experiences of autistic, non-autistic neurodivergent and neurotypical adults in the UK",
    container: "PLOS ONE",
    volume: "18",
    issue: "9",
    pages: "Article e0290001",
    url: "https://doi.org/10.1371/journal.pone.0290001",
  },
  raymaker2020: {
    authors: ["Raymaker, D. M.", "Teo, A. R.", "Steckler, N. A.", "Lentz, B.", "Scharer, M.", "Delos Santos, A.", "Kapp, S. K.", "Hunter, M.", "Joyce, A.", "Nicolaidis, C."],
    date: "2020",
    title: "“Having all of your internal resources exhausted beyond measure and being left with no clean-up crew”: Defining autistic burnout",
    container: "Autism in Adulthood",
    volume: "2",
    issue: "2",
    pages: "132–143",
    url: "https://doi.org/10.1089/aut.2019.0079",
  },
  song2021: {
    authors: ["Song, P.", "Zha, M.", "Yang, Q.", "Zhang, Y.", "Li, X.", "Rudan, I."],
    date: "2021",
    title: "The prevalence of adult attention-deficit hyperactivity disorder: A global systematic review and meta-analysis",
    container: "Journal of Global Health",
    volume: "11",
    pages: "Article 04009",
    url: "https://doi.org/10.7189/jogh.11.04009",
  },
  tick2016: {
    authors: ["Tick, B.", "Bolton, P.", "Happé, F.", "Rutter, M.", "Rijsdijk, F."],
    date: "2016",
    title: "Heritability of autism spectrum disorders: A meta-analysis of twin studies",
    container: "Journal of Child Psychology and Psychiatry",
    volume: "57",
    issue: "5",
    pages: "585–595",
    url: "https://doi.org/10.1111/jcpp.12499",
  },
  tomczak2022: {
    authors: ["Tomczak, M. T.", "Mpofu, E.", "Hutson, N."],
    date: "2022",
    title: "Remote work support needs of employees with autism spectrum disorder in Poland: Perspectives of individuals with autism and their coworkers",
    container: "International Journal of Environmental Research and Public Health",
    volume: "19",
    issue: "17",
    pages: "Article 10982",
    url: "https://doi.org/10.3390/ijerph191710982",
  },
  who2025: {
    authors: ["World Health Organization"],
    date: "2025, September 17",
    title: "Autism",
    url: "https://www.who.int/news-room/fact-sheets/detail/autism-spectrum-disorders",
  },
  zeidan2022: {
    authors: ["Zeidan, J.", "Fombonne, E.", "Scorah, J.", "Ibrahim, A.", "Durkin, M. S.", "Saxena, S.", "Yusuf, A.", "Shih, A.", "Elsabbagh, M."],
    date: "2022",
    title: "Global prevalence of autism: A systematic review update",
    container: "Autism Research",
    volume: "15",
    issue: "5",
    pages: "778–790",
    url: "https://doi.org/10.1002/aur.2696",
  },
  zhang2025: {
    authors: ["Zhang, X.", "Grove, J.", "Gu, Y.", "Buus, C. K.", "Nielsen, L. K.", "Neufeld, S. A. S.", "Koko, M.", "Malawsky, D. S.", "Wade, E. M.", "Verhoef, E.", "Gui, A.", "Hegemann, L.", "APEX Consortium", "iPSYCH Autism Consortium", "PGC-PTSD Consortium", "Geschwind, D. H.", "Wray, N. R.", "Havdahl, A.", "Ronald, A."],
    finalAuthor: "Warrier, V.",
    date: "2025",
    title: "Polygenic and developmental profiles of autism differ by age at diagnosis",
    container: "Nature",
    volume: "646",
    issue: "8087",
    pages: "1146–1155",
    url: "https://doi.org/10.1038/s41586-025-09542-6",
  },
} satisfies Record<string, Reference>;

export const references: Readonly<Record<string, Reference>> = catalogue;

export const getReference = (id: string): Reference => {
  const reference = references[id];
  if (!reference) throw new Error(`Unknown reference: ${id}`);
  return reference;
};

const familyName = (author: string): string => author.split(",")[0];

/** Author list as APA 7 prints it in a reference entry. */
export const formatAuthors = ({ authors, finalAuthor }: Reference): string => {
  if (finalAuthor) return `${authors.join(", ")}, . . . ${finalAuthor}`;
  if (authors.length === 1) return authors[0];
  return `${authors.slice(0, -1).join(", ")}, & ${authors[authors.length - 1]}`;
};

/** Citation inside a sentence, such as "Hull et al. (2017)". */
export const narrativeCitation = (reference: Reference): string => {
  const names = reference.authors.map(familyName);
  const year = reference.date.split(",")[0];
  if (names.length === 1) return `${names[0]} (${year})`;
  if (names.length === 2) return `${names[0]} and ${names[1]} (${year})`;
  return `${names[0]} et al. (${year})`;
};

/** Reference entries in APA order: by author, then date. */
export const getSortedReferences = (ids: string[]): Reference[] =>
  ids
    .map(getReference)
    .sort((a, b) => formatAuthors(a).localeCompare(formatAuthors(b)) || a.date.localeCompare(b.date));
