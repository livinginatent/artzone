import type { Artist, Event, Symposium } from "@/types/content";

export const sampleArtists: Record<"az" | "en", Artist[]> = {
  az: [
    {
      name: "Nigar Nərimanbəyova",
      slug: "nigar-narimanbeyova",
      bio: "Nigar rəng, səth və yaddaş arasında sakit əlaqələr quran rəssamdır.",
      artworks: [
        { title: "Xəzər işığı", medium: "Kətan üzərində yağlı boya", year: 2025 },
      ],
    },
    {
      name: "Rəşad Ələkbərov",
      slug: "rashad-alakbarov",
      bio: "Rəşad işıq, kölgə və məkanla işləyən konseptual sənətçidir.",
      artworks: [
        { title: "Sakit xəritə", medium: "İşıq instalyasiyası", year: 2024 },
      ],
    },
  ],
  en: [
    {
      name: "Nigar Narimanbayova",
      slug: "nigar-narimanbeyova",
      bio: "Nigar builds quiet relations between color, surface, and memory.",
      artworks: [
        { title: "Caspian Light", medium: "Oil on canvas", year: 2025 },
      ],
    },
    {
      name: "Rashad Alakbarov",
      slug: "rashad-alakbarov",
      bio: "Rashad is a conceptual artist working with light, shadow, and space.",
      artworks: [
        { title: "Quiet Map", medium: "Light installation", year: 2024 },
      ],
    },
  ],
};

export const sampleSymposiums: Record<"az" | "en", Symposium[]> = {
  az: [
    {
      title: "Qobustan Açıq Studio",
      slug: "qobustan-open-studio",
      date: "2026-06-14",
      location: "Qobustan, Azərbaycan",
      description: "Daş, səs və landşaft ətrafında beş günlük yaradıcılıq görüşü.",
      coverImage: "/images/symposium-gobustan.svg",
      artists: [{ name: "Nigar Nərimanbəyova", slug: "nigar-narimanbeyova" }],
    },
    {
      title: "Bakı Kağız Simpoziumu",
      slug: "baku-paper-symposium",
      date: "2025-11-02",
      location: "Bakı, Azərbaycan",
      description: "Kağız, kitab və arxiv düşüncəsinə həsr olunmuş proqram.",
      coverImage: "/images/symposium-paper.svg",
      artists: [{ name: "Rəşad Ələkbərov", slug: "rashad-alakbarov" }],
    },
  ],
  en: [
    {
      title: "Gobustan Open Studio",
      slug: "qobustan-open-studio",
      date: "2026-06-14",
      location: "Gobustan, Azerbaijan",
      description: "A five day working encounter around stone, sound, and landscape.",
      coverImage: "/images/symposium-gobustan.svg",
      artists: [{ name: "Nigar Narimanbayova", slug: "nigar-narimanbeyova" }],
    },
    {
      title: "Baku Paper Symposium",
      slug: "baku-paper-symposium",
      date: "2025-11-02",
      location: "Baku, Azerbaijan",
      description: "A program devoted to paper, books, and archival thinking.",
      coverImage: "/images/symposium-paper.svg",
      artists: [{ name: "Rashad Alakbarov", slug: "rashad-alakbarov" }],
    },
  ],
};

export const sampleEvents: Record<"az" | "en", Event[]> = {
  az: [
    {
      title: "Açıq studiya günü",
      date: "2026-03-21",
      location: "İçərişəhər, Bakı",
      description: "Rəssamlarla görüş və yeni işlərin təqdimatı.",
    },
  ],
  en: [
    {
      title: "Open studio day",
      date: "2026-03-21",
      location: "Icherisheher, Baku",
      description: "Meet artists and view new works in progress.",
    },
  ],
};
