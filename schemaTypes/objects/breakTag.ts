import {defineField, defineType} from 'sanity'
import {RemoveIcon} from '@sanity/icons/Remove'
import {BreakPreview} from '../../components/BreakPreview'

export const breakTag = defineType({
  name: 'breakTag',
  title: 'קו מפריד',
  type: 'object',
  icon: RemoveIcon,
  fields: [
    defineField({
      name: 'style',
      title: 'סגנון',
      type: 'string',
      options: {list: [{title: 'קו מפריד', value: 'break'}]},
      initialValue: 'break',
    }),
  ],
  preview: {
    select: {style: 'style'},
    prepare: () => ({title: 'קו מפריד'}),
  },
  components: {preview: BreakPreview},
})
