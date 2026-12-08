import {defineField, defineType, type StringRule} from 'sanity'
import {UserIcon} from '@sanity/icons/User'

const required = (rule: StringRule) => rule.required()

export const contactInfo = defineType({
  name: 'contactInfo',
  title: 'פרטי קשר',
  type: 'document',
  icon: UserIcon,
  groups: [
    {name: 'details', title: 'פרטים', default: true},
    {name: 'social', title: 'רשתות חברתיות'},
    {name: 'about', title: 'אודות'},
  ],
  fields: [
    defineField({name: 'name', title: 'שם', type: 'string', group: 'details', validation: required}),
    defineField({name: 'nameEnglish', title: 'שם באנגלית', type: 'string', group: 'details', validation: required}),
    defineField({name: 'phone', title: 'טלפון', type: 'string', group: 'details', validation: required}),
    defineField({name: 'mobile', title: 'נייד', type: 'string', group: 'details', validation: required}),
    defineField({
      name: 'email',
      title: 'אימייל',
      description: 'לכתובת זו נשלחות הפניות מטופס צור קשר באתר',
      type: 'string',
      group: 'details',
      validation: required,
    }),
    defineField({name: 'fax', title: 'פקס', type: 'string', group: 'details', validation: required}),
    defineField({
      name: 'address',
      title: 'כתובת',
      description: 'מוצגת גם במפה באתר',
      type: 'string',
      group: 'details',
      validation: required,
    }),
    defineField({
      name: 'facebook',
      title: 'פייסבוק',
      type: 'string',
      group: 'social',
      initialValue: 'https://www.facebook.com/',
    }),
    defineField({
      name: 'linkedin',
      title: 'לינקדאין',
      type: 'string',
      group: 'social',
      initialValue: 'https://www.linkedin.com/',
    }),
    defineField({
      name: 'image',
      title: 'תמונה',
      type: 'image',
      group: 'about',
      options: {hotspot: true},
    }),
    defineField({name: 'bio', title: 'ביוגרפיה', type: 'blockField', group: 'about'}),
  ],
  preview: {
    select: {title: 'name', subtitle: 'mobile', media: 'image'},
  },
})
