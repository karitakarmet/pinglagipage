import { Box, Container, Heading, Link, List, ListItem, Stack, Text } from '@chakra-ui/react';
import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import { useT } from '@/lib/useT';

export default function PrivacyPolicy() {
  const t = useT();

  return (
    <Layout metaTitle={t.seo.privacy.title} description={t.seo.privacy.description}>
      <PageHeader title={t.privacyPolicy.title} intro={t.privacyPolicy.lastUpdated} />

      <Container maxW='4xl' py={{ base: 12, md: 16 }}>
        <Box bg='surface.raised' borderRadius='xl' p={{ base: 6, md: 10 }} boxShadow='sm'>
          <Text color='ink.700' fontSize='lg' lineHeight='1.8' mb={8}>
            {t.privacyPolicy.intro}
          </Text>

          <Stack spacing={8}>
            {t.privacyPolicy.sections.map((section, index) => (
              <Box key={`${section.title}-${index}`}>
                <Heading as='h2' size='md' color='brand.700' mb={4}>
                  {section.title}
                </Heading>

                {section.paragraphs.map((paragraph, paragraphIndex) => (
                  <Text
                    key={`${section.title}-paragraph-${paragraphIndex}`}
                    color='ink.700'
                    lineHeight='1.8'
                    mb={section.bullets.length > 0 ? 2 : 0}
                  >
                    {paragraph}
                  </Text>
                ))}

                {section.bullets.length > 0 && (
                  <List spacing={2} pl={6} mt={3} listStyleType='disc'>
                    {section.bullets.map((bullet, bulletIndex) => (
                      <ListItem
                        key={`${section.title}-bullet-${bulletIndex}`}
                        color='ink.700'
                        lineHeight='1.7'
                      >
                        {bullet}
                      </ListItem>
                    ))}
                  </List>
                )}
              </Box>
            ))}
          </Stack>
        </Box>

        <Box mt={10} p={6} bg='brand.50' borderRadius='lg'>
          <Heading as='h2' size='md' color='brand.700' mb={3}>
            {t.privacyPolicy.contactTitle}
          </Heading>
          <Text color='ink.700' lineHeight='1.7'>
            <Link href={`mailto:${t.privacyPolicy.contactEmail}`} color='brand.700' fontWeight={600}>
              {t.privacyPolicy.contactEmail}
            </Link>
          </Text>
          <Text color='ink.700' lineHeight='1.7' mt={2}>
            <Link href={t.privacyPolicy.contactWebsite} color='brand.700' fontWeight={600} isExternal>
              {t.privacyPolicy.contactWebsite}
            </Link>
          </Text>
        </Box>
      </Container>
    </Layout>
  );
}
