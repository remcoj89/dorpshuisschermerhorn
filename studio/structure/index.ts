import type { StructureResolver } from 'sanity/structure';
import { BellIcon } from '@sanity/icons/Bell';
import { CogIcon } from '@sanity/icons/Cog';
import { DocumentsIcon } from '@sanity/icons/Documents';
import { DocumentTextIcon } from '@sanity/icons/DocumentText';
import { UserIcon } from '@sanity/icons/User';
import { UsersIcon } from '@sanity/icons/Users';
import { PAGE_SINGLETONS } from '../lib/singletons';

export const structure: StructureResolver = (S) => {
  const singleton = (type: string, title: string) =>
    S.document().schemaType(type).documentId(type).title(title);

  // Announcements are separate documents, but they only appear on the homepage
  const homepage = S.listItem()
    .title('Homepage')
    .schemaType('homePage')
    .child(
      S.list()
        .title('Homepage')
        .items([
          S.listItem().title('Pagina-inhoud').schemaType('homePage').child(singleton('homePage', 'Homepage')),
          S.documentTypeListItem('event')
            .title('Mededelingen')
            .icon(BellIcon)
            .child(
              S.documentTypeList('event')
                .title('Mededelingen')
                .defaultOrdering([{ field: 'start', direction: 'desc' }])
            ),
        ])
    );

  return S.list()
    .title('Website')
    .items([
      S.listItem()
        .title("Pagina's")
        .icon(DocumentsIcon)
        .child(
          S.list()
            .title("Pagina's")
            .items(
              PAGE_SINGLETONS.map(({ type, title }) =>
                type === 'homePage'
                  ? homepage
                  : S.listItem().title(title).schemaType(type).child(singleton(type, title))
              )
            )
        ),
      S.documentTypeListItem('documentPage').title('Documenten').icon(DocumentTextIcon),
      S.divider(),
      S.documentTypeListItem('boardMember')
        .title('Bestuur')
        .icon(UserIcon)
        .child(
          S.documentTypeList('boardMember')
            .title('Bestuur')
            .defaultOrdering([{ field: 'order', direction: 'asc' }])
        ),
      S.documentTypeListItem('team')
        .title('Teams')
        .icon(UsersIcon)
        .child(
          S.documentTypeList('team')
            .title('Teams')
            .defaultOrdering([{ field: 'order', direction: 'asc' }])
        ),
      S.divider(),
      S.listItem()
        .title('Instellingen')
        .icon(CogIcon)
        .child(S.document().schemaType('siteSettings').documentId('siteSettings').title('Instellingen')),
    ]);
};
