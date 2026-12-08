import {defineField, defineType} from 'sanity'
import {PlayIcon} from '@sanity/icons/Play'
import {YouTubePreview} from '../../components/YouTubePreview'

export const youtube = defineType({
  name: 'youtube',
  title: 'סרטון יוטיוב',
  type: 'object',
  icon: PlayIcon,
  fields: [
    defineField({
      name: 'url',
      title: 'קישור לסרטון',
      description: 'קישור רגיל, קצר (youtu.be) או Shorts',
      type: 'url',
      validation: (rule) => rule.required().uri({scheme: ['http', 'https']}),
    }),
  ],
  preview: {
    select: {url: 'url'},
    prepare: ({url}) => ({title: 'סרטון יוטיוב', subtitle: url}),
  },
  components: {preview: YouTubePreview},
})
