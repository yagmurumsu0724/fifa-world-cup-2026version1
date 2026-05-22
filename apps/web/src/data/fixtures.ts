export interface Fixture {
  id: string;
  dateStr: string; // "11 Haziran Perşembe" vb
  time: string; // "22:00"
  group: string;
  homeTeam: string;
  awayTeam: string;
  homeFlag: string;
  awayFlag: string;
  isoDate: string; // Google Calendar entegrasyonu için (ISO string)
}

const getFlag = (team: string) => {
  const flags: Record<string, string> = {
    'Meksika': '🇲🇽', 'Güney Afrika': '🇿🇦',
    'Güney Kore': '🇰🇷', 'Çekya': '🇨🇿',
    'Kanada': '🇨🇦', 'Bosna Hersek': '🇧🇦',
    'ABD': '🇺🇸', 'Paraguay': '🇵🇾',
    'Katar': '🇶🇦', 'İsviçre': '🇨🇭',
    'Brezilya': '🇧🇷', 'Fas': '🇲🇦',
    'Haiti': '🇭🇹', 'İskoçya': '🏴󠁧󠁢󠁳󠁣󠁴󠁿',
    'Avustralya': '🇦🇺', 'Türkiye': '🇹🇷', 'TÜRKİYE': '🇹🇷',
    'Almanya': '🇩🇪', 'Curaçao': '🇨🇼',
    'Hollanda': '🇳🇱', 'Japonya': '🇯🇵',
    'Fildişi Sahili': '🇨🇮', 'Ekvador': '🇪🇨',
    'İsveç': '🇸🇪', 'Tunus': '🇹🇳',
    'İspanya': '🇪🇸', 'Yeşil Burun Adaları': '🇨🇻',
    'Belçika': '🇧🇪', 'Mısır': '🇪🇬',
    'Suudi Arabistan': '🇸🇦'
  };
  return flags[team] || '🏳️';
};

