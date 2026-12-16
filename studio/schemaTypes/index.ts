import { siteSettings } from './documents/site-settings';
import { homePage } from './documents/home-page';
import { aboutPage, anbiPage, talentCardPage, volunteersPage } from './documents/content-pages';
import { documentPage } from './documents/document-page';
import { event } from './documents/event';
import { boardMember } from './documents/board-member';
import { team } from './documents/team';
import { link } from './objects/link';
import { callToAction } from './objects/call-to-action';
import { accessibleImage, galleryImage } from './objects/accessible-image';
import { richText } from './objects/rich-text';
import {
  callout,
  card,
  documentListItem,
  pageHeader,
  programItem,
  seo,
  taskGroup,
} from './objects/small-objects';

export const schemaTypes = [
  // Documents
  siteSettings,
  homePage,
  aboutPage,
  volunteersPage,
  talentCardPage,
  anbiPage,
  documentPage,
  event,
  boardMember,
  team,
  // Objects
  link,
  callToAction,
  accessibleImage,
  galleryImage,
  richText,
  callout,
  card,
  documentListItem,
  pageHeader,
  programItem,
  seo,
  taskGroup,
];
