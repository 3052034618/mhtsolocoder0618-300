import type {
  Archive, ArchivePerson, ArchivePlace, ArchiveTheme,
  User, AccessRequest, Exhibition,
} from '@/types'
import { generateId } from '@/lib/utils'

export const mockPeople: ArchivePerson[] = [
  { id: 'p1', name: '张之洞', role: '湖广总督', birthYear: 1837, deathYear: 1909, description: '晚清名臣，洋务运动代表人物' },
  { id: 'p2', name: '林则徐', role: '钦差大臣', birthYear: 1785, deathYear: 1850, description: '清朝政治家，虎门销烟主持者' },
  { id: 'p3', name: '王夫之', role: '思想家', birthYear: 1619, deathYear: 1692, description: '明末清初思想家，湖湘文化代表' },
  { id: 'p4', name: '谭嗣同', role: '维新志士', birthYear: 1865, deathYear: 1898, description: '戊戌六君子之一' },
  { id: 'p5', name: '曾国藩', role: '两江总督', birthYear: 1811, deathYear: 1872, description: '晚清重臣，湘军创立者' },
  { id: 'p6', name: '齐白石', role: '国画大师', birthYear: 1864, deathYear: 1957, description: '近现代中国绘画大师' },
]

export const mockPlaces: ArchivePlace[] = [
  { id: 'pl1', name: '长沙府', hierarchy: ['湖南省', '长沙市'], description: '明清时期长沙府治所' },
  { id: 'pl2', name: '岳麓书院', hierarchy: ['湖南省', '长沙市', '岳麓区'], lat: 28.185, lng: 112.937, description: '中国四大书院之一' },
  { id: 'pl3', name: '岳阳楼', hierarchy: ['湖南省', '岳阳市'], lat: 29.383, lng: 113.089, description: '江南三大名楼之一' },
  { id: 'pl4', name: '湘江', hierarchy: ['湖南省'], description: '长江主要支流，湖南省母亲河' },
  { id: 'pl5', name: '衡山', hierarchy: ['湖南省', '衡阳市'], lat: 27.253, lng: 112.657, description: '五岳之一，南岳衡山' },
  { id: 'pl6', name: '凤凰古城', hierarchy: ['湖南省', '湘西土家族苗族自治州', '凤凰县'], lat: 27.948, lng: 109.600, description: '国家历史文化名城' },
]

export const mockThemes: ArchiveTheme[] = [
  { id: 't1', name: '洋务运动', color: '#dc2626', description: '晚清自强运动相关史料' },
  { id: 't2', name: '湖湘文化', color: '#7c3aed', description: '湖南地域文化相关' },
  { id: 't3', name: '书院教育', color: '#2563eb', description: '古代书院与教育制度' },
  { id: 't4', name: '地方民俗', color: '#16a34a', description: '民间风俗与传统' },
  { id: 't5', name: '商贸交通', color: '#ca8a04', description: '商业贸易与交通发展' },
  { id: 't6', name: '重要人物', color: '#9333ea', description: '历史名人相关档案' },
  { id: 't7', name: '建筑遗迹', color: '#0891b2', description: '古建筑与历史遗迹' },
  { id: 't8', name: '革命历史', color: '#b91c1c', description: '近代革命相关史料' },
]

