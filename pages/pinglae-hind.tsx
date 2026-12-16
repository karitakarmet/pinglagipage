import {
  Box,
  Container,
  Heading,
  SimpleGrid,
  Stack,
  Text,
  VStack,
  HStack,
  Button,
  Icon,
} from '@chakra-ui/react';
import NextLink from 'next/link';
import { FiArrowRight, FiCheck } from 'react-icons/fi';
import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import CallbackForm from '@/components/CallbackForm';
import Reviews from '@/components/Reviews';
import { useT } from '@/lib/useT';

export default function Pricing() {
  const t = useT();

  return (
    <Layout metaTitle={t.seo.pricing.title} description={t.seo.pricing.description}>
      <PageHeader title={t.pricing.title} intro={t.pricing.heroBody} />

      <Container maxW='6xl' py={{ base: 12, md: 16 }}>
        {/* Starting prices (same figures as Google Business Profile and Google Ads price assets) */}
        <Box mb={{ base: 16, md: 20 }}>
          <Heading as='h2' size='xl' mb={{ base: 6, md: 8 }} color='brand.700'>
            {t.pricing.fromTitle}
          </Heading>
          <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6} mb={6}>
            {t.pricing.fromItems.map((item) => (
              <VStack
                key={item.name}
                align='start'
                spacing={1}
                p={6}
                bg='surface.raised'
                borderRadius='lg'
                boxShadow='sm'
              >
                <Text color='ink.700' fontWeight={600}>
                  {item.name}
                </Text>
                <Text color='brand.700' fontSize='2xl' fontWeight={700} whiteSpace='nowrap'>
                  {item.price}
                </Text>
              </VStack>
            ))}
          </SimpleGrid>
          <Text color='ink.500' fontSize='sm' lineHeight='1.6'>
            {t.pricing.fromNote}
          </Text>
        </Box>

        {/* Pricing Factors Section */}
        <Box mb={{ base: 16, md: 20 }}>
          <Heading as='h2' size='xl' mb={{ base: 8, md: 10 }} color='brand.700'>
            {t.pricing.factorsTitle}
          </Heading>
          <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={8}>
            {t.pricing.factors.map((factor, idx) => (
              <VStack
                key={idx}
                align='start'
                spacing={3}
                p={6}
                bg='surface.raised'
                borderRadius='lg'
                boxShadow='sm'
                transition='all 0.3s ease'
                _hover={{ boxShadow: 'md', transform: 'translateY(-2px)' }}
              >
                <Heading as='h3' size='sm' color='brand.700'>
                  {factor.title}
                </Heading>
                <Text color='ink.700' lineHeight='1.6' fontSize='md'>
                  {factor.body}
                </Text>
              </VStack>
            ))}
          </SimpleGrid>
        </Box>

        {/* Process Section */}
        <Box
          mb={{ base: 16, md: 20 }}
          bg='surface.raised'
          p={{ base: 6, md: 8 }}
          borderRadius='lg'
        >
          <Heading as='h2' size='xl' mb={{ base: 8, md: 10 }} color='brand.700'>
            {t.pricing.processTitle}
          </Heading>
          <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={4}>
            {t.pricing.processItems.map((item, idx) => (
              <VStack key={idx} align='center' spacing={3}>
                <Box
                  w='40px'
                  h='40px'
                  borderRadius='full'
                  bg='accent.500'
                  display='flex'
                  alignItems='center'
                  justifyContent='center'
                  color='white'
                  fontWeight={700}
                  fontSize='lg'
                >
                  {idx + 1}
                </Box>
                <Text textAlign='center' fontWeight={500} color='ink.700'>
                  {item}
                </Text>
              </VStack>
            ))}
          </SimpleGrid>
        </Box>

        {/* Why Request Quote Section */}
        <Box mb={{ base: 16, md: 20 }}>
          <Heading as='h2' size='xl' mb={{ base: 6, md: 8 }} color='brand.700'>
            {t.pricing.whyTitle}
          </Heading>
          <Text
            fontSize='lg'
            color='ink.700'
            mb={{ base: 8, md: 10 }}
            lineHeight='1.8'
          >
            {t.pricing.whyBody}
          </Text>
          <HStack spacing={6} flexWrap='wrap'>
            {t.pricing.benefitsLabel.map((benefit, idx) => (
              <HStack key={idx} spacing={2}>
                <Icon as={FiCheck} color='accent.500' boxSize={6} />
                <Text fontWeight={600} color='ink.700'>
                  {benefit}
                </Text>
              </HStack>
            ))}
          </HStack>
        </Box>

        {/* Google reviews */}
        <Box mb={{ base: 8, md: 10 }}>
          <Reviews bg='transparent' />
        </Box>

        {/* CTA and Form Section */}
        <Box bg='brand.50' p={{ base: 8, md: 12 }} borderRadius='lg'>
          <Heading
            as='h2'
            size='lg'
            mb={{ base: 8, md: 10 }}
            color='brand.700'
            textAlign='center'
          >
            {t.pricing.cta}
          </Heading>
          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={10}>
            <CallbackForm />
            <VStack spacing={6} justify='center'>
              <Box>
                <Text fontSize='sm' color='ink.500' fontWeight={600} mb={2}>
                  {t.common.ourServices}
                </Text>
                <Heading as='h3' size='md' color='brand.700' mb={4}>
                  {t.home.ctaBannerTitle}
                </Heading>
                <Text fontSize='md' color='ink.700' mb={6} lineHeight='1.6'>
                  {t.home.ctaBannerBody}
                </Text>
                <NextLink href='/pinglae-tuubid' passHref legacyBehavior>
                  <Button
                    as='a'
                    colorScheme='accent'
                    size='lg'
                    rightIcon={<Icon as={FiArrowRight} />}
                  >
                    {t.home.typesTitle}
                  </Button>
                </NextLink>
              </Box>
            </VStack>
          </SimpleGrid>
        </Box>
      </Container>
    </Layout>
  );
}
