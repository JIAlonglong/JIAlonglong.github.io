import { useRef } from 'react'
import {
  Button, Link, Modal, ModalBody, ModalCloseButton, ModalContent, ModalFooter, ModalHeader,
  ModalOverlay, useColorModeValue, useDisclosure,
} from '@chakra-ui/react'
import { FaPlay } from 'react-icons/fa'
import LumoComparison from '../LumoComparison'
import { withBase } from '@/utils/asset'

export default function LumoDemoButton() {
  const { isOpen, onOpen, onClose } = useDisclosure()
  const trigger = useRef<HTMLButtonElement>(null)
  const accent = useColorModeValue('cyan.700', 'cyan.300')

  return (
    <>
      <Button ref={trigger} onClick={onOpen} aria-haspopup="dialog" aria-label="Watch LUMO-3 demo"
        variant="link" color={accent} fontSize="xs" minH="28px" leftIcon={<FaPlay size={9} aria-hidden="true" />}>
        Watch demo
      </Button>
      <Modal isOpen={isOpen} onClose={onClose} finalFocusRef={trigger} size="3xl" scrollBehavior="inside" isCentered>
        <ModalOverlay />
        <ModalContent w="calc(100% - 2rem)">
          <ModalHeader pr={12}>LUMO-3 action world model</ModalHeader>
          <ModalCloseButton />
          <ModalBody px={{ base: 3, md: 6 }}>
            <LumoComparison controls />
          </ModalBody>
          <ModalFooter>
            <Link color={accent} fontSize="sm" href={withBase('lumo-3.html#prediction')}>More project demos →</Link>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  )
}
