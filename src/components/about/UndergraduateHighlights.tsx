import { Box, Flex, Heading, HStack, Image, Link, Stack, Text, useColorModeValue } from '@chakra-ui/react'
import { withBase } from '@/utils/asset'

const seasons = [
  { id: 'robocon-2023', photo: 'rabbit', caption: 'Rabbit · 2023', alt: 'Rabbit carrying its ring launcher on the competition field' },
  { id: 'robocon-2024', photo: 'r2-field', caption: 'R2 · 2024', alt: 'R2 holding a pink ball above its chassis on the competition field' },
]

export default function UndergraduateHighlights() {
  const border = useColorModeValue('gray.200', 'gray.700')
  const muted = useColorModeValue('gray.600', 'gray.400')
  const accent = useColorModeValue('cyan.700', 'cyan.300')
  return (
    <Box as="section" id="undergraduate-highlights" aria-labelledby="undergrad-heading" scrollMarginTop="5rem">
      <Flex align="center" gap={3} mb={4}>
        <Box h="2px" w="20px" bg="cyan.400" />
        <Heading as="h2" id="undergrad-heading" size="md">Undergraduate Highlights</Heading>
        <Box flex="1" h="1px" bg={border} />
      </Flex>
      <Stack direction={{ base: 'column', md: 'row' }} spacing={[3, 5]} align="center">
        <Box flex="1">
          <HStack spacing={3}>
            <Image src={withBase('images/logos/robocon-china.webp')} alt="ROBOCON China"
              w="64px" h="42px" objectFit="contain" bg="white" p={1} borderRadius="sm" />
            <Heading as="h3" size="sm">ROBOCON · National First Prize, 2023</Heading>
          </HStack>
          <Text fontSize="sm" color={muted} lineHeight="tall" my={2}>
            I captained Guangdong University of Technology’s team and worked on Rabbit’s control software.
            For the 2024 competition, I worked on R1’s motors and R2’s autonomous navigation.
          </Text>
          <Link color={accent} fontWeight="semibold" fontSize="sm" href={withBase('undergraduate.html')}>
            Explore the undergraduate projects →
          </Link>
        </Box>
        <HStack w={{ base: 'full', md: '38%' }} align="start" spacing={2}>
          {seasons.map(season => (
            <Link key={season.id} flex="1" minW={0} href={withBase(`undergraduate.html#${season.id}`)}>
              <Image src={withBase(`images/undergraduate/${season.photo}.webp`)} alt={season.alt}
                loading="lazy" w="full" aspectRatio={1.7} objectFit="cover" borderRadius="md" />
              <Text fontSize="xs" color={muted} mt={1}>{season.caption}</Text>
            </Link>
          ))}
        </HStack>
      </Stack>
    </Box>
  )
}
