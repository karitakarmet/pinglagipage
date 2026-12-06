import {
  Box,
  Button,
  Container,
  Heading,
  HStack,
  Icon,
  Link,
  Stack,
  Table,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tr,
} from '@chakra-ui/react';
import NextLink from 'next/link';
import { useRouter } from 'next/router';
import { FiArrowRight, FiPhone } from 'react-icons/fi';
import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import { useT } from '@/lib/useT';
import { DEFAULT_LOCALE, SITE_URL, localeUrl } from '@/lib/site';

// Article: stretch ceiling (pinglagi) vs suspended ceiling (ripplagi).
// Content lives here rather than in lib/translations.ts because it is a one-off long text.

const ARTICLE_PATH = '/pinglagi-vs-ripplagi';
const PUBLISHED = '2026-12-06';
const MODIFIED = '2026-12-06';

type Section = { h: string; p: string[] };
type Content = {
  metaTitle: string;
  description: string;
  title: string;
  intro: string;
  tableTitle: string;
  tableHead: [string, string, string];
  table: [string, string, string][];
  sections: Section[];
  fairTitle: string;
  fair: string[];
  faqTitle: string;
  faq: { q: string; a: string }[];
  ctaTitle: string;
  ctaBody: string;
  ctaButton: string;
  pricesLink: string;
};