export const FIXTURES: Fixture[] = [
  { id: 'm1', dateStr: '11 Haziran Perşembe', time: '22:00', group: 'Grup A', homeTeam: 'Meksika', awayTeam: 'Güney Afrika', homeFlag: getFlag('Meksika'), awayFlag: getFlag('Güney Afrika'), isoDate: '2026-06-11T22:00:00+03:00' },
  { id: 'm2', dateStr: '12 Haziran Cuma', time: '05:00', group: 'Grup A', homeTeam: 'Güney Kore', awayTeam: 'Çekya', homeFlag: getFlag('Güney Kore'), awayFlag: getFlag('Çekya'), isoDate: '2026-06-12T05:00:00+03:00' },
  { id: 'm3', dateStr: '12 Haziran Cuma', time: '22:00', group: 'Grup B', homeTeam: 'Kanada', awayTeam: 'Bosna Hersek', homeFlag: getFlag('Kanada'), awayFlag: getFlag('Bosna Hersek'), isoDate: '2026-06-12T22:00:00+03:00' },
  { id: 'm4', dateStr: '13 Haziran Cumartesi', time: '04:00', group: 'Grup D', homeTeam: 'ABD', awayTeam: 'Paraguay', homeFlag: getFlag('ABD'), awayFlag: getFlag('Paraguay'), isoDate: '2026-06-13T04:00:00+03:00' },
  { id: 'm5', dateStr: '13 Haziran Cumartesi', time: '22:00', group: 'Grup B', homeTeam: 'Katar', awayTeam: 'İsviçre', homeFlag: getFlag('Katar'), awayFlag: getFlag('İsviçre'), isoDate: '2026-06-13T22:00:00+03:00' },
  { id: 'm6', dateStr: '14 Haziran Pazar', time: '01:00', group: 'Grup C', homeTeam: 'Brezilya', awayTeam: 'Fas', homeFlag: getFlag('Brezilya'), awayFlag: getFlag('Fas'), isoDate: '2026-06-14T01:00:00+03:00' },
  { id: 'm7', dateStr: '14 Haziran Pazar', time: '04:00', group: 'Grup C', homeTeam: 'Haiti', awayTeam: 'İskoçya', homeFlag: getFlag('Haiti'), awayFlag: getFlag('İskoçya'), isoDate: '2026-06-14T04:00:00+03:00' },
  { id: 'm8', dateStr: '14 Haziran Pazar', time: '07:00', group: 'Grup D', homeTeam: 'Avustralya', awayTeam: 'Türkiye', homeFlag: getFlag('Avustralya'), awayFlag: getFlag('Türkiye'), isoDate: '2026-06-14T07:00:00+03:00' },
  { id: 'm9', dateStr: '14 Haziran Pazar', time: '20:00', group: 'Grup E', homeTeam: 'Almanya', awayTeam: 'Curaçao', homeFlag: getFlag('Almanya'), awayFlag: getFlag('Curaçao'), isoDate: '2026-06-14T20:00:00+03:00' },
  { id: 'm10', dateStr: '14 Haziran Pazar', time: '23:00', group: 'Grup F', homeTeam: 'Hollanda', awayTeam: 'Japonya', homeFlag: getFlag('Hollanda'), awayFlag: getFlag('Japonya'), isoDate: '2026-06-14T23:00:00+03:00' },
  { id: 'm11', dateStr: '15 Haziran Pazartesi', time: '02:00', group: 'Grup E', homeTeam: 'Fildişi Sahili', awayTeam: 'Ekvador', homeFlag: getFlag('Fildişi Sahili'), awayFlag: getFlag('Ekvador'), isoDate: '2026-06-15T02:00:00+03:00' },
  { id: 'm12', dateStr: '15 Haziran Pazartesi', time: '05:00', group: 'Grup F', homeTeam: 'İsveç', awayTeam: 'Tunus', homeFlag: getFlag('İsveç'), awayFlag: getFlag('Tunus'), isoDate: '2026-06-15T05:00:00+03:00' },
  { id: 'm13', dateStr: '15 Haziran Pazartesi', time: '19:00', group: 'Grup H', homeTeam: 'İspanya', awayTeam: 'Yeşil Burun Adaları', homeFlag: getFlag('İspanya'), awayFlag: getFlag('Yeşil Burun Adaları'), isoDate: '2026-06-15T19:00:00+03:00' },
  { id: 'm14', dateStr: '15 Haziran Pazartesi', time: '22:00', group: 'Grup G', homeTeam: 'Belçika', awayTeam: 'Mısır', homeFlag: getFlag('Belçika'), awayFlag: getFlag('Mısır'), isoDate: '2026-06-15T22:00:00+03:00' },
  { id: 'm15', dateStr: '16 Haziran Salı', time: '01:00', group: 'Grup H', homeTeam: 'Suudi Arabistan', awayTeam: 'Kosta Rika', homeFlag: getFlag('Suudi Arabistan'), awayFlag: getFlag('Kosta Rika'), isoDate: '2026-06-16T01:00:00+03:00' }
];

export const generateGoogleCalendarUrl = (fixture: Fixture) => {
  const matchDate = new Date(fixture.isoDate);
  const matchEnd = new Date(matchDate.getTime() + 105 * 60000); // 105 mins approx
  
  const formatDate = (date: Date) => {
    return date.toISOString().replace(/-|:|\.\d\d\d/g, '');
  };

  const text = encodeURIComponent(`⚽ FIFA 2026: ${fixture.homeTeam} vs ${fixture.awayTeam}`);
  const dates = `${formatDate(matchDate)}/${formatDate(matchEnd)}`;
  const details = encodeURIComponent(`Grup Aşaması (${fixture.group})\n\nResmi FIFA 2026 Takvimi.`);
  
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${text}&dates=${dates}&details=${details}`;
};
