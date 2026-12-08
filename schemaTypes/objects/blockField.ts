import {defineArrayMember, defineField, defineType} from 'sanity'
import {LinkIcon} from '@sanity/icons/Link'

/**
 * Rich text used for page headers, page content and the contact bio.
 * Style values (goldH1, goldText …) are stored in production content: never rename them.
 */
export const blockField = defineType({
  name: 'blockField',
  title: 'תוכן עשיר',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        {title: 'רגיל', value: 'normal'},
        {title: 'כותרת 1', value: 'h1'},
        {title: 'כותרת 2', value: 'h2'},
        {title: 'כותרת 3', value: 'h3'},
        {title: 'כותרת 4', value: 'h4'},
        {title: 'כותרת 5', value: 'h5'},
        {title: 'כותרת זהב', value: 'goldH1'},
        {title: 'רגיל זהב', value: 'goldText'},
        {title: 'ציטוט', value: 'blockquote'},
      ],
      lists: [
        {title: 'תבליטים', value: 'bullet'},
        {title: 'רשימה ממוספרת', value: 'number'},
        {title: 'וי (סימון)', value: 'checkmarks'},
      ],
      marks: {
        decorators: [
          {title: 'מודגש', value: 'strong'},
          {title: 'נטוי', value: 'em'},
          {title: 'קו תחתון', value: 'underline'},
          {title: 'קו חוצה', value: 'strike-through'},
        ],
        annotations: [
          defineArrayMember({
            name: 'link',
            title: 'קישור',
            type: 'object',
            icon: LinkIcon,
            fields: [
              defineField({
                name: 'href',
                title: 'כתובת',
                description: 'קישור חיצוני (https://…), דף באתר (/about), מייל (mailto:) או טלפון (tel:)',
                type: 'url',
                validation: (rule) =>
                  rule.required().uri({allowRelative: true, scheme: ['http', 'https', 'mailto', 'tel']}),
              }),
            ],
          }),
        ],
      },
    }),
    defineArrayMember({
      type: 'image',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'תיאור התמונה (לנגישות)',
          type: 'string',
        }),
      ],
    }),
    defineArrayMember({type: 'youtube'}),
    defineArrayMember({type: 'breakTag'}),
  ],
})
