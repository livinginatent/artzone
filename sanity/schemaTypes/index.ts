import { aboutPage } from "./documents/aboutPage";
import { artist } from "./documents/artist";
import { artistsPage } from "./documents/artistsPage";
import { artwork } from "./documents/artwork";
import { event } from "./documents/event";
import { gallery } from "./documents/gallery";
import { galleriesPage } from "./documents/galleriesPage";
import { homePage } from "./documents/homePage";
import { symposium } from "./documents/symposium";
import { localeBlockContent } from "./objects/localeBlockContent";
import { artistArtwork } from "./objects/artistArtwork";
import { galleryArtwork } from "./objects/galleryArtwork";
import { galleryFact } from "./objects/galleryFact";
import { localeString } from "./objects/localeString";
import { optionalLocaleString } from "./objects/optionalLocaleString";
import { localeText } from "./objects/localeText";

export const schemaTypes = [
  artist,
  artwork,
  gallery,
  symposium,
  event,
  homePage,
  aboutPage,
  galleriesPage,
  artistsPage,
  artistArtwork,
  galleryArtwork,
  galleryFact,
  localeString,
  optionalLocaleString,
  localeText,
  localeBlockContent,
];
