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

const symposiumSummaryFields = `"title": ${localized("title")},
  "slug": slug.current,
  edition,
  date,
  endDate,
  "location": ${localized("location")},
  "description": ${localized("description")},
  "coverImage": coverImage.asset->url,
  "coverWidth": coverImage.asset->metadata.dimensions.width,
  "coverHeight": coverImage.asset->metadata.dimensions.height,
  "coverLqip": coverImage.asset->metadata.lqip`;

export const symposiumsQuery = `*[_type == "symposium"] | order(date desc) {
  ${symposiumSummaryFields}
}`;

// Participants are plain names; any name matching an artist profile links to it.
export const symposiumBySlugQuery = `*[_type == "symposium" && slug.current == $slug][0] {
  ${symposiumSummaryFields},
  "body": ${localized("body")},
  "participants": coalesce(participants, []),
  "artists": coalesce(artists[]->{
    "name": ${localized("name")},
    "nameAz": name.az,
    "slug": slug.current
  }, []) + *[_type == "artist" && name.az in coalesce(^.participants, [])]{
    "name": ${localized("name")},
    "nameAz": name.az,
    "slug": slug.current
  },
  "links": coalesce(links[]{ label, url }, []),
  "gallery": coalesce(gallery[]{
    "title": ${localized("caption")},
    "image": asset->url,
    "width": asset->metadata.dimensions.width,
    "height": asset->metadata.dimensions.height,
    "lqip": asset->metadata.lqip
  }, [])
}`;

export const eventsQuery = `*[_type == "event"] | order(date asc) {
  "id": _id,
  "title": ${localized("title")},
  category,
  date,
  endDate,
  "location": ${localized("location")},
  "description": ${localized("description")},
  "image": image.asset->url,
  "lqip": image.asset->metadata.lqip,
  "admission": ${localized("admission")},
  registrationUrl,
  "gallery": gallery->{
    "name": ${localized("name")},
    "slug": slug.current
  }
}`;

const gallerySummaryFields = `"name": ${localized("name")},
  "slug": slug.current,
  "tagline": ${localized("tagline")},
  "location": ${localized("location")},
  "heroImage": heroImage.asset->url,
  "heroLqip": heroImage.asset->metadata.lqip`;

export const galleriesQuery = `*[_type == "gallery"] | order(order asc, name.az asc) {
  ${gallerySummaryFields}
}`;

export const galleryBySlugQuery = `*[_type == "gallery" && slug.current == $slug][0] {
  ${gallerySummaryFields},
  "intro": ${localized("intro")},
  "description": ${localized("description")},
  "facts": coalesce(facts[], [])[]{
    "label": ${localized("label")},
    "value": ${localized("value")},
    url
  },
  "artworks": coalesce(artworks[], [])[]{
    "title": ${localized("title")},
    artist,
    "medium": ${localized("medium")},
    year,
    "image": image.asset->url,
    "width": image.asset->metadata.dimensions.width,
    "height": image.asset->metadata.dimensions.height,
    "lqip": image.asset->metadata.lqip
  },
  "address": ${localized("address")},
  "openingHours": ${localized("openingHours")},
  email,
  mapUrl
}`;

export const homePageQuery = `*[_id == "homePage"][0] {
  "indexGalleries": ${localized("indexGalleries")},
  "indexSymposiums": ${localized("indexSymposiums")},
  "indexEvents": ${localized("indexEvents")},
  "indexArtists": ${localized("indexArtists")},
  "aboutFiguresLabel": ${localized("aboutFiguresLabel")},
  "aboutFigures": coalesce(aboutFigures[], [])[]{
    "label": ${localized("label")},
    "value": ${localized("value")}
  }
}`;

export const aboutPageQuery = `*[_id == "aboutPage"][0] {
  "eyebrow": ${localized("eyebrow")},
  "title": ${localized("title")},
  "lead": ${localized("lead")},
  "factsLabel": ${localized("factsLabel")},
  "facts": coalesce(facts[], [])[]{
    "label": ${localized("label")},
    "value": ${localized("value")}
  },
  "body": ${localized("body")},
  "closing": ${localized("closing")},
  "signature": ${localized("signature")},
  "homeSummary": ${localized("homeSummary")},
  "homeHighlights": coalesce(homeHighlights[], [])[]{
    "text": select($locale == "en" => coalesce(en, az), az)
  }
}`;

export const galleriesPageQuery = `*[_id == "galleriesPage"][0] {
  "title": ${localized("title")},
  "intro": ${localized("intro")},
  "body": ${localized("body")},
  "buyTitle": ${localized("buyTitle")},
  "buyText": ${localized("buyText")},
  "buyCta": ${localized("buyCta")},
  whatsapp
}`;

export const artistsPageQuery = `*[_id == "artistsPage"][0] {
  "title": ${localized("title")},
  "intro": ${localized("intro")},
  "joinTitle": ${localized("joinTitle")},
  "joinBody": ${localized("joinBody")},
  "joinCta": ${localized("joinCta")},
  joinEmail
}`;
