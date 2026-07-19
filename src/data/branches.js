import ayvalikImage from '../assets/branches/ayvalik.png'
import edremitImage from '../assets/branches/edremit.png'
import ezineImage from '../assets/branches/ezine.png'
import izmirImage from '../assets/branches/izmir-merkez.png'
import canakkale1 from '../assets/branches/canakkale/canakkale-1.png'
import canakkale2 from '../assets/branches/canakkale/canakkale-2.png'
import canakkale3 from '../assets/branches/canakkale/canakkale-3.png'
import canakkale4 from '../assets/branches/canakkale/canakkale-4.png'
import canakkale5 from '../assets/branches/canakkale/canakkale-5.png'
import biga1 from '../assets/branches/biga/biga-1.png'
import biga2 from '../assets/branches/biga/biga-2.png'
import biga3 from '../assets/branches/biga/biga-3.png'
import biga4 from '../assets/branches/biga/biga-4.png'
import biga5 from '../assets/branches/biga/biga-5.png'
import biga6 from '../assets/branches/biga/biga-6.png'
import biga7 from '../assets/branches/biga/biga-7.png'
import biga8 from '../assets/branches/biga/biga-8.png'

const bigaGallery = [biga1, biga2, biga3, biga4, biga5, biga6, biga7, biga8]
const canakkaleGallery = [canakkale1, canakkale2, canakkale3, canakkale4, canakkale5]

export const branches = [
  {
    slug: 'izmir-merkez',
    name: 'İzmir Merkez Şubesi',
    coordinates: [38.4468, 27.2950],
    image: izmirImage,
    regions:
      'Çandarlı, Dikili, Salihleraltı, Altınova, Ayvalık, Sarımsaklı, Gömeç, Burhaniye, Havran, Edremit, Akçay, Güre, Altınoluk, Küçükkuyu, Ezine, Bayramiç, Kepez, Çanakkale, Lapseki, Biga, Çan, Yenice',
    phones: ['0 232 478 26 98', '0 232 478 11 78', '0 232 478 30 87'],
    contacts: [
      { name: 'Gökhan Karakuş', phone: '0 (530) 425 18 63' },
      { name: 'Ayhan Karğın', phone: '0 (544) 878 26 98' },
      { name: 'Mert Karğın' , phone: '0 (552) 850 10 65' },
      { name: 'Şenol Kök' , phone  : '0(501) 678 11 78'},
    ],
    address: 'Yeşilçam Mah. Kemalpaşa Cad. Ambarlar Sit. No:352/2A, Bornova / İzmir',
  },
  {
    slug: 'canakkale',
    name: 'Çanakkale Şubesi',
    coordinates: [40.1467, 26.4086],
    image: canakkale1,
    gallery: canakkaleGallery,
    regions: 'Çanakkale, Kepez, Lapseki, Umurbey, Çardak, Dardanos',
    phones: ['0 286 217 98 95'],
    contacts: [
      {name: 'Metin Akyüz' , phone: '0 (543) 580 82 39'},
    ],
    address: 'Kamyon Garajı No:23, Merkez / Çanakkale',
  },
  {
    slug: 'edremit',
    name: 'Edremit Şubesi',
    coordinates: [39.5968, 27.0237],
    image: edremitImage,
    regions: 'Gömeç, Havran, Burhaniye, Edremit, Güre, Altınoluk, Akçay, Küçükkuyu',
    phones: ['0 266 324 34 10', '0 266 502 47 42', '0 532 057 27 42'],
    contacts: [
      {name: 'Osman Ulus' , phone: '0 (532) 057 27 42'},
    ],
    address: 'Zeytinli Mh. 28371 Sk. No:2E, Edremit / Balıkesir',
  },
  {
    slug: 'ayvalik',
    name: 'Ayvalık Şubesi',
    coordinates: [39.3181, 26.6935],
    image: ayvalikImage,
    regions: 'Çandarlı, Dikili, Salihleraltı, Küçükköy, Sarımsaklı, Altınova, Ayvalık',
    phones: ['0 537 315 63 90'],
    contacts: [{ name: 'Salih Durmaz', phone: '0 537 315 63 90' }],
    address: 'Ayvalık / Balıkesir',
  },
  {
    slug: 'biga',
    name: 'Biga Şubesi',
    coordinates: [40.2286, 27.2422],
    image: biga1,
    gallery: bigaGallery,
    regions: 'Biga, Balıklıçeşme, Karabiga, Çan, Yenice, Etili',
    phones: ['0 534 700 37 09'],
    contacts: [{ name: 'Dilek Bekel Aktuğ', phone: '0 (539) 552 63 33' }],
    address: 'İstiklal Mah. Kıbrıs Şehileri Caddesi, Sanayi 13.Sokak No:1 ,Biga / Çanakkale',
  },
  {
    slug: 'ezine',
    name: 'Ezine Şubesi',
    coordinates: [39.7854, 26.3402],
    image: ezineImage,
    regions: 'Ayvacık, Assos, Mahmudiye, Geyikli, Ezine, Türkmenli, Bayramiç, Gökçalı, Akçapınar, Evciler',
    phones: ['0 286 618 22 32'],
    contacts: [{ name: 'Hakkı Elmas', phone: '0 (532)585 16 11' }],
    address: 'Kamyon Garajı İçi, Ezine / Çanakkale',
  },
]

export const getBranchBySlug = (slug) => branches.find((branch) => branch.slug === slug)
