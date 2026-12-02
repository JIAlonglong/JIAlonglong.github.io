import { Badge, Box, Flex, Heading, Image, Link, Stack, Text, useColorModeValue } from '@chakra-ui/react'
import { projects } from '@/data'
import { withBase } from '@/utils/asset'

export default function IndustryExperience() {
  const border = useColorModeValue('gray.200', 'gray.700')
  const background = useColorModeValue('gray.50', 'gray.800')
  const muted = useColorModeValue('gray.600', 'gray.400')
  const accent = useColorModeValue('cyan.700', 'cyan.300')
  const project = projects.find(item => item.id === 'lumo-3')
  if (!project) return null
  return (
    <Box as="section" id="industry-experience" aria-labelledby="industry-heading" scrollMarginTop="5rem">
      <Flex align="center" gap={3} mb={4}>
        <Box h="2px" w="20px" bg="cyan.400" />
        <Heading as="h2" id="industry-heading" size="md">Industry Experience</Heading>
        <Box flex="1" h="1px" bg={border} />
      </Flex>
      <Stack direction={{ base: 'column', lg: 'row' }} spacing={[4, 6, 8]} p={[4, 5, 7]}
        align="center" border="1px solid" borderColor={border} bg={background} borderRadius="lg">
        <Box flex="1" minW="0">
          <Flex gap={2} align="center" wrap="wrap" mb={2}>
            <Image src={withBase('images/logos/astribot.png')} alt="" boxSize="22px" />
            <Text fontFamily="mono" fontWeight="semibold">Astribot</Text>
            <Badge colorScheme="teal">{project.badge}</Badge>
          </Flex>
          <Heading as="h3" size="lg" lineHeight="short">{project.title}</Heading>
          <Text fontSize="sm" color={muted} mt={1}>Robot Algorithm Researcher · Apr 2026 – present</Text>
          <Text mt={4} lineHeight="tall">{project.summary}</Text>
          <Flex mt={4} gap={4} wrap="wrap">
            {project.extraLinks?.map(link => (
              <Link key={link.url} color={accent} fontWeight="semibold" href={withBase(link.url)}>
                {link.label} →
              </Link>
            ))}
          </Flex>
        </Box>
        <Box as="figure" w={{ base: 'full', lg: '44%' }} m={0}>
          <video aria-label="Robot trial and world model prediction" controls autoPlay muted loop playsInline
            poster={withBase('videos/lumo-3/outcome-comparison.jpg')} width="640" height="360"
            style={{ width: '100%', height: 'auto', borderRadius: 6 }}>
            <source src={withBase('videos/lumo-3/outcome-comparison.mp4')} type="video/mp4" />
          </video>
          <Text as="figcaption" mt={2} fontSize="xs" color={muted}>
            Recorded trials on the left, LUMO-3 predictions on the right.
          </Text>
        </Box>
      </Stack>
    </Box>
  )
}