const CONTENT: Record<string, Content> = {
  et: {
    metaTitle: 'Pinglagi vs ripplagi – kumb on parem valik? | Pinglagi',
    description:
      'Pinglagi või ripplagi? Võrdleme paigaldust, ruumi kõrgust, hooldust, niiskuskindlust ja hinda. Pinglagi alates 20 €/m² + KM, paigaldus ühe päevaga.',
    title: 'Miks pinglagi on parem kui ripplagi?',
    intro:
      'Kui plaanid kodus uut lage, on kaks levinumat valikut ripplagi ja pinglagi. Mõlemad peidavad ebatasase aluslae ja juhtmed, kuid töö käik, tulemus ja hooldus on väga erinevad. Siin on aus võrdlus, mis aitab otsustada.',
    tableTitle: 'Lühivõrdlus',
    tableHead: ['', 'Pinglagi', 'Ripplagi'],
    table: [
      ['Paigaldus', 'Tavaliselt ühe päevaga', 'Mitu päeva (karkass, plaadid, pahteldus, värvimine)'],
      ['Tolm ja praht', 'Minimaalse tolmuga, mööblit ei pea välja tõstma', 'Lõikamine ja lihvimine tekitavad tolmu'],
      ['Ruumi kõrgus', 'Võtab vaid paar sentimeetrit (valgustitega veidi rohkem)', 'Karkass võtab tavaliselt rohkem kõrgust'],
      ['Pind', 'Ühtlane, ilma vuukide ja pragudeta', 'Plaadivuugid või pahteldatud õmblused, võivad aja jooksul praguneda'],
      ['Niiskus', 'PVC-lagi sobib vannituppa ja kööki', 'Vajab niiskuskindlaid plaate ja hoolikat viimistlust'],
      ['Värvus aja jooksul', 'Ei kolletu, püsib aastaid samasugune', 'Kipub aja jooksul kolletuma'],
      ['Hooldus', 'Minimaalne: ei vaja värvimist, puhastatakse niiske lapiga', 'Vajab aja jooksul ülevärvimist'],
      ['Ligipääs lae taha', 'Piiratud, läbi teenindusluukide või valgustiavade', 'Moodulplaate saab eemaldada'],
    ],
    sections: [
      {
        h: 'Paigaldus ühe päevaga ja minimaalse tolmuga',
        p: [
          'Ripplae tegemine tähendab karkassi ehitamist, plaatide lõikamist, pahteldamist, lihvimist ja värvimist – see võtab mitu päeva ja tekitab palju tolmu. Pinglagi kinnitatakse seinte äärde paigaldatud profiilile ja kile pingutatakse soojendades. Enamik ruume saab valmis ühe päevaga ning mööblit ei pea välja tõstma.',
        ],
      },
      {
        h: 'Säästad ruumi kõrgust',
        p: [
          'Ripplae karkass vajab ruumi, mistõttu lagi tuleb sageli märgatavalt madalam. Pinglae profiil võtab ruumi kõrgusest vaid paar sentimeetrit (süvisvalgustitega veidi rohkem). See on eriti oluline korterites ja madalamates ruumides.',
        ],
      },
      {
        h: 'Ühtlane pind, mis ei pragune',
        p: [
          'Pinglael pole vuuke ega pahteldatud õmblusi, mis aja jooksul praguneda võiksid. Pind jääb aastateks ühtlaseks, ei kolletu ja seda ei pea üle värvima. Valida saab matt, satiin- või läikiva pinna, fotopinglae ja LED-valgustusega lahenduste vahel.',
        ],
      },
      {
        h: 'Sobib ka vannituppa ja kööki',
        p: [
          'PVC-kilest pinglagi ei karda niiskust ega auru, seega sobib see hästi vannituppa, sauna eesruumi ja kööki. Ka naabrite väiksema veeavarii korral võib PVC-lagi vee kinni hoida, kuni see spetsialisti abil ära lastakse.',
        ],
      },
      {
        h: 'Hind',
        p: [
          'Meie pinglae hinnad algavad 20 €/m² + KM (matt), läikiv alates 22 €/m² ja satiin alates 25 €/m². Täpne hind sõltub ruumi suurusest, kujust ja valgustusest. Ripplae puhul lisanduvad tihti pahteldamise ja värvimise kulud ning mitu tööpäeva, nii et lõpphind on sageli lähemal, kui esmapilgul tundub.',
        ],
      },
    ],
    fairTitle: 'Millal on ripplagi parem valik?',
    fair: [
      'Ausalt öeldes on ripplael omad tugevused. Kontorites ja äripindadel, kus lae taga on palju tehnosüsteeme ja nendele on vaja pidevat ligipääsu, on eemaldatavate plaatidega moodulripplagi praktilisem. Suurtes avatud ruumides kasutatakse ripplagesid ka akustika parandamiseks.',
      'Kodudes – elutoas, magamistoas, köögis ja vannitoas – on pinglagi enamasti kiirem, puhtam ja kauem ilus püsiv lahendus.',
    ],
    faqTitle: 'Korduma kippuvad küsimused',
    faq: [
      {
        q: 'Kas pinglagi on kallim kui ripplagi?',
        a: 'Mitte tingimata. Pinglagi maksab meil alates 20 €/m² + KM. Ripplae puhul lisanduvad sageli pahteldamise, lihvimise ja värvimise kulud ning mitu tööpäeva. Küsi tasuta hinnapakkumist, et võrrelda oma ruumi täpset hinda.',
      },
      {
        q: 'Kas pinglagi sobib vannituppa?',
        a: 'Jah, PVC-kilest pinglagi on niiskuskindel ja sobib vannituppa ning kööki.',
      },
      {
        q: 'Kui palju pinglagi ruumi kõrgust võtab?',
        a: 'Tavaliselt vaid paar sentimeetrit. Süvisvalgustite või LED-lahenduste korral veidi rohkem – täpsustame selle mõõdistamisel.',
      },
      {
        q: 'Kas olemasoleva ripplae alla saab pinglae paigaldada?',
        a: 'Sageli küll – profiil kinnitatakse seintele. Hindame olukorra tasuta mõõdistamisel.',
      },
    ],
    ctaTitle: 'Kaalud pinglage või ripplage?',
    ctaBody: 'Tuleme kohale, mõõdame ruumi ja teeme tasuta hinnapakkumise – ilma kohustuseta.',
    ctaButton: 'Küsi tasuta pakkumist',
    pricesLink: 'Vaata pinglae hindu',
  },
  ru: {
    metaTitle: 'Натяжной или подвесной потолок – что лучше? | Pinglagi',
    description:
      'Натяжной или подвесной потолок? Сравниваем монтаж, высоту помещения, уход, влагостойкость и цену. Натяжной потолок от 20 €/м² + НДС, монтаж за один день.',
    title: 'Почему натяжной потолок лучше подвесного?',
    intro:
      'Если вы планируете новый потолок, чаще всего выбирают между подвесным и натяжным. Оба скрывают неровности и провода, но монтаж, результат и уход сильно отличаются. Вот честное сравнение, которое поможет решить.',
    tableTitle: 'Краткое сравнение',
    tableHead: ['', 'Натяжной потолок', 'Подвесной потолок'],
    table: [
      ['Монтаж', 'Обычно за один день', 'Несколько дней (каркас, плиты, шпаклёвка, покраска)'],
      ['Пыль и мусор', 'Минимум пыли, мебель выносить не нужно', 'Резка и шлифовка дают много пыли'],
      ['Высота помещения', 'Всего несколько сантиметров (со светильниками чуть больше)', 'Каркас обычно забирает больше высоты'],
      ['Поверхность', 'Ровная, без швов и трещин', 'Швы между плитами или зашпаклёванные стыки, со временем могут трескаться'],
      ['Влажность', 'ПВХ-потолок подходит для ванной и кухни', 'Нужны влагостойкие плиты и аккуратная отделка'],
      ['Цвет со временем', 'Не желтеет, годами остаётся как новый', 'Со временем желтеет'],
      ['Уход', 'Минимальный: не нужно красить, протирается влажной тряпкой', 'Со временем нужно перекрашивать'],
      ['Доступ за потолок', 'Ограниченный, через сервисные люки или отверстия светильников', 'Модульные плиты можно снять'],
    ],
    sections: [
      {
        h: 'Монтаж за один день и с минимумом пыли',
        p: [
          'Подвесной потолок – это каркас, резка плит, шпаклёвка, шлифовка и покраска: несколько дней работы и много пыли. Натяжной потолок крепится к профилю по периметру стен, а полотно натягивается с подогревом. Большинство помещений готовы за один день, мебель выносить не нужно.',
        ],
      },
      {
        h: 'Сохраняете высоту помещения',
        p: [
          'Каркасу подвесного потолка нужно место, поэтому потолок часто становится заметно ниже. Профиль натяжного потолка забирает всего несколько сантиметров (со встроенными светильниками чуть больше). Это особенно важно в квартирах и невысоких помещениях.',
        ],
      },
      {
        h: 'Ровная поверхность без трещин',
        p: [
          'У натяжного потолка нет швов и зашпаклёванных стыков, которые со временем трескаются. Поверхность остаётся ровной годами, не желтеет, и её не нужно перекрашивать. На выбор – матовый, сатиновый или глянцевый потолок, фотопечать и решения с LED-подсветкой.',
        ],
      },
      {
        h: 'Подходит для ванной и кухни',
        p: [
          'Потолок из ПВХ-плёнки не боится влаги и пара, поэтому хорошо подходит для ванной и кухни. При небольшом затоплении сверху ПВХ-потолок может удержать воду, пока специалист её не сольёт.',
        ],
      },
      {
        h: 'Цена',
        p: [
          'Наши натяжные потолки – от 20 €/м² + НДС (матовый), глянцевый от 22 €/м², сатиновый от 25 €/м². Точная цена зависит от размера и формы помещения и освещения. У подвесного потолка часто добавляются шпаклёвка, покраска и несколько рабочих дней, поэтому итоговая цена нередко ближе, чем кажется.',
        ],
      },
    ],
    fairTitle: 'Когда подвесной потолок лучше?',
    fair: [
      'Честно говоря, у подвесного потолка есть свои плюсы. В офисах и коммерческих помещениях, где за потолком много инженерных систем и к ним нужен постоянный доступ, модульный потолок со съёмными плитами практичнее. В больших открытых помещениях подвесные потолки также используют для улучшения акустики.',
      'Дома – в гостиной, спальне, на кухне и в ванной – натяжной потолок обычно быстрее, чище и дольше остаётся красивым.',
    ],
    faqTitle: 'Частые вопросы',
    faq: [
      {
        q: 'Натяжной потолок дороже подвесного?',
        a: 'Не обязательно. У нас натяжной потолок от 20 €/м² + НДС. К подвесному потолку часто добавляются шпаклёвка, шлифовка, покраска и несколько рабочих дней. Запросите бесплатный расчёт для вашего помещения.',
      },
      {
        q: 'Подходит ли натяжной потолок для ванной?',
        a: 'Да, потолок из ПВХ-плёнки влагостойкий и подходит для ванной и кухни.',
      },
      {
        q: 'Сколько высоты забирает натяжной потолок?',
        a: 'Обычно всего несколько сантиметров. Со встроенными светильниками или LED – чуть больше; уточним при замере.',
      },
      {
        q: 'Можно ли установить натяжной потолок под существующий подвесной?',
        a: 'Часто да – профиль крепится к стенам. Оценим ситуацию на бесплатном замере.',
      },
    ],
    ctaTitle: 'Выбираете между натяжным и подвесным потолком?',
    ctaBody: 'Приедем, сделаем замер и бесплатный расчёт стоимости – без обязательств.',
    ctaButton: 'Получить бесплатное предложение',
    pricesLink: 'Цены на натяжные потолки',
  },
  en: {
    metaTitle: 'Stretch ceiling vs suspended ceiling – which is better? | Pinglagi',
    description:
      'Stretch ceiling or suspended ceiling? We compare installation, room height, maintenance, moisture resistance and price. Stretch ceilings from €20/m² + VAT, installed in one day.',
    title: 'Why a stretch ceiling beats a suspended ceiling',
    intro:
      'If you are planning a new ceiling, the two most common options are a suspended ceiling and a stretch ceiling. Both hide an uneven ceiling and cables, but installation, finish and upkeep are very different. Here is an honest comparison to help you decide.',
    tableTitle: 'Quick comparison',
    tableHead: ['', 'Stretch ceiling', 'Suspended ceiling'],
    table: [
      ['Installation', 'Usually one day', 'Several days (frame, boards, filling, painting)'],
      ['Dust and mess', 'Minimal dust, furniture can stay', 'Cutting and sanding create dust'],
      ['Room height', 'Only a few centimetres (a bit more with lights)', 'The frame usually takes more height'],
      ['Surface', 'Seamless, no cracks', 'Board joints or filled seams that can crack over time'],
      ['Moisture', 'PVC ceilings suit bathrooms and kitchens', 'Needs moisture-resistant boards and careful finishing'],
      ['Colour over time', 'Does not yellow, stays the same for years', 'Tends to yellow over time'],
      ['Upkeep', 'Minimal: no painting, wipe with a damp cloth', 'Needs repainting over time'],
      ['Access above', 'Limited, through service hatches or light openings', 'Modular tiles can be removed'],
    ],
    sections: [
      {
        h: 'Installed in one day, with minimal dust',
        p: [
          'A suspended ceiling means building a frame, cutting boards, filling, sanding and painting – several days of work and a lot of dust. A stretch ceiling is fixed to a profile along the walls and the membrane is tensioned with heat. Most rooms are finished in one day and furniture can stay in place.',
        ],
      },
      {
        h: 'Keep your room height',
        p: [
          'A suspended ceiling frame needs space, so the ceiling often ends up noticeably lower. A stretch ceiling profile takes only a few centimetres (a little more with recessed lights) – especially important in apartments and lower rooms.',
        ],
      },
      {
        h: 'A seamless surface that does not crack',
        p: [
          'A stretch ceiling has no joints or filled seams that crack over time, it does not yellow, and it never needs repainting. Choose matte, satin or gloss, a printed ceiling or LED lighting.',
        ],
      },
      {
        h: 'Suitable for bathrooms and kitchens',
        p: [
          'A PVC stretch ceiling is not affected by moisture or steam. In a small leak from upstairs, a PVC ceiling can hold the water until a specialist drains it.',
        ],
      },
      {
        h: 'Price',
        p: [
          'Our stretch ceilings start from €20/m² + VAT (matte), gloss from €22/m² and satin from €25/m². The exact price depends on the room size, shape and lighting. A suspended ceiling often adds filling, painting and several working days, so the final price is often closer than it first seems.',
        ],
      },
    ],
    fairTitle: 'When is a suspended ceiling the better choice?',
    fair: [
      'To be fair, suspended ceilings have their strengths. In offices and commercial spaces with lots of building services above the ceiling that need regular access, a modular ceiling with removable tiles is more practical. Large open spaces also use them to improve acoustics.',
      'At home – living rooms, bedrooms, kitchens and bathrooms – a stretch ceiling is usually faster, cleaner and stays looking good for longer.',
    ],
    faqTitle: 'Frequently asked questions',
    faq: [
      {
        q: 'Is a stretch ceiling more expensive than a suspended ceiling?',
        a: 'Not necessarily. Our stretch ceilings start from €20/m² + VAT. A suspended ceiling often adds filling, sanding, painting and several working days. Ask for a free quote for your room.',
      },
      { q: 'Can a stretch ceiling go in a bathroom?', a: 'Yes, PVC stretch ceilings are moisture-resistant and suit bathrooms and kitchens.' },
      {
        q: 'How much room height does a stretch ceiling take?',
        a: 'Usually only a few centimetres; a bit more with recessed or LED lighting – we confirm this when measuring.',
      },
      {
        q: 'Can a stretch ceiling be installed below an existing suspended ceiling?',
        a: 'Often yes – the profile is fixed to the walls. We assess it during the free measurement.',
      },
    ],
    ctaTitle: 'Choosing between a stretch and a suspended ceiling?',
    ctaBody: 'We come to measure and give you a free quote – no obligation.',
    ctaButton: 'Get a free quote',
    pricesLink: 'See stretch ceiling prices',
  },
};

