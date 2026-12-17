import { defineQuery } from 'groq';

// Links: resolve a document reference to its slug so resolveHref() can build the URL
const LINK = `label, linkType, pagina, url, "documentSlug": document->slug.current`;
const IMAGE = `alt, hotspot, crop, asset->{ _id, metadata { dimensions { width, height } } }`;
const BOARD = `*[_type == "boardMember"] | order(order asc) { _id, name, role, email }`;

export const SETTINGS_QUERY = defineQuery(`*[_id == "siteSettings"][0]{
  organizationName, kvk, rsin, email, visitAddress, postalAddressLabel, postalAddress,
  footerLinks[] { _key, ${LINK} }
}`);

export const HOME_QUERY = defineQuery(`{
  "page": *[_id == "homePage"][0]{
    hero { title, text, buttons[] { _key, variant, ${LINK} }, image { ${IMAGE} } },
    gallery { title, source, images[] { _key, caption, ${IMAGE} } },
    focus { title, intro, cards[] { _key, title, text } },
    volunteer { title, text, button { variant, ${LINK} }, aside { title, text, link { ${LINK} } } },
    seo
  },
  "events": *[_type == "event" && defined(start)] {
    _id, label, title, start, end, text, programTitle, program[] { _key, time, item, by }
  }
}`);

export const ABOUT_QUERY = defineQuery(`{
  "page": *[_id == "aboutPage"][0]{ header, story, board, seo },
  "board": ${BOARD}
}`);

export const VOLUNTEERS_QUERY = defineQuery(`*[_id == "volunteersPage"][0]{
  header,
  roles { title, intro, cards[] { _key, title, text } },
  signup { title, text, buttons[] { _key, variant, ${LINK} } },
  seo
}`);

export const TALENT_CARD_QUERY = defineQuery(`{
  "page": *[_id == "talentCardPage"][0]{ header, formLinkLabel, teams, form, seo },
  "teams": *[_type == "team"] | order(order asc) {
    _id, name, description, tags, taskGroups[] { _key, title, items }
  }
}`);

export const ANBI_QUERY = defineQuery(`{
  "page": *[_id == "anbiPage"][0]{
    header, generalTitle, goalTitle, goal, policyTitle, policy, boardTitle, rewardTitle, reward,
    documents {
      title, intro,
      items[] { _key, label, kind, note, "documentSlug": document->slug.current, "fileUrl": file.asset->url }
    },
    seo
  },
  "board": ${BOARD},
  "settings": *[_id == "siteSettings"][0]{ organizationName, kvk, rsin, email, visitAddress }
}`);

export const DOCUMENT_SLUGS_QUERY = defineQuery(
  `*[_type == "documentPage" && defined(slug.current)].slug.current`
);

export const DOCUMENT_QUERY = defineQuery(`*[_type == "documentPage" && slug.current == $slug][0]{
  title, heading, intro, breadcrumb, body, seo
}`);
