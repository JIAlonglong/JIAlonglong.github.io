import { Badge, Box, Flex, Heading, Image, Link, Stack, Text, useColorModeValue } from '@chakra-ui/react'
import { withBase } from '@/utils/asset'

export default function IndustryExperience() {
  const border = useColorModeValue('gray.200', 'gray.700')
  const background = useColorModeValue('gray.50', 'gray.800')
  const muted = useColorModeValue('gray.600', 'gray.400')
  const accent = useColorModeValue('cyan.700', 'cyan.300')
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
            <Badge colorScheme="teal">Ongoing</Badge>
          </Flex>
          <Heading as="h3" size="lg" lineHeight="short">LUMO-3 action world model</Heading>
          <Text fontSize="sm" color={muted} mt={1}>Robot Algorithm Researcher · Apr 2026 – present</Text>
          <Text mt={4} lineHeight="tall">
            As a core contributor to LUMO-3, I train world models at scale on robot manipulation data.
            I build simulation scenes, curate examples of missed grasps from real robot recordings,
            and check how closely the model predicts what happens during a task.
          </Text>
          <Link display="inline-block" mt={4} color={accent} fontWeight="semibold" href={withBase('lumo-3.html')}>
            View the three demo slides →
          </Link>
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