export const mockArchives: Archive[] = [
  {
    metadata: {
      id: 'a1',
      title: '岳麓书院重修记碑刻拓本',
      type: 'document',
      year: 1688,
      yearPrecision: 'exact',
      source: '岳麓书院文物室',
      creator: '赵宁',
      description: '清康熙二十七年岳麓书院重修记事碑刻的拓本，详细记载了书院重修的缘由、经过及捐资名录，是研究清初书院复兴的重要实物资料。碑文书法端庄，具有很高的艺术价值。',
      physicalFormat: '纸本拓片',
      dimensions: '180cm × 85cm',
      language: '中文（文言文）',
      accessLevel: 'public',
      createdAt: '2024-01-15T10:30:00Z',
      updatedAt: '2024-03-20T14:22:00Z',
      catalogNumber: 'YW-001-0001',
    },
    files: [
      {
        id: 'f1', archiveId: 'a1', fileName: '岳麓书院重修记_正页.jpg', fileType: 'image/jpeg', fileSize: 8542000,
        url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200',
        thumbnailUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
        pageNumber: 1,
        uploadedAt: '2024-01-15T10:30:00Z',
        ocrResult: {
          text: '岳麓书院重修记 赐进士出身文林郎知长沙府事赵宁撰 粤稽岳麓书院肇自宋开宝九年 朱张讲学过化之地 历元明兴废不常 我朝定鼎以来 皇风遐鬯 文教覃敷…',
          confidence: 0.89, language: 'zh', processedAt: '2024-01-15T11:00:00Z',
          segments: [
            { text: '岳麓书院重修记', bbox: [100, 50, 300, 80], confidence: 0.95 },
            { text: '粤稽岳麓书院肇自宋开宝九年', bbox: [60, 120, 400, 145], confidence: 0.91 },
          ],
        },
      },
    ],
    relatedPeople: [mockPeople[2]],
    relatedPlaces: [mockPlaces[1]],
    relatedThemes: [mockThemes[2], mockThemes[1]],
    relatedArchives: ['a3'],
    annotations: [],
  },
  {
    metadata: {
      id: 'a2',
      title: '湖广铁路借款合同（抄本）',
      type: 'document',
      year: 1909,
      yearPrecision: 'exact',
      source: '湖北省档案馆移交',
      creator: '张之洞',
      description: '清宣统元年张之洞与英、法、德、美四国银行团签订的湖广铁路借款合同抄本。借款总额550万英镑，用于修建湖广境内的粤汉铁路和川汉铁路，合同内容涉及路权、利息、抵押等条款，是研究清末铁路借款风潮的重要原始文献。',
      physicalFormat: '线装抄本',
      dimensions: '28cm × 18cm × 2cm（一册）',
      language: '中文（文言文）、英文',
      accessLevel: 'registered',
      createdAt: '2024-02-10T09:15:00Z',
      updatedAt: '2024-04-05T16:40:00Z',
      catalogNumber: 'LS-003-0042',
    },
    files: [
      {
        id: 'f2', archiveId: 'a2', fileName: '湖广铁路借款合同_封面.jpg', fileType: 'image/jpeg', fileSize: 4200000,
        url: 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?w=1200',
        thumbnailUrl: 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?w=400',
        pageNumber: 1, uploadedAt: '2024-02-10T09:15:00Z',
        ocrResult: { text: '湖广铁路借款合同 宣统元年七月 外务部、邮传部会奏…', confidence: 0.85, language: 'zh', processedAt: '2024-02-10T09:45:00Z', segments: [] },
      },
      {
        id: 'f3', archiveId: 'a2', fileName: '湖广铁路借款合同_正文第一页.jpg', fileType: 'image/jpeg', fileSize: 6100000,
        url: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=1200',
        thumbnailUrl: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400',
        pageNumber: 2, uploadedAt: '2024-02-10T09:16:00Z',
      },
    ],
    relatedPeople: [mockPeople[0]],
    relatedPlaces: [mockPlaces[0]],
    relatedThemes: [mockThemes[0], mockThemes[4]],
    relatedArchives: ['a7'],
    annotations: [],
  },
  {
    metadata: {
      id: 'a3',
      title: '朱熹张子韶岳麓会讲图',
      type: 'photo',
      year: 1875,
      yearPrecision: 'approximate',
      source: '私人捐赠',
      description: '清光绪年间所绘朱张会讲图，描绘南宋乾道三年（1167年）朱熹与张栻在岳麓书院会讲《中庸》之义的历史场景。图中朱张二人对坐论道，周围从学者数十人，忠实再现了书院会讲的盛况。',
      physicalFormat: '纸本设色',
      dimensions: '120cm × 65cm',
      language: '中文',
      accessLevel: 'public',
      createdAt: '2024-01-20T14:00:00Z',
      updatedAt: '2024-02-28T11:30:00Z',
      catalogNumber: 'MS-002-0015',
    },
    files: [
      {
        id: 'f4', archiveId: 'a3', fileName: '朱张会讲图.jpg', fileType: 'image/jpeg', fileSize: 12500000,
        url: 'https://images.unsplash.com/photo-1578926375605-eaf7559b1458?w=1200',
        thumbnailUrl: 'https://images.unsplash.com/photo-1578926375605-eaf7559b1458?w=400',
        pageNumber: 1, uploadedAt: '2024-01-20T14:00:00Z',
        ocrResult: { text: '朱熹张子韶岳麓会讲图 光绪元年秋月', confidence: 0.92, language: 'zh', processedAt: '2024-01-20T14:30:00Z', segments: [] },
      },
    ],
    relatedPeople: [mockPeople[2]],
    relatedPlaces: [mockPlaces[1]],
    relatedThemes: [mockThemes[2], mockThemes[1]],
    relatedArchives: ['a1'],
    annotations: [],
  },
  {
    metadata: {
      id: 'a4',
      title: '长沙府城图',
      type: 'map',
      year: 1820,
      yearPrecision: 'approximate',
      source: '故宫博物院藏本影印',
      description: '清嘉庆年间绘制的长沙府城舆图，详细标注了长沙城垣、城门、官署、书院、庙宇、街道、水系等地理要素。图中采用中国传统舆图绘制技法，同时吸收了西方测绘技术的部分元素，是研究清代长沙城市地理的珍贵资料。',
      physicalFormat: '纸本彩绘',
      dimensions: '95cm × 120cm',
      language: '中文',
      accessLevel: 'public',
      createdAt: '2024-03-01T08:45:00Z',
      updatedAt: '2024-03-15T10:20:00Z',
      catalogNumber: 'DT-001-0008',
    },
    files: [
      {
        id: 'f5', archiveId: 'a4', fileName: '长沙府城图_全图.jpg', fileType: 'image/jpeg', fileSize: 18500000,
        url: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200',
        thumbnailUrl: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=400',
        pageNumber: 1, uploadedAt: '2024-03-01T08:45:00Z',
      },
    ],
    relatedPeople: [],
    relatedPlaces: [mockPlaces[0], mockPlaces[1]],
    relatedThemes: [mockThemes[6], mockThemes[1]],
    relatedArchives: ['a9'],
    annotations: [],
  },
  {
    metadata: {
      id: 'a5',
      title: '衡阳王氏四修族谱',
      type: 'genealogy',
      year: 1894,
      yearPrecision: 'exact',
      source: '王氏后人捐赠',
      description: '清光绪二十年衡阳王氏四修族谱，共十二卷。记载了王氏一族自北宋年间由江西迁湘以来的世系繁衍、重要人物事迹、族产祠堂、家规家训等内容。卷首载有家族源流考、祠堂图、墓图等，是研究湘南宗族社会的重要文献。',
      physicalFormat: '木活字本',
      dimensions: '30cm × 20cm × 20cm（十二册）',
      language: '中文（文言文）',
      accessLevel: 'researcher',
      createdAt: '2024-01-08T16:20:00Z',
      updatedAt: '2024-04-10T09:50:00Z',
      catalogNumber: 'ZP-005-0027',
    },
    files: [
      {
        id: 'f6', archiveId: 'a5', fileName: '衡阳王氏族谱_卷首.jpg', fileType: 'image/jpeg', fileSize: 5200000,
        url: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=1200',
        thumbnailUrl: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400',
        pageNumber: 1, uploadedAt: '2024-01-08T16:20:00Z',
        ocrResult: { text: '衡阳王氏四修族谱 光绪二十年甲午仲冬月刊 王氏源流考 粤稽我王氏系出周灵王太子晋之后…', confidence: 0.88, language: 'zh', processedAt: '2024-01-09T10:00:00Z', segments: [] },
      },
    ],
    relatedPeople: [mockPeople[2]],
    relatedPlaces: [mockPlaces[4]],
    relatedThemes: [mockThemes[1], mockThemes[3]],
    relatedArchives: [],
    annotations: [],
  },
  {
    metadata: {
      id: 'a6',
      title: '谭嗣同致其妻李闰绝笔书',
      type: 'document',
      year: 1898,
      yearPrecision: 'exact',
      source: '谭氏后人捐赠',
      creator: '谭嗣同',
      description: '戊戌变法失败后，谭嗣同在狱中写给妻子李闰的绝笔信。信中表达了作者为变法流血牺牲的决心，以及对妻子的深切眷恋与不舍。全文感情真挚，笔墨淋漓，是研究谭嗣同生平思想的第一手资料，也是极为珍贵的历史文献。',
      physicalFormat: '信笺墨书',
      dimensions: '25cm × 15cm（两页）',
      language: '中文（行书）',
      accessLevel: 'sensitive',
      createdAt: '2023-12-20T10:00:00Z',
      updatedAt: '2024-03-30T15:00:00Z',
      catalogNumber: 'LS-008-0001',
    },
    files: [
      {
        id: 'f7', archiveId: 'a6', fileName: '谭嗣同绝笔书_第一页.jpg', fileType: 'image/jpeg', fileSize: 9800000,
        url: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200',
        thumbnailUrl: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400',
        pageNumber: 1, uploadedAt: '2023-12-20T10:00:00Z',
        ocrResult: { text: '闰妻如面：结缡十五年，原约相守以死，我今背盟矣！ 手写此信，我尚为世间一人…', confidence: 0.90, language: 'zh', processedAt: '2023-12-20T11:00:00Z', segments: [] },
      },
    ],
    relatedPeople: [mockPeople[3]],
    relatedPlaces: [],
    relatedThemes: [mockThemes[7], mockThemes[5]],
    relatedArchives: ['a2'],
    annotations: [],
  },
  {
    metadata: {
      id: 'a7',
      title: '大公报（长沙版）创刊号',
      type: 'newspaper',
      year: 1915,
      yearPrecision: 'exact',
      source: '湖南图书馆藏本',
      description: '民国四年九月一日《大公报》长沙版创刊号。辟有社论、要闻、本省新闻、国内外消息、文艺副刊等栏目。创刊词阐明了报纸"监督政府、向导国民"的宗旨，是研究民初湖南新闻史与社会史的重要原始资料。',
      physicalFormat: '新闻纸',
      dimensions: '75cm × 55cm（对开四版）',
      language: '中文（繁体）',
      accessLevel: 'public',
      createdAt: '2024-02-25T13:10:00Z',
      updatedAt: '2024-03-10T08:20:00Z',
      catalogNumber: 'BZ-002-0001',
    },
    files: [
      {
        id: 'f8', archiveId: 'a7', fileName: '大公报创刊号_头版.jpg', fileType: 'image/jpeg', fileSize: 15600000,
        url: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200',
        thumbnailUrl: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=400',
        pageNumber: 1, uploadedAt: '2024-02-25T13:10:00Z',
        ocrResult: { text: '大公报 长沙版 创刊号 中华民国四年九月一日 本馆创刊词 国家之盛衰，系乎舆论之通塞…', confidence: 0.87, language: 'zh', processedAt: '2024-02-25T14:00:00Z', segments: [] },
      },
    ],
    relatedPeople: [],
    relatedPlaces: [mockPlaces[0]],
    relatedThemes: [mockThemes[4], mockThemes[1]],
    relatedArchives: ['a2'],
    annotations: [],
  },
  {
    metadata: {
      id: 'a8',
      title: '南岳衡山全图',
      type: 'map',
      year: 1750,
      yearPrecision: 'approximate',
      source: '南岳大庙文物室',
      description: '清乾隆年间绘制的南岳衡山舆图，图中描绘了衡山七十二峰的山势走向，以及祝融峰、南岳大庙、方广寺、藏经殿等重要名胜古迹。采用传统山水画法与舆图符号相结合的方式，既有地图的实用性，又有艺术欣赏价值。',
      physicalFormat: '绢本彩绘',
      dimensions: '180cm × 100cm',
      language: '中文',
      accessLevel: 'public',
      createdAt: '2024-03-12T11:00:00Z',
      updatedAt: '2024-03-25T14:30:00Z',
      catalogNumber: 'DT-003-0012',
    },
    files: [
      {
        id: 'f9', archiveId: 'a8', fileName: '南岳衡山全图.jpg', fileType: 'image/jpeg', fileSize: 22000000,
        url: 'https://images.unsplash.com/photo-1470770903676-69b98201ea1c?w=1200',
        thumbnailUrl: 'https://images.unsplash.com/photo-1470770903676-69b98201ea1c?w=400',
        pageNumber: 1, uploadedAt: '2024-03-12T11:00:00Z',
      },
    ],
    relatedPeople: [],
    relatedPlaces: [mockPlaces[4]],
    relatedThemes: [mockThemes[6], mockThemes[1]],
    relatedArchives: ['a4'],
    annotations: [],
  },
  {
    metadata: {
      id: 'a9',
      title: '曾国藩家书手迹（选辑）',
      type: 'document',
      year: 1860,
      yearPrecision: 'range',
      yearEnd: 1870,
      source: '曾氏后人捐赠',
      creator: '曾国藩',
      description: '清咸丰至同治年间曾国藩致弟曾国荃、子曾纪泽的家信手迹选辑，共36封。内容涉及军务治理、家政治理、读书治学、修身养性等诸多方面，真实反映了曾国藩的思想世界与晚清政局，具有极高的文献价值与书法艺术价值。',
      physicalFormat: '信笺墨书',
      dimensions: '23cm × 13cm（每封）',
      language: '中文（行楷书）',
      accessLevel: 'researcher',
      createdAt: '2024-01-05T09:00:00Z',
      updatedAt: '2024-02-15T16:00:00Z',
      catalogNumber: 'LS-001-0003',
    },
    files: [
      {
        id: 'f10', archiveId: 'a9', fileName: '曾国藩家书_致沅浦弟.jpg', fileType: 'image/jpeg', fileSize: 7800000,
        url: 'https://images.unsplash.com/photo-1596079890744-c1a0462d0975?w=1200',
        thumbnailUrl: 'https://images.unsplash.com/photo-1596079890744-c1a0462d0975?w=400',
        pageNumber: 1, uploadedAt: '2024-01-05T09:00:00Z',
        ocrResult: { text: '沅浦九弟左右：廿七日申刻接廿三夜来信，具悉一切。 此间军事…', confidence: 0.86, language: 'zh', processedAt: '2024-01-05T10:30:00Z', segments: [] },
      },
    ],
    relatedPeople: [mockPeople[4]],
    relatedPlaces: [],
    relatedThemes: [mockThemes[5], mockThemes[7]],
    relatedArchives: ['a5'],
    annotations: [],
  },
  {
    metadata: {
      id: 'a10',
      title: '齐白石早年印谱',
      type: 'document',
      year: 1896,
      yearPrecision: 'approximate',
      source: '齐白石纪念馆',
      creator: '齐白石',
      description: '齐白石中年时期自刻印谱，收录其三十至四十岁间所刻印章八十余方。印风取法赵之谦、吴昌硕，兼融秦汉印韵，是研究齐白石篆刻艺术发展演变的重要实物资料。每页钤印并附边款拓本。',
      physicalFormat: '钤印本',
      dimensions: '26cm × 16cm × 3cm（二册）',
      language: '中文',
      accessLevel: 'public',
      createdAt: '2024-02-18T10:30:00Z',
      updatedAt: '2024-03-28T09:00:00Z',
      catalogNumber: 'MS-006-0009',
    },
    files: [
      {
        id: 'f11', archiveId: 'a10', fileName: '齐白石印谱_内页.jpg', fileType: 'image/jpeg', fileSize: 11200000,
        url: 'https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=1200',
        thumbnailUrl: 'https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=400',
        pageNumber: 1, uploadedAt: '2024-02-18T10:30:00Z',
      },
    ],
    relatedPeople: [mockPeople[5]],
    relatedPlaces: [],
    relatedThemes: [mockThemes[5], mockThemes[1]],
    relatedArchives: [],
    annotations: [],
  },
  {
    metadata: {
      id: 'a11',
      title: '凤凰古城旧照',
      type: 'photo',
      year: 1935,
      yearPrecision: 'approximate',
      source: '私人捐赠',
      description: '民国二十四年左右拍摄的凤凰古城全景照片。照片中可以看到沱江蜿蜒穿城而过，两岸吊脚楼依水而建，远处南华山古木葱茏，完整保留了凤凰古城的历史风貌。是研究湘西历史地理与民族建筑的珍贵影像资料。',
      physicalFormat: '银盐纸基',
      dimensions: '20cm × 15cm',
      language: '无文字',
      accessLevel: 'public',
      createdAt: '2024-03-05T14:20:00Z',
      updatedAt: '2024-04-01T11:15:00Z',
      catalogNumber: 'ZP-004-0033',
    },
    files: [
      {
        id: 'f12', archiveId: 'a11', fileName: '凤凰古城全景_1935.jpg', fileType: 'image/jpeg', fileSize: 9500000,
        url: 'https://images.unsplash.com/photo-1537531383496-f4749b8032cf?w=1200',
        thumbnailUrl: 'https://images.unsplash.com/photo-1537531383496-f4749b8032cf?w=400',
        pageNumber: 1, uploadedAt: '2024-03-05T14:20:00Z',
      },
    ],
    relatedPeople: [],
    relatedPlaces: [mockPlaces[5]],
    relatedThemes: [mockThemes[6], mockThemes[3]],
    relatedArchives: [],
    annotations: [],
  },
  {
    metadata: {
      id: 'a12',
      title: '林则徐虎门销烟奏稿',
      type: 'document',
      year: 1839,
      yearPrecision: 'exact',
      source: '中国第一历史档案馆藏本抄录',
      creator: '林则徐',
      description: '清道光十九年林则徐上奏道光帝的虎门销烟奏稿抄本。详细报告了在广东虎门海滩销毁收缴鸦片一万九千一百八十七箱、二千一百一十九袋的经过，并附销毁清单、现场图式等。是研究鸦片战争前夕中国禁烟运动的核心文献。',
      physicalFormat: '线装抄本',
      dimensions: '29cm × 17cm',
      language: '中文（文言文）',
      accessLevel: 'registered',
      createdAt: '2024-01-28T08:30:00Z',
      updatedAt: '2024-03-05T13:40:00Z',
      catalogNumber: 'LS-006-0018',
    },
    files: [
      {
        id: 'f13', archiveId: 'a12', fileName: '林则徐销烟奏稿.jpg', fileType: 'image/jpeg', fileSize: 8900000,
        url: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=1200',
        thumbnailUrl: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=400',
        pageNumber: 1, uploadedAt: '2024-01-28T08:30:00Z',
        ocrResult: { text: '钦差大臣林则徐奏为虎门销烟事 道光十九年四月二十五日 奏为遵旨销毁鸦片烟土…', confidence: 0.89, language: 'zh', processedAt: '2024-01-28T09:30:00Z', segments: [] },
      },
    ],
    relatedPeople: [mockPeople[1]],
    relatedPlaces: [],
    relatedThemes: [mockThemes[5], mockThemes[7]],
    relatedArchives: ['a6'],
    annotations: [],
  },
]

