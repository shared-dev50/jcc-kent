import type { SchemaTypeDefinition } from "sanity";

import { aboutPageType } from "./aboutPage";
import { announcementType } from "./announcement";
import { eventType } from "./event";
import { homePageType } from "./homePage";
import { ministryType } from "./ministry";
import { sermonType } from "./sermon";
import { siteSettingsType } from "./siteSettings";

export const SINGLETON_TYPES = new Set<string>([
  "siteSettings",
  "homePage",
  "aboutPage",
]);

export const schemaTypes: SchemaTypeDefinition[] = [
  siteSettingsType,
  homePageType,
  aboutPageType,
  ministryType,
  eventType,
  sermonType,
  announcementType,
];
