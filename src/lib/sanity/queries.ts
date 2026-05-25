const localized = (field: string) =>
  `select($locale == "en" => coalesce(${field}.en, ${field}.az), ${field}.az)`;

export const artistsQuery = `*[_type == "artist"] | order(name asc) {
  "name": ${localized("name")},
  "slug": slug.current,
  "bio": ${localized("bio")},
  "profileImage": profileImage.asset->url,
  "artworks": artworks[]->{
    "title": ${localized("title")},
    "image": image.asset->url,
    "medium": ${localized("medium")},
    year
  }
}`;

export const artistBySlugQuery = `*[_type == "artist" && slug.current == $slug][0] {
  "name": ${localized("name")},
  "slug": slug.current,
  "bio": ${localized("bio")},
  "profileImage": profileImage.asset->url,
  "artworks": artworks[]->{
    "title": ${localized("title")},
    "image": image.asset->url,
    "medium": ${localized("medium")},
    year
  }
}`;

export const symposiumsQuery = `*[_type == "symposium"] | order(date desc) {
  "title": ${localized("title")},
  "slug": slug.current,
  date,
  "location": ${localized("location")},
  "description": ${localized("description")},
  "coverImage": coverImage.asset->url,
  "artists": artists[]->{
    "name": ${localized("name")},
    "slug": slug.current
  }
}`;

export const eventsQuery = `*[_type == "event"] | order(date asc) {
  "title": ${localized("title")},
  date,
  "location": ${localized("location")},
  "description": ${localized("description")}
}`;