export const mockUsers: User[] = [
  {
    id: 'u1',
    username: 'admin',
    displayName: '管理员',
    email: 'admin@archive.local',
    role: 'admin',
    createdAt: '2023-01-01T00:00:00Z',
  },
  {
    id: 'u2',
    username: 'archivist_wang',
    displayName: '王馆员',
    email: 'wang@archive.local',
    role: 'staff',
    createdAt: '2023-06-15T00:00:00Z',
  },
  {
    id: 'u3',
    username: 'archivist_li',
    displayName: '李馆员',
    email: 'li@archive.local',
    role: 'staff',
    createdAt: '2023-08-20T00:00:00Z',
  },
  {
    id: 'u4',
    username: 'researcher_chen',
    displayName: '陈研究员',
    email: 'chen@university.edu.cn',
    role: 'researcher',
    institution: '某大学历史系',
    createdAt: '2024-01-10T00:00:00Z',
  },
  {
    id: 'u5',
    username: 'visitor_zhao',
    displayName: '赵先生',
    email: 'zhao@example.com',
    role: 'public',
    createdAt: '2024-03-01T00:00:00Z',
  },
]

export const mockAccessRequests: AccessRequest[] = [
  {
    id: 'r1',
    archiveId: 'a6',
    userId: 'u4',
    userName: '陈研究员',
    userEmail: 'chen@university.edu.cn',
    purpose: '我正在进行"戊戌变法时期湖南士绅群体"的专题研究，需要查阅谭嗣同绝笔书原件以深入研究其思想脉络。',
    researchTopic: '戊戌变法与湖南维新运动',
    affiliation: '某大学历史系',
    status: 'approved',
    requestedAt: '2024-04-01T10:00:00Z',
    reviewedAt: '2024-04-02T09:00:00Z',
    reviewedBy: 'u1',
    reviewerNote: '材料完备，研究主题契合，同意查阅，有效期一个月。',
    expiresAt: '2024-05-02T00:00:00Z',
  },
  {
    id: 'r2',
    archiveId: 'a5',
    userId: 'u5',
    userName: '赵先生',
    userEmail: 'zhao@example.com',
    purpose: '本人为衡阳王氏后裔，正在整理家族史，希望查阅族谱以确认家族世系。',
    affiliation: '自由职业者',
    status: 'pending',
    requestedAt: '2024-04-15T14:30:00Z',
  },
  {
    id: 'r3',
    archiveId: 'a9',
    userId: 'u4',
    userName: '陈研究员',
    userEmail: 'chen@university.edu.cn',
    purpose: '拙著《曾国藩幕府与晚清政局》需引用家书手迹以核对文献版本差异。',
    researchTopic: '曾国藩与湘军研究',
    affiliation: '某大学历史系',
    status: 'pending',
    requestedAt: '2024-04-18T09:15:00Z',
  },
]

