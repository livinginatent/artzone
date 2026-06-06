const localized = (field: string) =>
  `select($locale == "en" => coalesce(${field}.en, ${field}.az), ${field}.az)`;

const artworkFields = `"title": ${localized("title")},
    "image": image.asset->url,
    "medium": ${localized("medium")},
    year`;

const artistArtworksQuery = `(
  coalesce(artworks[], [])[]{
    ${artworkFields}
  }
  + *[_type == "artwork" && references(^._id)] | order(year desc) {
    ${artworkFields}
  }
)`;

export const artistsQuery = `*[_type == "artist"] | order(name asc) {
  "name": ${localized("name")},
  "slug": slug.current,
  "bio": ${localized("bio")},
  "profileImage": profileImage.asset->url,
  "artworks": ${artistArtworksQuery}
}`;

export const artistBySlugQuery = `*[_type == "artist" && slug.current == $slug][0] {
  "name": ${localized("name")},
  "slug": slug.current,
  "bio": ${localized("bio")},
  "profileImage": profileImage.asset->url,
  "artworks": ${artistArtworksQuery}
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

export const symposiumBySlugQuery = `*[_type == "symposium" && slug.current == $slug][0] {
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
