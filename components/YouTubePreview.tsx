import type {PreviewProps} from 'sanity'
import {Box, Card, Flex, Text} from '@sanity/ui'
import {PlayIcon} from '@sanity/icons/Play'

/** Pulls the video id out of watch, embed, shorts and youtu.be links. */
export function getYouTubeId(url?: string): string | null {
  if (!url) return null
  try {
    const u = new URL(url)
    if (u.hostname.endsWith('youtu.be')) return u.pathname.slice(1).split('/')[0] || null
    if (u.searchParams.get('v')) return u.searchParams.get('v')
    const match = u.pathname.match(/\/(?:embed|shorts|live)\/([\w-]{6,})/)
    return match ? match[1] : null
  } catch {
    return null
  }
}

export function YouTubePreview(props: PreviewProps) {
  const url = (props as PreviewProps & {subtitle?: string}).subtitle as string | undefined
  const id = getYouTubeId(url)

  if (!id) {
    return props.renderDefault({...props, title: 'סרטון יוטיוב', subtitle: url || 'חסר קישור'})
  }

  return (
    <Card padding={2} radius={2} tone="transparent">
      <Box style={{position: 'relative', aspectRatio: '16 / 9', overflow: 'hidden', borderRadius: 4}}>
        <img
          src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
          alt=""
          style={{width: '100%', height: '100%', objectFit: 'cover', display: 'block'}}
        />
        <Flex
          align="center"
          justify="center"
          style={{position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.25)', color: '#fff', fontSize: 48}}
        >
          <PlayIcon />
        </Flex>
      </Box>
      <Box paddingTop={2}>
        <Text size={1} muted textOverflow="ellipsis">
          {url}
        </Text>
      </Box>
    </Card>
  )
}
