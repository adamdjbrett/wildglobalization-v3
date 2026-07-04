# Wild Globalization v3

[![Build and Deploy Eleventy](https://github.com/adamdjbrett/wildglobalization-v3/actions/workflows/xmit-deploy.yml/badge.svg?branch=main)](https://github.com/adamdjbrett/wildglobalization-v3/actions/workflows/xmit-deploy.yml)

Eleventy-powered site for Wild Globalization.

## Stack

- Build Awesome
- Nunjucks templates
- Pagefind search
- GitHub Actions deployment to XMIT
- Eleventy Image for responsive image transforms
- Markdown-it plugins for anchors, attributes, footnotes, figures, and table of contents

## Requirements

- Node.js 20+
- npm

## Local Development

```bash
npm ci
npm run dev
```

## Production Build

```bash
npm run build
```

Build output is generated in `_site`.

## Credits

<!-- credits:start -->
This section is generated from `package.json` and image metadata in `src/content`. Run `npm run update:credits` after changing npm dependencies or image captions.

Thank you to the open-source projects that make this site possible:

- [Eleventy Image](https://www.11ty.dev/docs/plugins/image/) (6.0.4) for image optimization, responsive image output, and WebP generation.
- [Build Awesome](https://www.npmjs.com/package/@awesome.me/buildawesome) (4.0.0-alpha.10) for the Eleventy-powered build system.
- [eleventy-plugin-toc](https://github.com/jdsteinbach/eleventy-plugin-toc) (^1.1.5) for table of contents generation.
- [js-yaml](https://github.com/nodeca/js-yaml) (4.2.0) for YAML data parsing.
- [markdown-it](https://github.com/markdown-it/markdown-it) (^14.2.0) for Markdown rendering.
- [markdown-it-anchor](https://github.com/valeriangalliat/markdown-it-anchor) (^9.2.0) for heading anchors.
- [markdown-it-footnote](https://github.com/markdown-it/markdown-it-footnote) (^4.0.0) for footnote support.
- [markdown-it-image-figures](https://github.com/Antonio-Laguna/markdown-it-image-figures) (2.1.1) for figure and caption handling.

### Development dependencies:

- [Eleventy RSS](https://www.11ty.dev/docs/plugins/rss/) (3.0.0) for feed helpers and Atom/RSS support.
- [markdown-it-attrs](https://github.com/arve0/markdown-it-attrs) (^4.3.1) for Markdown attributes.

### Site services and tools:

- [Pagefind](https://pagefind.app/) for static site search.

### Icon credits:

- [Phosphor Icons](https://phosphoricons.com/) provides the RSS and Explore icons used in the site chrome. Phosphor is a passion project by [Helena Zhang](https://helenazhang.com/) and [Tobias Fried](https://tobiasfried.com/).

### Image credits:

- `/assets/img/2022/05/img4803_500w_836h.png` — Volcanic Explosivity Index diagram comparing eruption sizes. https://commons.wikimedia.org/wiki/File:VEIfigure_en.svg (https://commons.wikimedia.org/wiki/File:VEIfigure_en.svg)
- `/assets/img/2022/05/Notharctus_tenebrosus_AMNH-1024x741.jpg` — Notharctus tenebrosus primate fossil at the American Museum of Natural History. Notharctus tenebrosus, American Museum of Natural History. 49 million years ago. Attribution: Claire Houck, New York City, USA.
- `/assets/img/2022/06/1200px-Geologic_Clock_with_events_and_periods.svg_-1024x982.png` — Geologic clock showing Earth history and major evolutionary events. https://commons.wikimedia.org/w/index.php?curid=11926892 (https://commons.wikimedia.org/w/index.php?curid=11926892.)
- `/assets/img/2022/06/496px-VEIfigure_en.svg_.png` — Volcanic Explosivity Index diagram comparing eruption magnitudes. https://commons.wikimedia.org/wiki/File:VEIfigure_en.svg
- `/assets/img/2022/06/Atlatl.png` — Atlatl spear-throwing tool. https://commons.wikimedia.org/wiki/File:Atlatl.png (https://commons.wikimedia.org/wiki/File:Atlatl.png)
- `/assets/img/2022/06/istockphoto-1284114239-612x612-1.jpg` — Stone cairn in Snaefellsnes, Iceland. A stone cairn in Snaefellsnes, Iceland. Photo Credit Attila Adam.
- `/assets/img/2022/06/Milankovitch-3-ING.jpg` — Diagram of Milankovitch cycles showing changes in Earth's orbit, tilt, and precession. https://commons.wikimedia.org/wiki/File:Milankovitch-cycles_hg.png (https://commons.wikimedia.org/wiki/File:Milankovitch-cycles_hg.png)
- `/assets/img/2022/06/Nativo_do_Novo_Mundo_lancando_flecha_com_o_propulsor_ou_estolica-2.jpg` — Indigenous hunter using an atlatl to throw a spear. https://commons.wikimedia.org/wiki/File:Nativo_do_Novo_Mundo_lan%C3%A7ando_flecha_com_o_propulsor_ou_est%C3%B3lica.jpg (https://commons.wikimedia.org/wiki/File:Nativo_do_Novo_Mundo_lan%C3%A7ando_flecha_com_o_propulsor_o...
- `/assets/img/2022/06/pexels-agung-pandit-wiguna-1128318-1-1024x810.jpg` — Child learning to ride a bicycle with an adult nearby. Photo credit by Agung Pandit Widuna
- `/assets/img/2022/06/pexels-pixabay-416676-1024x512.jpg` — Ocean wave breaking toward shore. Photo Credit: Pixabay
- `/assets/img/2022/06/World_map_of_prehistoric_human_migrations-1.jpg` — World map of prehistoric human migrations based on mitochondrial population genetics. Global composite north-pole centered map of early human migrations as determined by mitochondrial population genetics – numbers and colors reflect millennia before the present. Source: https://en.wikipedia.org/wiki/Huma...
- `/assets/img/2022/07/Apollo-Photo-Earth-from-th-eMoon-iStock-1313489780-1024x675.jpg` — Blue Earth seen from the surface of the Moon. Blue earth seen from the moon surface: Elements of this image are furnished by NASA
- `/assets/img/2022/07/Global-Markets-iStock-Small-2-28-22-959802730.jpg` — Global business network visualization. Global business network, iStock 959802730, 2-28-22.
- `/assets/img/2022/07/image-2.png` — Energy flow chart from raw energy production to useful energy consumption. Source: EIA, Annual Energy Review, 2003[^4]
- `/assets/img/2022/07/image-4.png` — Chauvet Cave painting in France. HTO- Chauvet Cave, France, Public Domain, https://commons.wikimedia.org/w/index.php?curid=9667279
- `/assets/img/2022/10/image-10.png` — Ecological energy pyramid showing energy retained at each trophic level. A pyramid of energy represents how much energy, initially from the sun, is retained or stored in the form of new biomass at each trophic level in an ecosystem. Typically, about 10% of the energy is transferred from one...
- `/assets/img/2022/10/image-12-1024x768.png` — Graph of global average temperature from multiple climate datasets. https://commons.wikimedia.org/wiki/File:20200324_Global_average_temperature_-_NASA-GISS_HadCrut_NOAA_Japan_BerkeleyE.svg; https://upload.wikimedia.org/wikipedia/commons/a/a0/20200324_Global_average_temperature_-_NASA-GI...
- `/assets/img/2022/10/image-13.png` — Ice core temperature chart from GISP2 paleoclimate data. Source: Alley RB (2004) GISP2 Ice Core Temperature and Accumulation Data. IGBP PAGES/World Data Center for Paleoclimatology Data Contribution Series #2004-013. NOAA/NGDC Paleoclimatology Program, Boulder CO, USA. ftp://...
- `/assets/img/2022/10/image-14.png` — Altamira Cave painting in Spain dating to the Upper Paleolithic. Altamira Cave, Spain; earliest painting date to the Upper Paleolithic ~36,000 years ago; Source: iStock, Jesus De Fuensanta, IStock Photo ID 1171354569, 9-9-2019.
- `/assets/img/2022/10/image-3-1024x819.png` — Map of the Yellowstone Caldera and surrounding volcanic features. (1) This 2013 publication by w:United States (https://en.wikipedia.org/wiki/United_States) w:National Park Service (https://en.wikipedia.org/wiki/National_Park_Service) at web posting (http://www.nps.gov/yell/planyourvi...
- `/assets/img/2022/10/image-4.png` — Apollo-style view of Earth from the Moon. Apollo Photo: Earth from the Moon; iStock 1313489780
- `/assets/img/2022/10/image-7.png` — Geologic clock showing Earth's 4.5 billion year history and the late appearance of homini.... Source: WoudloperDerivative work: Hardwigg, Public domain, via Wikimedia Commons; WoudloperDerivative work: Hardwigg, Public domain, via Wikimedia Commons
- `/assets/img/2022/10/Rock-Art-by-the-San-People-at-Giants-Castle-in-Drakensberg-iStock-153956137-1024x681.jpg` — Rock art by the San People at Giants Castle in the Drakensberg, South Africa. Rock art by the San People at Giants Castle in the Drakensberg, South Africa; iStock-153956137; the Drakensberg yields 35,000-40,000 works of San rock art, the world’s largest, yet because of the types of materials used...
- `/assets/img/2022/11/Cairn-Image-iStock-953627974.jpg` — Stone cairn note marker for cumulative human learning. Cairn Note: We’re not equatng “cumulative” with “progress” here. That’s another social science, or philosophical, even ideological query. Whatever human “progress” may be, it can be seen as maximally creative and, at th...
- `/assets/img/2022/11/image.png` — Indigenous hunter using an atlatl to throw a spear. https://commons.wikimedia.org/wiki/File:Nativo_do_Novo_Mundo_lan%C3%A7ando_flecha_com_o_propulsor_ou_est%C3%B3lica.jpg (https://commons.wikimedia.org/wiki/File:Nativo_do_Novo_Mundo_lan%C3%A7ando_flecha_com_o_propulsor_o...
<!-- credits:end -->

## Deploy

Deploys through GitHub Actions workflow `xmit-deploy.yml`.

Required repository secret:

- `XMIT_KEY`

Optional repository variable:

- `XMIT_SITE` (defaults to `wildglobalization.xmit.dev`)

You can also run the workflow manually with `workflow_dispatch` and pass a `site` override.

## CHANGELOG
## TODO
1. interlink with other pages
2. deploy to main domain name
