import {
  Box,
  Container,
  SimpleGrid,
  Stack,
  Text,
  Link,
  Heading,
} from '@chakra-ui/react';
import NextLink from 'next/link';
import { useRouter } from 'next/router';
import { useT } from '@/lib/useT';
import { CITY_PATHS } from '@/lib/site';

const navItems = [
  { key: 'about', href: '/meist' },
  { key: 'ceilingTypes', href: '/pinglae-tuubid' },
  { key: 'pricing', href: '/pinglae-hind' },
  { key: 'faq', href: '/kkk' },
  { key: 'contact', href: '/kontakt' },
] as const;

// Footer link to the stretch vs suspended ceiling article (pages/pinglagi-vs-ripplagi.tsx).
const ARTICLE_LABEL: Record<string, string> = {
  et: 'Pinglagi või ripplagi?',
  ru: 'Натяжной или подвесной потолок?',
  en: 'Stretch vs suspended ceiling',
};

export default function Footer() {
  const t = useT();
  const { locale = 'et' } = useRouter();

  return (
    <Box as='footer' bg='brand.700' color='whiteAlpha.900' mt={20}>
      <Container maxW='6xl' py={12}>
        <SimpleGrid columns={{ base: 1, sm: 2, md: 4 }} spacing={10}>
          <Stack spacing={3}>
            <Heading as='div' size='md' color='white'>
              {t.brand}
            </Heading>
            <Text color='whiteAlpha.800' fontSize='sm'>
              {t.footer.tagline}
            </Text>
          </Stack>

          <Stack spacing={3}>
            <Heading
              as='h4'
              size='sm'
              color='white'
              textTransform='uppercase'
              letterSpacing='0.08em'
            >
              {t.footer.navTitle}
            </Heading>
            {navItems.map((i) => (
              <NextLink key={i.key} href={i.href} passHref legacyBehavior>
                <Link
                  color='whiteAlpha.800'
                  fontSize='sm'
                  _hover={{ color: 'accent.300' }}
                >
                  {t.nav[i.key]}
                </Link>
              </NextLink>
            ))}
            <NextLink href='/pinglagi-vs-ripplagi' passHref legacyBehavior>
              <Link color='whiteAlpha.800' fontSize='sm' _hover={{ color: 'accent.300' }}>
                {ARTICLE_LABEL[locale] ?? ARTICLE_LABEL.et}
              </Link>
            </NextLink>
            <NextLink href='/privaatsuspoliitika' passHref legacyBehavior>
              <Link color='whiteAlpha.800' fontSize='sm' _hover={{ color: 'accent.300' }}>
                {t.privacyPolicy.title}
              </Link>
            </NextLink>
          </Stack>

          <Stack spacing={3}>
            <Heading
              as='h4'
              size='sm'
              color='white'
              textTransform='uppercase'
              letterSpacing='0.08em'
            >
              {t.cities.areasTitle}
            </Heading>
            {(Object.keys(CITY_PATHS) as (keyof typeof CITY_PATHS)[]).map((city) => (
              <NextLink key={city} href={CITY_PATHS[city]} passHref legacyBehavior>
                <Link color='whiteAlpha.800' fontSize='sm' _hover={{ color: 'accent.300' }}>
                  {t.cities[city].navLabel}
                </Link>
              </NextLink>
            ))}
          </Stack>

          <Stack spacing={3}>
            <Heading
              as='h4'
              size='sm'
              color='white'
              textTransform='uppercase'
              letterSpacing='0.08em'
            >
              {t.footer.contactTitle}
            </Heading>
            <Link
              href={`tel:${t.contact.phone.replace(/\s/g, '')}`}
              color='whiteAlpha.800'
              fontSize='sm'
              _hover={{ color: 'accent.300' }}
            >
              {t.contact.phone}
            </Link>
            <Link
              href={`mailto:${t.contact.email}`}
              color='whiteAlpha.800'
              fontSize='sm'
              _hover={{ color: 'accent.300' }}
            >
              {t.contact.email}
            </Link>
          </Stack>
        </SimpleGrid>

        <Box mt={10} pt={6} borderTop='1px solid' borderColor='whiteAlpha.300'>
          <Text color='whiteAlpha.700' fontSize='xs'>
            {t.footer.copyright}
          </Text>
        </Box>
      </Container>
    </Box>
  );
}
