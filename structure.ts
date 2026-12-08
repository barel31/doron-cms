import type {StructureResolver} from 'sanity/structure'
import {DocumentsIcon} from '@sanity/icons/Documents'
import {DocumentIcon} from '@sanity/icons/Document'
import {FolderIcon} from '@sanity/icons/Folder'
import {UserIcon} from '@sanity/icons/User'
import {CONTACT_INFO_ID} from './lib/env'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('תוכן האתר')
    .items([
      S.listItem()
        .title('פרטי קשר')
        .id('contactInfo')
        .icon(UserIcon)
        .child(S.document().schemaType('contactInfo').documentId(CONTACT_INFO_ID).title('פרטי קשר')),

      S.divider(),

      S.listItem()
        .title('כל הדפים')
        .icon(DocumentsIcon)
        .child(
          S.documentTypeList('routes')
            .title('כל הדפים')
            .defaultOrdering([{field: '_createdAt', direction: 'asc'}]),
        ),

      S.listItem()
        .title('דפים ראשיים')
        .icon(FolderIcon)
        .child(
          S.documentList()
            .title('דפים ראשיים')
            .schemaType('routes')
            .filter('_type == "routes" && isChild != true')
            .defaultOrdering([{field: '_createdAt', direction: 'asc'}]),
        ),

      S.listItem()
        .title('תתי דפים')
        .icon(DocumentIcon)
        .child(
          S.documentList()
            .title('תתי דפים')
            .schemaType('routes')
            .filter('_type == "routes" && isChild == true')
            .defaultOrdering([{field: '_createdAt', direction: 'asc'}]),
        ),
    ])
