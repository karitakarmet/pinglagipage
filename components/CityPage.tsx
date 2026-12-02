import {
  Box,
  Button,
  Container,
  Heading,
  HStack,
  Icon,
  Link,
  SimpleGrid,
  Stack,
  Text,
  VStack,
} from '@chakra-ui/react';
import NextLink from 'next/link';
import { useRouter } from 'next/router';
import { FiArrowRight, FiCheckCircle, FiPhone } from 'react-icons/fi';
import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import { useT } from '@/lib/useT';
import { CITY_PATHS, DEFAULT_LOCALE, SITE_URL, localeUrl } from '@/lib/site';

// Photos per city live in public/gallery; captions come from translations (cities.<city>.photos), same order.
const PHOTOS = {
  tallinn: ['/gallery/tallinn-1.webp', '/gallery/tallinn-2.webp', '/gallery/tallinn-3.webp'],
  haapsalu: [
    '/gallery/haapsalu-1.webp',
    '/gallery/haapsalu-2.webp',
    '/gallery/haapsalu-3.webp',
    '/gallery/haapsalu-4.webp',
    '/gallery/haapsalu-5.webp',
  ],
} as const;

type CityKey = keyof typeof PHOTOS;

export default function CityPage({ city }: { city: CityKey }) {
  const t = useT();
  const { locale = DEFAULT_LOCALE } = useRouter();
  const c = t.cities[city];
  const seo = t.seo[city];
  const url = localeUrl(CITY_PATHS[city], locale);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${t.cities.serviceName} – ${c.name}`,
    serviceType: t.cities.serviceName,
    url,
    image: `${SITE_URL}${PHOTOS[city][0]}`,
    areaServed: { '@type': 'City', name: c.name },
    provider: {
      '@type': 'HomeAndConstructionBusiness',
      name: t.brand,
      url: SITE_URL,
      telephone: t.contact.phone,
    },
  };

  return (
    <Layout metaTitle={seo.title} description={seo.description} jsonLd={jsonLd}>
      <PageHeader title={c.title} intro={c.intro} />

      <Container maxW='6xl' py={{ base: 12, md: 16 }}>
        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={{ base: 8, md: 12 }} alignItems='start'>
          <Stack spacing={5}>
            {c.paragraphs.map((p, i) => (
              <Text key={i} fontSize={{ base: 'md', md: 'lg' }} color='ink.700' lineHeight='1.8'>
                {p}
              </Text>
            ))}
            <NextLink href='/pinglae-hind' passHref legacyBehavior>
              <Link color='brand.700' fontWeight={600} display='inline-flex' alignItems='center' gap={2}>
                {t.cities.pricingLink} <Icon as={FiArrowRight} />
              </Link>
            </NextLink>
          </Stack>

          <Box
            bg='surface.raised'
            p={8}
            borderRadius='lg'
            border='1px solid'
            borderColor='surface.sunken'
            boxShadow='0 4px 6px rgba(0, 0, 0, 0.07)'
          >
            <VStack align='stretch' spacing={4}>
              {t.home.benefits.map((item, i) => (
                <HStack key={i} spacing={3}>
                  <Icon as={FiCheckCircle} color='brand.700' boxSize={5} />
                  <Text fontWeight={600} color='ink.900'>
                    {item}
                  </Text>
                </HStack>
              ))}
              <HStack spacing={3}>
                <Icon as={FiCheckCircle} color='brand.700' boxSize={5} />
                <Text fontWeight={600} color='ink.900'>
                  {t.common.freeQuote}
                </Text>
              </HStack>
            </VStack>
          </Box>
        </SimpleGrid>
      </Container>

      <Box bg='surface.base' py={{ base: 12, md: 16 }}>
        <Container maxW='6xl'>
          <Heading as='h2' size='xl' mb={8}>
            {c.galleryTitle}
          </Heading>
          <SimpleGrid columns={{ base: 1, sm: 2, lg: 3 }} spacing={5}>
            {PHOTOS[city].map((src, i) => {
              const caption = c.photos[i] ?? c.title;
              return (
                <Link
                  key={src}
                  href={src}
                  isExternal
                  display='block'
                  borderRadius='lg'
                  overflow='hidden'
                  position='relative'
                  bg='surface.sunken'
                  _hover={{ transform: 'scale(1.02)' }}
                  transition='all 0.3s'
                >
                  <Box as='img' src={src} alt={caption} loading='lazy' w='100%' h='280px' objectFit='cover' />
                  <Box position='absolute' inset={0} bgGradient='linear(to-b, transparent 55%, blackAlpha.700)' />
                  <Text position='absolute' bottom={4} left={5} right={5} color='white' fontSize='sm' fontWeight={600}>
                    {caption}
                  </Text>
                </Link>
              );
            })}
          </SimpleGrid>
        </Container>
      </Box>

      <Box bg='brand.700' color='white' py={{ base: 12, md: 16 }}>
        <Container maxW='4xl' textAlign='center'>
          <Heading as='h2' size='xl' color='white' mb={4}>
            {t.cities.ctaTitle}
          </Heading>
          <Text fontSize='lg' color='whiteAlpha.800' mb={8}>
            {t.cities.ctaBody}
          </Text>
          <HStack spacing={4} justify='center' flexWrap='wrap'>
            <NextLink href='/telli-kone' passHref legacyBehavior>
              <Button as='a' colorScheme='accent' size='lg' rightIcon={<Icon as={FiArrowRight} />}>
                {t.common.requestCallback}
              </Button>
            </NextLink>
            <Button
              as='a'
              href={`tel:${t.contact.phone}`}
              size='lg'
              variant='outline'
              color='white'
              borderColor='whiteAlpha.500'
              _hover={{ bg: 'whiteAlpha.100' }}
              leftIcon={<Icon as={FiPhone} />}
            >
              {t.contact.phone}
            </Button>
          </HStack>
          <Text mt={8} color='whiteAlpha.700' fontSize='sm'>
            {t.cities.otherAreas}
          </Text>
        </Container>
      </Box>
    </Layout>
  );
}
