import type {PreviewProps} from 'sanity'
import {Box} from '@sanity/ui'

export function BreakPreview(_props: PreviewProps) {
  return (
    <Box paddingY={3} paddingX={2}>
      <hr style={{border: 0, borderTop: '2px solid #c9a44c', margin: 0}} />
    </Box>
  )
}
