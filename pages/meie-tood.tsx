import { Box, Container, SimpleGrid, Text, Link } from '@chakra-ui/react';
import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import { useT } from '@/lib/useT';

// Photos of finished projects (public/gallery). Captions come from translations (gallery.items), same order.
const photos = [
  '/gallery/projekt-5.webp',
  '/gallery/projekt-2.webp',
  '/gallery/projekt-1.webp',
  '/gallery/projekt-3.webp',
  '/gallery/projekt-4.webp',
];

export default function Gallery() {
  const t = useT();

  return (
    <Layout metaTitle={t.seo.gallery.title} description={t.seo.gallery.description}>
      <PageHeader title={t.gallery.title} intro={t.gallery.intro} />

      <Container maxW="6xl" py={{ base: 12, md: 16 }}>
        <SimpleGrid columns={{ base: 1, sm: 2, lg: 3 }} spacing={5}>
          {photos.map((src, i) => {
            const caption = t.gallery.items[i] ?? `${t.gallery.placeholder} ${i + 1}`;
            return (
              <Link
                key={src}
                href={src}
                isExternal
                display="block"
                borderRadius="lg"
                overflow="hidden"
                position="relative"
                bg="surface.sunken"
                _hover={{ transform: 'scale(1.02)' }}
                transition="all 0.3s"
              >
                <Box
                  as="img"
                  src={src}
                  alt={caption}
                  loading="lazy"
                  w="100%"
                  h="280px"
                  objectFit="cover"
                />
                <Box
                  position="absolute"
                  inset={0}
                  bgGradient="linear(to-b, transparent 55%, blackAlpha.700)"
                />
                <Text
                  position="absolute"
                  bottom={4}
                  left={5}
                  right={5}
                  color="white"
                  fontSize="sm"
                  fontWeight={600}
                >
                  {caption}
                </Text>
              </Link>
            );
          })}
        </SimpleGrid>
      </Container>
    </Layout>
  );
}
