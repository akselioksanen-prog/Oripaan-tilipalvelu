export type Service = { id: string; name: string; detail: string; tone: 'lilac' | 'sage' | 'cream' }

export const company = {
  name: 'Oripään Tilipalvelu', phone: '02 721 7200', phoneHref: '+35827217200', email: 'info@oripaantilipalvelu.fi',
  address: ['Turuntie 3 A 3', '32500 ORIPÄÄ'], fax: '02 721 7209', hours: 'ma–pe klo 8.00–15.30', businessId: '1339055-4',
}

export const services: Service[] = [
  { id: 'kirjanpito', name: 'Yrityksen, maatalouden ja yhdistyksen kirjanpito', detail: 'Kirjanpito yrityksille, maataloudelle ja yhdistyksille.', tone: 'lilac' },
  { id: 'palkanlaskenta', name: 'Palkanlaskenta', detail: 'Palkanlaskennan palvelut.', tone: 'sage' },
  { id: 'laskutus', name: 'Laskutuspalvelut', detail: 'Laskutukseen liittyvät palvelut.', tone: 'cream' },
  { id: 'alv', name: 'Alv-asiat', detail: 'Arvonlisäverotukseen liittyvät asiat.', tone: 'sage' },
  { id: 'maatalouden-tuki', name: 'Maatalouden tukipalvelut', detail: 'Maatalouden tukipalvelut.', tone: 'lilac' },
  { id: 'tilinpaatokset', name: 'Tilinpäätökset', detail: 'Tilinpäätöksiin liittyvät palvelut.', tone: 'cream' },
  { id: 'veroilmoitukset', name: 'Veroilmoitukset', detail: 'Veroilmoituksiin liittyvät palvelut.', tone: 'lilac' },
  { id: 'yritysasiat', name: 'Yrityksen perustamis-, muutos- ja lopettamisasiat', detail: 'Yrityksen elinkaaren eri vaiheisiin liittyvät asiat.', tone: 'sage' },
  { id: 'neuvonta', name: 'Neuvonta ja ohjaus', detail: 'Neuvontaa ja ohjausta taloushallinnon asioissa.', tone: 'cream' },
]