export const mockExhibitions: Exhibition[] = [
  {
    id: 'e1',
    title: '千年学府——岳麓书院的前世今生',
    subtitle: '岳麓书院创建1040周年特展',
    description: '本展览通过珍贵的历史档案、碑刻拓本、舆图绘画等文物资料，系统展示岳麓书院自北宋开宝九年（公元976年）创建以来，历经宋元明清各代的发展历程，以及朱张会讲、书院改制等重要历史事件，呈现这所千年学府在中国教育史与文化史上的独特地位。',
    coverImage: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=1600',
    curator: '王馆员',
    curatorNote: '岳麓书院是中国传统文化的重要象征，也是湖湘文化的精神家园。希望通过这次展览，让更多人了解这所千年学府的深厚底蕴。',
    published: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-03-15T00:00:00Z',
    sections: [
      {
        id: 's1', title: '书院初创', order: 1,
        description: '北宋开宝九年，潭州太守朱洞在僧人办学的基础上，正式创立岳麓书院。',
        items: [
          { id: 'i1', archiveId: 'a1', archiveTitle: '岳麓书院重修记碑刻拓本', archiveFileUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800', caption: '清康熙年间重修记事碑，追述了书院的创建历史', order: 1 },
          { id: 'i2', archiveId: 'a4', archiveTitle: '长沙府城图', archiveFileUrl: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800', caption: '从清代舆图中可以看到岳麓山在长沙府的地理位置', order: 2 },
        ],
      },
      {
        id: 's2', title: '朱张会讲', order: 2,
        description: '南宋乾道三年（1167年），朱熹专程从福建崇安来到潭州，与岳麓书院主教张栻讨论《中庸》之义，开启了不同学派之间的自由讲学风气。',
        items: [
          { id: 'i3', archiveId: 'a3', archiveTitle: '朱熹张子韶岳麓会讲图', archiveFileUrl: 'https://images.unsplash.com/photo-1578926375605-eaf7559b1458?w=800', caption: '朱张二人对坐论道，从学者如云', order: 1 },
        ],
      },
      {
        id: 's3', title: '千年传承', order: 3,
        description: '历经千年风雨，岳麓书院至今仍在发挥着文化传承与人才培养的重要作用。',
        items: [
          { id: 'i4', archiveId: 'a11', archiveTitle: '凤凰古城旧照', archiveFileUrl: 'https://images.unsplash.com/photo-1537531383496-f4749b8032cf?w=800', caption: '湖南的人文传统源远流长', order: 1 },
        ],
      },
    ],
  },
  {
    id: 'e2',
    title: '晚清变局中的湖湘志士',
    subtitle: '从洋务运动到戊戌变法',
    description: '十九世纪中后期，中国面临三千年未有之大变局。在这一历史转折关头，湖南涌现出了一批引领时代潮流的先进人物。本展览通过他们的书信、奏稿、诗文等珍贵档案，展现湖湘志士在时代浪潮中的探索与抉择。',
    coverImage: 'https://images.unsplash.com/photo-1596079890744-c1a0462d0975?w=1600',
    curator: '李馆员',
    published: true,
    createdAt: '2024-02-01T00:00:00Z',
    updatedAt: '2024-04-01T00:00:00Z',
    sections: [
      {
        id: 's4', title: '洋务先驱', order: 1,
        description: '以曾国藩、张之洞为代表的湘军集团与洋务派官员，开启了中国近代化的探索。',
        items: [
          { id: 'i5', archiveId: 'a9', archiveTitle: '曾国藩家书手迹', archiveFileUrl: 'https://images.unsplash.com/photo-1596079890744-c1a0462d0975?w=800', caption: '曾国藩的家书被称为晚清社会的"百科全书"', order: 1 },
          { id: 'i6', archiveId: 'a2', archiveTitle: '湖广铁路借款合同', archiveFileUrl: 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?w=800', caption: '张之洞推动的铁路建设是洋务运动的重要内容', order: 2 },
        ],
      },
      {
        id: 's5', title: '维新热血', order: 2,
        description: '谭嗣同等维新志士以生命为代价，推动中国社会的变革。',
        items: [
          { id: 'i7', archiveId: 'a6', archiveTitle: '谭嗣同致其妻李闰绝笔书', archiveFileUrl: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800', caption: '"我自横刀向天笑，去留肝胆两昆仑"', order: 1 },
          { id: 'i8', archiveId: 'a12', archiveTitle: '林则徐虎门销烟奏稿', archiveFileUrl: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=800', caption: '林则徐是近代中国开眼看世界的第一人', order: 2 },
        ],
      },
      {
        id: 's6', title: '文化传承', order: 3,
        description: '在剧烈的社会变革中，传统文化的薪火依然代代相传。',
        items: [
          { id: 'i9', archiveId: 'a10', archiveTitle: '齐白石早年印谱', archiveFileUrl: 'https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=800', caption: '传统艺术在乱世中坚守与创新', order: 1 },
        ],
      },
    ],
  },
]

export class MockArchiveStore {
  private archives: Archive[] = [...mockArchives]
  private users: User[] = [...mockUsers]
  private requests: AccessRequest[] = [...mockAccessRequests]
  private exhibitions: Exhibition[] = [...mockExhibitions]
  private currentUserId: string = 'u2'

  getCurrentUser(): User {
    return this.users.find(u => u.id === this.currentUserId)!
  }

  getAllArchives(): Archive[] {
    return this.archives
  }

  getArchiveById(id: string): Archive | undefined {
    return this.archives.find(a => a.metadata.id === id)
  }

  searchArchives(keyword: string): Archive[] {
    if (!keyword.trim()) return this.archives
    const kw = keyword.toLowerCase()
    return this.archives.filter(a => {
      if (a.metadata.title.toLowerCase().includes(kw)) return true
      if (a.metadata.description.toLowerCase().includes(kw)) return true
      if (a.relatedPeople.some(p => p.name.toLowerCase().includes(kw))) return true
      if (a.relatedPlaces.some(p => p.name.toLowerCase().includes(kw))) return true
      if (a.relatedThemes.some(t => t.name.toLowerCase().includes(kw))) return true
      if (a.files.some(f => f.ocrResult && f.ocrResult.text.toLowerCase().includes(kw))) return true
      return false
    })
  }

  getArchivesByYearRange(start: number, end: number): Archive[] {
    return this.archives.filter(a => {
      const y = a.metadata.year
      const ye = a.metadata.yearEnd || y
      return y <= end && ye >= start
    })
  }

  getArchivesByPlace(placeId: string): Archive[] {
    return this.archives.filter(a => a.relatedPlaces.some(p => p.id === placeId))
  }

  getArchivesByTheme(themeId: string): Archive[] {
    return this.archives.filter(a => a.relatedThemes.some(t => t.id === themeId))
  }

  getAllPeople(): ArchivePerson[] {
    return [...mockPeople]
  }

  getAllPlaces(): ArchivePlace[] {
    return [...mockPlaces]
  }

  getAllThemes(): ArchiveTheme[] {
    return [...mockThemes]
  }

  getAccessRequests(): AccessRequest[] {
    return [...this.requests]
  }

  createAccessRequest(data: Omit<AccessRequest, 'id' | 'requestedAt' | 'status'>): AccessRequest {
    const req: AccessRequest = {
      id: generateId(),
      requestedAt: new Date().toISOString(),
      status: 'pending',
      ...data,
    }
    this.requests.push(req)
    return req
  }

  reviewAccessRequest(id: string, approved: boolean, reviewerNote?: string): AccessRequest | undefined {
    const req = this.requests.find(r => r.id === id)
    if (!req) return undefined
    req.status = approved ? 'approved' : 'rejected'
    req.reviewedAt = new Date().toISOString()
    req.reviewedBy = this.currentUserId
    req.reviewerNote = reviewerNote
    if (approved) {
      const expires = new Date()
      expires.setMonth(expires.getMonth() + 1)
      req.expiresAt = expires.toISOString()
    }
    return req
  }

  getExhibitions(): Exhibition[] {
    return this.exhibitions
  }

  getExhibitionById(id: string): Exhibition | undefined {
    return this.exhibitions.find(e => e.id === id)
  }

  addArchive(archive: Archive): Archive {
    this.archives.push(archive)
    return archive
  }

  addAnnotation(archiveId: string, content: string, userId: string, userName: string, targetPage?: number) {
    const archive = this.archives.find(a => a.metadata.id === archiveId)
    if (!archive) return null
    const annotation = {
      id: generateId(),
      archiveId,
      userId,
      userName,
      content,
      targetPage,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      replies: [],
    }
    archive.annotations.push(annotation)
    return annotation
  }

  addRelatedArchive(archiveId: string, relatedId: string): boolean {
    const a1 = this.archives.find(a => a.metadata.id === archiveId)
    const a2 = this.archives.find(a => a.metadata.id === relatedId)
    if (!a1 || !a2) return false
    if (!a1.relatedArchives.includes(relatedId)) a1.relatedArchives.push(relatedId)
    if (!a2.relatedArchives.includes(archiveId)) a2.relatedArchives.push(archiveId)
    return true
  }
}

export const archiveStore = new MockArchiveStore()
