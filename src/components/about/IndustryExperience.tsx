import { useRef, type ReactNode } from 'react'
import { Badge, Box, Flex, Heading, Image, Link, Stack, Text, useColorModeValue } from '@chakra-ui/react'
import { useInView } from 'framer-motion'
import { projects } from '@/data'
import { withBase } from '@/utils/asset'
import styles from './IndustryExperience.module.css'

type IndustryCardProps = {
  projectId: string
  company: string
  logo: string
  role: string
  children: ReactNode
}

function IndustryCard({ projectId, company, logo, role, children }: IndustryCardProps) {
  const cardRef = useRef<HTMLElement>(null)
  const hasEntered = useInView(cardRef, { once: true, amount: 0.12 })
  const border = useColorModeValue('gray.200', 'gray.700')
  const background = useColorModeValue('gray.50', 'gray.800')
  const muted = useColorModeValue('gray.600', 'gray.400')
  const accent = useColorModeValue('cyan.700', 'cyan.300')
  const project = projects.find(item => item.id === projectId)
  if (!project) return null
  return (
    <Stack as="article" ref={cardRef} id={projectId} className={styles.card} data-entered={hasEntered}
      scrollMarginTop="5rem" direction={{ base: 'column', lg: 'row' }}
      spacing={[4, 6, 8]} p={[4, 5, 7]} align="center" border="1px solid" borderColor={border}
      bg={background} borderRadius="lg">
      <Box flex="1" minW="0">
        <Flex gap={2} align="center" wrap="wrap" mb={2}>
          <Image src={withBase(`images/logos/${logo}`)} alt="" boxSize="22px" objectFit="cover" objectPosition="left" borderRadius="sm" />
          <Text fontFamily="mono" fontWeight="semibold">{company}</Text>
          <Badge colorScheme="teal">{project.badge}</Badge>
        </Flex>
        <Heading as="h3" size="lg" lineHeight="short">{project.title}</Heading>
        <Text fontSize="sm" color={muted} mt={1}>{role}</Text>
        <Text mt={4} lineHeight="tall">{project.summary}</Text>
        <Flex mt={4} gap={4} wrap="wrap">
          {project.extraLinks?.map(link => (
            <Link key={link.url} color={accent} fontWeight="semibold"
              href={link.url.startsWith('/') ? withBase(link.url) : link.url}>
              {link.label} <span aria-hidden="true" className={styles.arrow}>→</span>
            </Link>
          ))}
        </Flex>
      </Box>
      <Box as="figure" w={{ base: 'full', lg: '44%' }} m={0} color={muted} fontSize="xs">
        {children}
      </Box>
    </Stack>
  )
}

export default function IndustryExperience() {
  const border = useColorModeValue('gray.200', 'gray.700')
  return (
    <Box as="section" id="industry-experience" aria-labelledby="industry-heading" scrollMarginTop="5rem">
      <Flex align="center" gap={3} mb={4}>
        <Box h="2px" w="20px" bg="cyan.400" />
        <Heading as="h2" id="industry-heading" size="md">Industry Experience</Heading>
        <Box flex="1" h="1px" bg={border} />
      </Flex>
      <Stack spacing={4}>
        <IndustryCard projectId="lumo-3" company="Astribot" logo="astribot.png"
          role="Robot Algorithm Researcher · Apr 2026 – present">
          <video aria-label="Recorded robot trial and simulation replay" controls autoPlay muted loop playsInline
            poster={withBase('videos/lumo-3/scene-replay.jpg')} width="640" height="360"
            style={{ width: '100%', height: 'auto', borderRadius: 6 }}>
            <source src={withBase('videos/lumo-3/scene-replay.mp4')} type="video/mp4" />
          </video>
          <Text as="figcaption" mt={2}>Head and wrist cameras show the robot trial above and the simulation replay below.</Text>
        </IndustryCard>
        <IndustryCard projectId="botyard-hand-control" company="Botyard AI" logo="botyard.webp"
          role="Robotic Software Engineer Intern · Apr – Jun 2025 · Shenzhen">
          <Image src={withBase('images/botyard/gaoshan-s1-demo.webp')} w="full" borderRadius="md" loading="lazy"
            alt="Gaoshan S1 fingertips positioned over three metal pins" />
          <Text as="figcaption" mt={2}>Gaoshan S1 dexterous hands · <Link href="https://botyard.ai/" textDecoration="underline">Botyard product demo</Link></Text>
        </IndustryCard>
      </Stack>
    </Box>
  )
}
