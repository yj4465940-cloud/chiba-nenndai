
export interface EarthquakeEvent {
  id: string;
  date: string;
  intensity: string;
  location: string;
  era: string;
  description?: string;
}

export interface EraInfo {
  id: string;
  name: string;
  range: string;
  events: EarthquakeEvent[];
}

export const CHIBE_ERAS: EraInfo[] = [
  {
    id: 'kamakura',
    name: '鎌倉時代',
    range: '1185 - 1333',
    events: [
      {
        id: 'k1',
        date: '1293年5月27日',
        intensity: '推定 震度 6+',
        location: '相模湾（鎌倉地震）- 千葉県内でも甚大な被害',
        era: '鎌倉時代',
        description: '鎌倉を中心に発生した大地震。現在の千葉県（安房・上総）でも津波や倒壊の被害が記録されています。'
      }
    ]
  },
  {
    id: 'muromachi',
    name: '室町・戦国時代',
    range: '1336 - 1573',
    events: [
      {
        id: 'm1',
        date: '1498年9月20日',
        intensity: '推定 震度 5-6',
        location: '東海道沖（明応地震）',
        era: '室町時代',
        description: '巨大な津波が房総半島にも到達し、沿岸部に大きな被害をもたらしました。'
      }
    ]
  },
  {
    id: 'edo',
    name: '江戸時代',
    range: '1603 - 1868',
    events: [
      {
        id: 'e1',
        date: '1677年11月4日',
        intensity: '推定 震度 5',
        location: '延宝房総沖地震',
        era: '江戸時代',
        description: '房総半島沖で発生した津波地震。千葉県沿岸部を高さ数メートルの津波が襲いました。'
      },
      {
        id: 'e2',
        date: '1703年12月31日',
        intensity: '推定 震度 6+',
        location: '元禄地震',
        era: '江戸時代',
        description: '相模トラフ沿いの巨大地震。房総半島の南部が大幅に隆起し、白浜などで数メートルの海岸段丘が形成されました。'
      },
      {
        id: 'e3',
        date: '1855年11月11日',
        intensity: '推定 震度 6',
        location: '安政江戸地震',
        era: '江戸時代',
        description: '江戸の直下型地震。現在の千葉県北西部でも激しい揺れによる被害が相次ぎました。'
      }
    ]
  },
  {
    id: 'meiji-taisho',
    name: '明治・大正時代',
    range: '1868 - 1926',
    events: [
      {
        id: 'mt1',
        date: '1894年6月20日',
        intensity: '推定 震度 6',
        location: '明治東京地震',
        era: '明治時代',
        description: '東京湾北部を震源とする地震。千葉県北西部のレンガ造りの建物などに被害が出ました。'
      },
      {
        id: 'mt2',
        date: '1923年9月1日',
        intensity: '震度 6 (旧震度)',
        location: '関東大震災',
        era: '大正時代',
        description: '相模湾を震源とする巨大地震。館山などで建物倒壊や大規模な隆起が発生しました。'
      }
    ]
  },
  {
    id: 'showa',
    name: '昭和時代',
    range: '1926 - 1989',
    events: [
      {
        id: 's1',
        date: '1987年12月17日',
        intensity: '震度 5',
        location: '千葉県東方沖地震',
        era: '昭和時代',
        description: '千葉県内で死者2名、負傷者100名以上の被害が発生。九十九里沿岸などで建物被害がありました。'
      }
    ]
  },
  {
    id: 'heisei-reiwa',
    name: '平成・令和時代',
    range: '1989 - 現在',
    events: [
      {
        id: 'hr1',
        date: '2011年3月11日',
        intensity: '震度 6弱 (旭市など)',
        location: '東北地方太平洋沖地震',
        era: '平成時代',
        description: '浦安市などでの広範囲な液状化被害や、旭市での巨大津波被害が発生しました。'
      },
      {
        id: 'hr2',
        date: '2021年10月7日',
        intensity: '震度 5強 (千葉市中央区など)',
        location: '千葉県北西部地震',
        era: '令和時代',
        description: '東京都足立区や千葉市などで震度5強を観測。水道管破裂やエレベーター閉じ込めなどの混乱が生じました。'
      }
    ]
  }
];
