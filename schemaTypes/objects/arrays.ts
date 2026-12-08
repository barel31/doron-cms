import {defineArrayMember, defineField, defineType} from 'sanity'
import {DocumentIcon} from '@sanity/icons/Document'
import {HelpCircleIcon} from '@sanity/icons/HelpCircle'
import {ImageIcon} from '@sanity/icons/Image'
import {ThListIcon} from '@sanity/icons/ThList'

/** Sub pages of a route. */
export const children = defineType({
  name: 'children',
  title: 'תתי דפים',
  type: 'array',
  icon: DocumentIcon,
  of: [
    defineArrayMember({
      type: 'reference',
      to: [{type: 'routes'}],
      options: {filter: 'isChild == true'},
    }),
  ],
})

/** Carousel images shown under the page content. */
export const secondsImages = defineType({
  name: 'secondsImages',
  title: 'תמונות משניות',
  type: 'array',
  icon: ImageIcon,
  of: [
    defineArrayMember({
      type: 'image',
      options: {hotspot: true},
      fields: [defineField({name: 'alt', title: 'תיאור התמונה (לנגישות)', type: 'string'})],
    }),
  ],
  options: {layout: 'grid'},
})

/**
 * Frequently asked questions.
 * Production items have no `_type`, so the item must stay an anonymous object.
 */
export const qAndAItem = defineType({
  name: 'qAndAItem',
  title: 'שאלות ותשובות',
  type: 'array',
  icon: HelpCircleIcon,
  of: [
    defineArrayMember({
      type: 'object',
      icon: HelpCircleIcon,
      fields: [
        defineField({name: 'question', title: 'שאלה', type: 'string', validation: (rule) => rule.required()}),
        defineField({name: 'answer', title: 'תשובה', type: 'text', rows: 5, validation: (rule) => rule.required()}),
      ],
      preview: {select: {title: 'question', subtitle: 'answer'}},
    }),
  ],
})

/**
 * Cards (articles, recommendations …).
 * Production items have no `_type`, so the item must stay an anonymous object.
 */
export const cardItem = defineType({
  name: 'cardItem',
  title: 'כרטיסיות',
  type: 'array',
  icon: ThListIcon,
  of: [
    defineArrayMember({
      type: 'object',
      icon: ThListIcon,
      fields: [
        defineField({name: 'title', title: 'כותרת', type: 'string'}),
        defineField({name: 'content', title: 'תוכן', type: 'text', rows: 5}),
        defineField({
          name: 'link',
          title: 'קישור',
          description: 'כתובת מלאה (https://…) או דף באתר (/about)',
          type: 'string',
        }),
        defineField({name: 'image', title: 'תמונה', type: 'image', options: {hotspot: true}}),
      ],
      preview: {select: {title: 'title', subtitle: 'content', media: 'image'}},
    }),
  ],
})
