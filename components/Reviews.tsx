import { Box, Container, Heading, HStack, Icon, Link, SimpleGrid, Text, VStack } from '@chakra-ui/react';
import { useRouter } from 'next/router';
import { FiStar, FiExternalLink } from 'react-icons/fi';

// Real Google reviews of the Pinglagi Business Profile (copied from Google, December 2026).
// Estonian text is the original; Russian and English are our translations and are labelled as such.
// When new reviews come in, add them here.
const REVIEWS: { name: string; et: string; ru: string; en: string }[] = [
  {
    name: 'Karina P.',
    et: 'Saime väga ilusad pinglaed tervele korterile. Kõik näeb välja väga loomulik. Valik väga lai, ise valisime mattlaed. Samuti saime ka väga stiilsed kohtvalgustid. Suured tänud meeldiva koostöö eest! 🙂',
    ru: 'Получили очень красивые натяжные потолки во всю квартиру. Всё выглядит очень естественно. Выбор очень большой, мы выбрали матовые потолки. Также получили очень стильные точечные светильники. Большое спасибо за приятное сотрудничество! 🙂',
    en: 'We got very beautiful stretch ceilings for the whole apartment. Everything looks very natural. The selection is very wide – we chose matte ceilings. We also got very stylish spotlights. Many thanks for the pleasant cooperation! 🙂',
  },
  {
    name: 'Margit L.',
    et: 'Väga rahul töö ja lõpptulemusega! Pinglagi jäi väga ilus ja kvaliteetne. Soovitan kindlasti!',
    ru: 'Очень довольна работой и результатом! Натяжной потолок получился очень красивым и качественным. Однозначно рекомендую!',
    en: 'Very happy with the work and the end result! The stretch ceiling turned out very beautiful and high quality. Definitely recommend!',
  },
  {
    name: 'Jelena K.',
    et: 'Väga kiire ja kvaliteetne töö! Olen väga rahul!',
    ru: 'Очень быстрая и качественная работа! Я очень довольна!',
    en: 'Very fast and high-quality work! I am very satisfied!',
  },
];

const GOOGLE_URL = 'https://www.google.com/search?q=Pinglagi+pinglaed';

const LABELS: Record<string, { title: string; intro: string; google: string; translated: string }> = {
  et: {
    title: 'Mida kliendid ütlevad',
    intro: 'Päris arvustused meie Google’i profiililt',
    google: 'Vaata arvustusi Google’is',
    translated: '',
  },
  ru: {
    title: 'Отзывы клиентов',
    intro: 'Настоящие отзывы из нашего профиля Google',
    google: 'Смотреть отзывы в Google',
    translated: 'Перевод с эстонского',
  },
  en: {
    title: 'What our customers say',
    intro: 'Real reviews from our Google profile',
    google: 'See reviews on Google',
    translated: 'Translated from Estonian',
  },
};

export default function Reviews({ bg = 'surface.base' }: { bg?: string }) {
  const { locale = 'et' } = useRouter();
  const key = (locale in LABELS ? locale : 'et') as 'et' | 'ru' | 'en';
  const l = LABELS[key];

  return (
    <Box bg={bg} py={{ base: 12, md: 16 }}>
      <Container maxW='6xl'>
        <VStack spacing={2} mb={{ base: 8, md: 10 }} textAlign='center'>
          <Heading as='h2' size='xl' color='brand.700'>
            {l.title}
          </Heading>
          <Text color='ink.500'>{l.intro}</Text>
        </VStack>

        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6}>
          {REVIEWS.map((r) => (
            <VStack
              key={r.name}
              as='figure'
              align='start'
              spacing={4}
              p={6}
              bg='surface.raised'
              borderRadius='lg'
              boxShadow='sm'
              h='100%'
            >
              <HStack spacing={1} aria-label='5/5'>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Icon key={i} as={FiStar} color='accent.500' fill='currentColor' boxSize={4} />
                ))}
              </HStack>
              <Text as='blockquote' color='ink.700' lineHeight='1.7' flex='1'>
                “{r[key]}”
              </Text>
              <Box as='figcaption'>
                <Text fontWeight={600} color='ink.900'>
                  {r.name}
                </Text>
                <Text fontSize='sm' color='ink.500'>
                  Google{l.translated ? ` · ${l.translated}` : ''}
                </Text>
              </Box>
            </VStack>
          ))}
        </SimpleGrid>

        <Box textAlign='center' mt={8}>
          <Link
            href={GOOGLE_URL}
            isExternal
            color='brand.700'
            fontWeight={600}
            display='inline-flex'
            alignItems='center'
            gap={2}
          >
            {l.google} <Icon as={FiExternalLink} />
          </Link>
        </Box>
      </Container>
    </Box>
  );
}