export default function PinglagiVsRipplagi() {
  const t = useT();
  const { locale = DEFAULT_LOCALE } = useRouter();
  const c = CONTENT[locale] ?? CONTENT[DEFAULT_LOCALE];
  const url = localeUrl(ARTICLE_PATH, locale);

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: c.title,
      description: c.description,
      inLanguage: locale,
      datePublished: PUBLISHED,
      dateModified: MODIFIED,
      mainEntityOfPage: url,
      image: `${SITE_URL}/og-image.jpg`,
      author: { '@type': 'Organization', name: t.brand, url: SITE_URL },
      publisher: { '@type': 'Organization', name: t.brand, logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo-pinglagi-2.svg` } },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: c.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ];

  return (
    <Layout metaTitle={c.metaTitle} description={c.description} jsonLd={jsonLd}>
      <PageHeader title={c.title} intro={c.intro} />

      <Container maxW='4xl' py={{ base: 12, md: 16 }}>
        <Heading as='h2' size='lg' color='brand.700' mb={6}>
          {c.tableTitle}
        </Heading>
        <Box overflowX='auto' mb={{ base: 12, md: 16 }} bg='surface.raised' borderRadius='lg' boxShadow='sm'>
          <Table size='md'>
            <Thead>
              <Tr>
                {c.tableHead.map((h, i) => (
                  <Th key={i} color={i === 1 ? 'brand.700' : 'ink.500'} fontSize='sm'>
                    {h}
                  </Th>
                ))}
              </Tr>
            </Thead>
            <Tbody>
              {c.table.map((row) => (
                <Tr key={row[0]}>
                  <Td fontWeight={600} color='ink.900' verticalAlign='top'>
                    {row[0]}
                  </Td>
                  <Td color='ink.700' verticalAlign='top' fontWeight={500}>
                    {row[1]}
                  </Td>
                  <Td color='ink.500' verticalAlign='top'>
                    {row[2]}
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </Box>

        <Stack spacing={{ base: 10, md: 12 }}>
          {c.sections.map((s) => (
            <Box key={s.h}>
              <Heading as='h2' size='lg' color='brand.700' mb={4}>
                {s.h}
              </Heading>
              {s.p.map((p, i) => (
                <Text key={i} fontSize={{ base: 'md', md: 'lg' }} color='ink.700' lineHeight='1.8' mb={3}>
                  {p}
                </Text>
              ))}
            </Box>
          ))}

          <Box bg='brand.50' p={{ base: 6, md: 8 }} borderRadius='lg'>
            <Heading as='h2' size='md' color='brand.700' mb={4}>
              {c.fairTitle}
            </Heading>
            {c.fair.map((p, i) => (
              <Text key={i} color='ink.700' lineHeight='1.8' mb={3}>
                {p}
              </Text>
            ))}
          </Box>

          <Box>
            <Heading as='h2' size='lg' color='brand.700' mb={6}>
              {c.faqTitle}
            </Heading>
            <Stack spacing={5}>
              {c.faq.map((f) => (
                <Box key={f.q}>
                  <Heading as='h3' size='sm' color='ink.900' mb={2}>
                    {f.q}
                  </Heading>
                  <Text color='ink.700' lineHeight='1.7'>
                    {f.a}
                  </Text>
                </Box>
              ))}
            </Stack>
          </Box>

          <NextLink href='/pinglae-hind' passHref legacyBehavior>
            <Link color='brand.700' fontWeight={600} display='inline-flex' alignItems='center' gap={2}>
              {c.pricesLink} <Icon as={FiArrowRight} />
            </Link>
          </NextLink>
        </Stack>
      </Container>

      <Box bg='brand.700' color='white' py={{ base: 12, md: 16 }}>
        <Container maxW='4xl' textAlign='center'>
          <Heading as='h2' size='xl' color='white' mb={4}>
            {c.ctaTitle}
          </Heading>
          <Text fontSize='lg' color='whiteAlpha.800' mb={8}>
            {c.ctaBody}
          </Text>
          <HStack spacing={4} justify='center' flexWrap='wrap'>
            <NextLink href='/kontakt' passHref legacyBehavior>
              <Button as='a' colorScheme='accent' size='lg' rightIcon={<Icon as={FiArrowRight} />}>
                {c.ctaButton}
              </Button>
            </NextLink>
            <Button
              as='a'
              href={`tel:${t.contact.phone.replace(/\s/g, '')}`}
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
        </Container>
      </Box>
    </Layout>
  );
}
