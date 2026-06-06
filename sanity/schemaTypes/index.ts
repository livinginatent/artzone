import { artist } from "./documents/artist";
import { artwork } from "./documents/artwork";
import { event } from "./documents/event";
import { symposium } from "./documents/symposium";
import { localeBlockContent } from "./objects/localeBlockContent";
import { artistArtwork } from "./objects/artistArtwork";
import { localeString } from "./objects/localeString";
import { optionalLocaleString } from "./objects/optionalLocaleString";
import { localeText } from "./objects/localeText";

export const schemaTypes = [
  artist,
  artwork,
  symposium,
  event,
  artistArtwork,
  localeString,
  optionalLocaleString,
  localeText,
  localeBlockContent,
];
