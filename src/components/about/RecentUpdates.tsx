import { useState } from 'react'
import { Box, Button, Flex, Heading, Link, Text, useColorModeValue } from '@chakra-ui/react'
import type { NewsItem } from '@/types'
import NewsTimeline from './NewsTimeline'

const previewCount = 3

export default function RecentUpdates({ news }: { news: NewsItem[] }) {
  const [showAll, setShowAll] = useState(false)
  const border = useColorModeValue('gray.200', 'gray.700')
  const accent = useColorModeValue('cyan.700', 'cyan.300')
  const muted = useColorModeValue('gray.600', 'gray.400')
  return (
    <Box as="section" aria-labelledby="updates-heading" w="full">
      <Flex align="center" gap={3} mb={3}>
        <Box h="2px" w="20px" bg="cyan.400" />
        <Heading as="h2" id="updates-heading" size="md">Recent Updates</Heading>
        <Box flex={1} h="1px" bg={border} />
        {news.length > previewCount && (
          <Button variant="ghost" size="sm" color={accent} aria-expanded={showAll} aria-controls="news-items"
            onClick={() => setShowAll(previous => !previous)}>
            {showAll ? 'Show latest 3' : `View all updates (${news.length})`}
          </Button>
        )}
      </Flex>
      <Box id="news-items">
        {showAll ? <NewsTimeline news={news} /> : (
          <Box as="ul" listStyleType="none" m={0} p={0}>
            {news.slice(0, previewCount).map(item => (
              <Flex as="li" key={item.title} direction={{ base: 'column', md: 'row' }}
                gap={{ base: 1, md: 5 }} py={3} align={{ md: 'baseline' }} borderBottom="1px solid" borderColor={border}>
                <Text as="time" dateTime={item.sortDate} fontSize="xs" fontFamily="mono" color={muted} minW="7rem">{item.date}</Text>
                <Text flex={1} fontWeight="semibold" fontSize="sm">{item.title}</Text>
                {item.links.length > 0 && (
                  <Flex gap={3} wrap="wrap">
                    {item.links.map(link => (
                      <Link key={link.url} href={link.url} color={accent} fontSize="xs" textDecoration="underline">{link.text}</Link>
                    ))}
                  </Flex>
                )}
              </Flex>
            ))}
          </Box>
        )}
      </Box>
    </Box>
  )
}
