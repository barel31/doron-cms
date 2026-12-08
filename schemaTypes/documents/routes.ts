import {defineField, defineType} from 'sanity'
import {DocumentTextIcon} from '@sanity/icons/DocumentText'

export const routes = defineType({
  name: 'routes',
  title: 'דפים',
  type: 'document',
  icon: DocumentTextIcon,
  groups: [
    {name: 'content', title: 'תוכן', default: true},
    {name: 'media', title: 'תמונות'},
    {name: 'extras', title: 'שאלות וכרטיסיות'},
    {name: 'settings', title: 'הגדרות'},
  ],
  fields: [
    defineField({
      name: 'name',
      title: 'שם',
      description: 'השם שמופיע בתפריט ובכותרת הדף',
      type: 'string',
      group: ['content', 'settings'],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'כתובת הדף (באנגלית בלבד ללא רווחים)',
      description: 'דף הבית הוא "/". שינוי כתובת של דף קיים ישבור קישורים אליו.',
      type: 'slug',
      group: 'settings',
      options: {source: 'name', maxLength: 96},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'keywords',
      title: 'מילות מפתח',
      description: 'מילים מופרדות בפסיקים, לחיפוש בגוגל',
      type: 'string',
      group: 'settings',
    }),
    defineField({
      name: 'isChild',
      title: 'האם דף זה הוא תת-דף?',
      description: 'תת-דף לא מופיע בתפריט הראשי, אלא בתוך הדף שמעליו',
      type: 'boolean',
      group: 'settings',
      initialValue: false,
    }),
    defineField({
      name: 'children',
      title: 'תתי דפים',
      type: 'children',
      group: 'settings',
      hidden: ({document}) => Boolean(document?.isChild),
    }),
    defineField({
      name: 'image',
      title: 'תמונה ראשית',
      type: 'image',
      group: 'media',
      options: {hotspot: true},
      fields: [defineField({name: 'alt', title: 'תיאור התמונה (לנגישות)', type: 'string'})],
    }),
    defineField({
      name: 'header',
      title: 'כותרת',
      description: 'הטקסט שמופיע מעל התמונה הראשית',
      type: 'blockField',
      group: 'content',
    }),
    defineField({
      name: 'content',
      title: 'תוכן',
      type: 'blockField',
      group: 'content',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'images',
      title: '(קרוסלה) תמונות משניות',
      type: 'secondsImages',
      group: 'media',
    }),
    defineField({
      name: 'qAndA',
      title: 'שאלות ותשובות',
      type: 'qAndAItem',
      group: 'extras',
    }),
    defineField({
      name: 'cards',
      title: 'כרטיסיות',
      type: 'cardItem',
      group: 'extras',
    }),
  ],
  orderings: [
    {title: 'סדר יצירה', name: 'createdAsc', by: [{field: '_createdAt', direction: 'asc'}]},
    {title: 'שם', name: 'nameAsc', by: [{field: 'name', direction: 'asc'}]},
  ],
  preview: {
    select: {title: 'name', slug: 'slug.current', isChild: 'isChild', media: 'image'},
    prepare: ({title, slug, isChild, media}) => ({
      title,
      subtitle: `${slug === '/' ? '/' : `/${slug ?? ''}`}${isChild ? ' · תת-דף' : ''}`,
      media,
    }),
  },
})
