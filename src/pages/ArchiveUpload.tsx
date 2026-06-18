import { useState, useRef, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Icon, Button, Input, Select, Textarea, Label, Card, Tag,
  Badge, ProgressBar, Divider,
} from '@/components/ui'
import { useApp } from '@/context/AppContext'
import { generateId, getTypeLabel } from '@/lib/utils'
import type { ArchiveType, AccessLevel, ArchiveFile, OCRResult } from '@/types'
import { cn } from '@/lib/utils'

const typeOptions: { value: ArchiveType; label: string; icon: string }[] = [
  { value: 'photo', label: '照片', icon: 'Image' },
  { value: 'document', label: '文献', icon: 'FileText' },
  { value: 'map', label: '地图', icon: 'Map' },
  { value: 'genealogy', label: '族谱', icon: 'Users' },
  { value: 'newspaper', label: '报刊', icon: 'Newspaper' },
  { value: 'artifact', label: '器物', icon: 'Package' },
]

const accessLevelOptions: { value: AccessLevel; label: string; color: string }[] = [
  { value: 'public', label: '公开 - 任何人可查阅', color: 'bg-green-100 text-green-800' },
  { value: 'registered', label: '注册用户 - 登录用户可查阅', color: 'bg-blue-100 text-blue-800' },
  { value: 'researcher', label: '研究者 - 需认证研究员身份', color: 'bg-purple-100 text-purple-800' },
  { value: 'staff', label: '工作人员 - 仅馆内人员', color: 'bg-amber-100 text-amber-800' },
  { value: 'sensitive', label: '敏感档案 - 需单独审批', color: 'bg-red-100 text-red-800' },
]

export default function ArchiveUpload() {
  const navigate = useNavigate()
  const { themes, people, places, store, refreshData } = useApp()
  const [step, setStep] = useState(1)
  const [files, setFiles] = useState<{ file: File; preview: string; progress: number; ocrDone: boolean }[]>([])
  const inputRef = useRef<HTMLInputElement>(null)
  const isDragging = useRef(false)

  const [title, setTitle] = useState('')
  const [type, setType] = useState<ArchiveType>('document')
  const [year, setYear] = useState('')
  const [yearPrecision, setYearPrecision] = useState<'exact' | 'approximate' | 'range'>('exact')
  const [yearEnd, setYearEnd] = useState('')
  const [source, setSource] = useState('')
  const [creator, setCreator] = useState('')
  const [description, setDescription] = useState('')
  const [physicalFormat, setPhysicalFormat] = useState('')
  const [dimensions, setDimensions] = useState('')
  const [language, setLanguage] = useState('中文')
  const [accessLevel, setAccessLevel] = useState<AccessLevel>('public')
  const [catalogNumber, setCatalogNumber] = useState('')
  const [selectedThemes, setSelectedThemes] = useState<string[]>([])
  const [selectedPeople, setSelectedPeople] = useState<string[]>([])
  const [selectedPlaces, setSelectedPlaces] = useState<string[]>([])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    isDragging.current = false
    const dropped = Array.from(e.dataTransfer.files).filter(f => f.type.startsWith('image/'))
    addFiles(dropped)
  }, [])

  const handleFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) addFiles(Array.from(e.target.files))
  }

  const addFiles = (newFiles: File[]) => {
    const processed = newFiles.map(f => ({
      file: f,
      preview: URL.createObjectURL(f),
      progress: 0,
      ocrDone: false,
    }))
    setFiles(prev => [...prev, ...processed])
    processed.forEach((_, idx) => {
      setTimeout(() => {
        setFiles(prev => prev.map((p, i) => i === prev.length - processed.length + idx ? { ...p, progress: 100, ocrDone: true } : p))
      }, 1500 + idx * 500)
    })
  }

  const removeFile = (idx: number) => {
    setFiles(prev => {
      URL.revokeObjectURL(prev[idx].preview)
      return prev.filter((_, i) => i !== idx)
    })
  }

  const toggleSelection = (list: string[], setList: (v: string[]) => void, id: string) => {
    if (list.includes(id)) setList(list.filter(x => x !== id))
    else setList([...list, id])
  }

  const canGoNext = step === 1 ? files.length > 0 : step === 2 ? title.trim() && year : true

  const handleSubmit = () => {
    const yearNum = parseInt(year)
    const now = new Date().toISOString()

    const archiveFiles: ArchiveFile[] = files.map((f, idx) => {
      const ocrText = sampleOCR(type)
      const ocr: OCRResult = {
        text: ocrText,
        confidence: 0.85 + Math.random() * 0.1,
        language: 'zh',
        processedAt: now,
        segments: [],
      }
      return {
        id: generateId(),
        archiveId: '',
        fileName: f.file.name,
        fileType: f.file.type || 'image/jpeg',
        fileSize: f.file.size,
        url: f.preview,
        thumbnailUrl: f.preview,
        pageNumber: idx + 1,
        ocrResult: ocr,
        uploadedAt: now,
      }
    })

    const archiveId = generateId()
    archiveFiles.forEach(f => f.archiveId = archiveId)

    store.addArchive({
      metadata: {
        id: archiveId,
        title: title.trim(),
        type,
        year: yearNum,
        yearPrecision,
        yearEnd: yearEnd ? parseInt(yearEnd) : undefined,
        source: source.trim() || '未标注',
        creator: creator.trim() || undefined,
        description: description.trim() || '暂无描述',
        physicalFormat: physicalFormat.trim() || undefined,
        dimensions: dimensions.trim() || undefined,
        language: language.trim() || undefined,
        accessLevel,
        createdAt: now,
        updatedAt: now,
        catalogNumber: catalogNumber.trim() || undefined,
      },
      files: archiveFiles,
      relatedPeople: people.filter(p => selectedPeople.includes(p.id)),
      relatedPlaces: places.filter(p => selectedPlaces.includes(p.id)),
      relatedThemes: themes.filter(t => selectedThemes.includes(t.id)),
      relatedArchives: [],
      annotations: [],
    })

    refreshData()
    navigate(`/archives/${archiveId}`)
  }

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-serif font-bold text-ink-900 mb-1">档案数字化入库</h1>
        <p className="text-sm text-ink-500">扫描上传纸质档案，填写元数据，建立全文索引</p>
      </div>

      <div className="flex items-center justify-center mb-8">
        {[
          { n: 1, label: '上传扫描件' },
          { n: 2, label: '填写元数据' },
          { n: 3, label: '关联标引' },
          { n: 4, label: '确认入库' },
        ].map((s, idx, arr) => (
          <div key={s.n} className="flex items-center">
            <div className="flex items-center gap-2">
              <div className={cn(
                'w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm transition-all',
                step >= s.n ? 'bg-vermilion-600 text-white shadow-md' : 'bg-parchment-200 text-ink-500'
              )}>
                {step > s.n ? <Icon name="Check" size={18} /> : s.n}
              </div>
              <span className={cn('text-sm font-medium', step >= s.n ? 'text-ink-900' : 'text-ink-400')}>
                {s.label}
              </span>
            </div>
            {idx < arr.length - 1 && (
              <div className={cn('w-16 md:w-24 h-0.5 mx-2 transition-colors', step > s.n ? 'bg-vermilion-500' : 'bg-parchment-300')} />
            )}
          </div>
        ))}
      </div>

      <Card className="p-6">
        {step === 1 && (
          <div className="space-y-4">
            <h2 className="text-lg font-serif font-semibold text-ink-900 mb-2">第一步：上传档案扫描件</h2>
            <div
              onDragOver={e => { e.preventDefault(); isDragging.current = true }}
              onDragLeave={() => { isDragging.current = false }}
              onDrop={handleDrop}
              onClick={() => inputRef.current?.click()}
              className={cn(
                'border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all',
                isDragging.current ? 'border-vermilion-500 bg-vermilion-50/30' : 'border-parchment-400 hover:border-vermilion-400 hover:bg-parchment-50'
              )}
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-parchment-100 flex items-center justify-center">
                <Icon name="Upload" size={32} className="text-ink-500" />
              </div>
              <p className="text-lg font-medium text-ink-900 mb-1">点击或拖拽扫描件到此处</p>
              <p className="text-sm text-ink-500">支持 JPG、PNG、TIFF 等格式，可一次上传多页</p>
              <input ref={inputRef} type="file" accept="image/*" multiple onChange={handleFiles} className="hidden" />
            </div>

            {files.length > 0 && (
              <div>
                <Divider />
                <h3 className="font-medium text-ink-800 mb-3">已上传 {files.length} 个文件</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
                  {files.map((f, idx) => (
                    <div key={idx} className="relative group rounded-lg overflow-hidden border border-parchment-200 bg-parchment-50">
                      <div className="aspect-square">
                        <img src={f.preview} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-2">
                        <p className="text-white text-xs truncate">{f.file.name}</p>
                      </div>
                      <button
                        className="absolute top-1 right-1 w-6 h-6 rounded-full bg-ink-900/70 text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                        onClick={() => removeFile(idx)}
                      >
                        <Icon name="X" size={14} />
                      </button>
                      <div className="p-2">
                        {f.progress < 100 ? (
                          <>
                            <ProgressBar value={f.progress} />
                            <p className="text-[10px] text-ink-500 mt-1">上传中 {f.progress}%</p>
                          </>
                        ) : (
                          <div className="flex items-center gap-1 text-xs text-green-600">
                            <Icon name="Check" size={12} />
                            <span>OCR识别完成</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-lg font-serif font-semibold text-ink-900">第二步：填写档案元数据</h2>

            <div>
              <Label>档案类型 <span className="text-vermilion-600">*</span></Label>
              <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
                {typeOptions.map(opt => (
                  <button
                    key={opt.value}
                    onClick={() => setType(opt.value)}
                    className={cn(
                      'flex flex-col items-center justify-center gap-1 p-3 rounded-lg border-2 transition-all',
                      type === opt.value ? 'border-vermilion-500 bg-vermilion-50 text-vermilion-700' : 'border-parchment-300 hover:border-parchment-400 text-ink-600'
                    )}
                  >
                    <Icon name={opt.icon} size={24} />
                    <span className="text-xs font-medium">{opt.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <Label>档案题名 <span className="text-vermilion-600">*</span></Label>
                <Input value={title} onChange={e => setTitle(e.target.value)} placeholder="如：岳麓书院重修记碑刻拓本" />
              </div>
              <div>
                <Label>形成年代 <span className="text-vermilion-600">*</span></Label>
                <div className="flex gap-2">
                  <Select value={yearPrecision} onChange={e => setYearPrecision(e.target.value as any)} className="w-32">
                    <option value="exact">确切年</option>
                    <option value="approximate">约</option>
                    <option value="range">年代范围</option>
                  </Select>
                  <Input type="number" value={year} onChange={e => setYear(e.target.value)} placeholder="如 1890" />
                  {yearPrecision === 'range' && (
                    <>
                      <span className="self-center text-ink-500">至</span>
                      <Input type="number" value={yearEnd} onChange={e => setYearEnd(e.target.value)} placeholder="结束年" />
                    </>
                  )}
                </div>
              </div>
              <div>
                <Label>档案来源</Label>
                <Input value={source} onChange={e => setSource(e.target.value)} placeholder="如：岳麓书院文物室" />
              </div>
              <div>
                <Label>创建者/作者</Label>
                <Input value={creator} onChange={e => setCreator(e.target.value)} placeholder="如：朱熹" />
              </div>
              <div>
                <Label>档案编号</Label>
                <Input value={catalogNumber} onChange={e => setCatalogNumber(e.target.value)} placeholder="如：YW-001-0001" />
              </div>
              <div className="md:col-span-2">
                <Label>内容描述</Label>
                <Textarea rows={4} value={description} onChange={e => setDescription(e.target.value)} placeholder="请详细描述档案内容、历史背景、学术价值等…" />
              </div>
              <div>
                <Label>载体形态</Label>
                <Input value={physicalFormat} onChange={e => setPhysicalFormat(e.target.value)} placeholder="如：纸本拓片、线装书" />
              </div>
              <div>
                <Label>尺寸</Label>
                <Input value={dimensions} onChange={e => setDimensions(e.target.value)} placeholder="如：180cm × 85cm" />
              </div>
              <div>
                <Label>语言</Label>
                <Input value={language} onChange={e => setLanguage(e.target.value)} placeholder="如：中文（文言文）" />
              </div>
              <div>
                <Label>访问权限 <span className="text-vermilion-600">*</span></Label>
                <Select value={accessLevel} onChange={e => setAccessLevel(e.target.value as any)}>
                  {accessLevelOptions.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </Select>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <h2 className="text-lg font-serif font-semibold text-ink-900">第三步：主题与关联标引</h2>
            <p className="text-sm text-ink-500">为档案选择相关的主题、人物和地点，建立知识网络关联</p>

            <div>
              <Label>主题分类（可多选）</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {themes.map(t => {
                  const selected = selectedThemes.includes(t.id)
                  return (
                    <Tag
                      key={t.id}
                      onClick={() => toggleSelection(selectedThemes, setSelectedThemes, t.id)}
                      className={cn('cursor-pointer transition-all text-sm px-3 py-1.5', selected && 'ring-2 ring-offset-1 ring-vermilion-500')}
                      style={{
                        backgroundColor: selected ? t.color : `${t.color}15`,
                        color: selected ? 'white' : t.color,
                        borderColor: t.color,
                      }}
                    >
                      {selected && <Icon name="Check" size={12} className="mr-1" />}
                      {t.name}
                    </Tag>
                  )
                })}
              </div>
            </div>

            <div>
              <Label>相关人物（可多选）</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 mt-2">
                {people.map(p => {
                  const selected = selectedPeople.includes(p.id)
                  return (
                    <button
                      key={p.id}
                      onClick={() => toggleSelection(selectedPeople, setSelectedPeople, p.id)}
                      className={cn(
                        'flex items-center gap-2 p-2 rounded-lg border-2 text-left transition-all',
                        selected ? 'border-vermilion-500 bg-vermilion-50' : 'border-parchment-200 hover:border-parchment-400'
                      )}
                    >
                      <div className={cn(
                        'w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold',
                        selected ? 'bg-vermilion-600 text-white' : 'bg-parchment-200 text-ink-600'
                      )}>
                        {selected ? <Icon name="Check" size={14} /> : p.name.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-ink-900 truncate">{p.name}</p>
                        {p.role && <p className="text-xs text-ink-500 truncate">{p.role}</p>}
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            <div>
              <Label>相关地点（可多选）</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-2">
                {places.map(p => {
                  const selected = selectedPlaces.includes(p.id)
                  return (
                    <button
                      key={p.id}
                      onClick={() => toggleSelection(selectedPlaces, setSelectedPlaces, p.id)}
                      className={cn(
                        'flex items-start gap-2 p-3 rounded-lg border-2 text-left transition-all',
                        selected ? 'border-vermilion-500 bg-vermilion-50' : 'border-parchment-200 hover:border-parchment-400'
                      )}
                    >
                      <Icon name="MapPin" size={18} className={selected ? 'text-vermilion-600' : 'text-ink-400'} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-ink-900">{p.name}</p>
                        {p.hierarchy && <p className="text-xs text-ink-500">{p.hierarchy.join(' / ')}</p>}
                      </div>
                      {selected && <Icon name="Check" size={16} className="text-vermilion-600" />}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6">
            <h2 className="text-lg font-serif font-semibold text-ink-900">第四步：确认入库</h2>
            <p className="text-sm text-ink-500">请确认以下信息无误后提交入库</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-1">
                <p className="text-xs text-ink-500 mb-2">档案扫描件</p>
                <div className="grid grid-cols-3 gap-1">
                  {files.slice(0, 6).map((f, idx) => (
                    <div key={idx} className="aspect-square rounded overflow-hidden bg-parchment-100">
                      <img src={f.preview} alt="" className="w-full h-full object-cover" />
                    </div>
                  ))}
                  {files.length > 6 && (
                    <div className="aspect-square rounded bg-parchment-200 flex items-center justify-center text-sm text-ink-600 font-semibold">
                      +{files.length - 6}
                    </div>
                  )}
                </div>
                <p className="text-xs text-ink-500 mt-2">共 {files.length} 页，OCR已完成</p>
              </div>

              <div className="md:col-span-2 space-y-3">
                <div>
                  <h3 className="text-xl font-serif font-bold text-ink-900">{title || '（未填写题名）'}</h3>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <Badge color="bg-parchment-100 text-ink-700">{getTypeLabel(type)}</Badge>
                    <Badge color={accessLevelOptions.find(a => a.value === accessLevel)?.color}>
                      {accessLevelOptions.find(a => a.value === accessLevel)?.label.split(' ')[0]}
                    </Badge>
                    <span className="text-sm text-ink-500 font-serif">
                      {yearPrecision === 'approximate' && '约'}
                      {year}年{yearPrecision === 'range' && yearEnd && ` — ${yearEnd}年`}
                    </span>
                  </div>
                </div>

                {description && (
                  <p className="text-sm text-ink-600 leading-relaxed">{description}</p>
                )}

                <div className="grid grid-cols-2 gap-y-1.5 gap-x-4 text-sm">
                  {source && <div><span className="text-ink-500">来源：</span>{source}</div>}
                  {creator && <div><span className="text-ink-500">创建者：</span>{creator}</div>}
                  {physicalFormat && <div><span className="text-ink-500">形态：</span>{physicalFormat}</div>}
                  {dimensions && <div><span className="text-ink-500">尺寸：</span>{dimensions}</div>}
                  {catalogNumber && <div><span className="text-ink-500">编号：</span>{catalogNumber}</div>}
                </div>

                {(selectedThemes.length > 0 || selectedPeople.length > 0 || selectedPlaces.length > 0) && <Divider />}

                {selectedThemes.length > 0 && (
                  <div>
                    <p className="text-xs text-ink-500 mb-1">主题：</p>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedThemes.map(tid => {
                        const t = themes.find(x => x.id === tid)
                        return t ? (
                          <Tag key={tid} style={{ backgroundColor: `${t.color}15`, color: t.color, borderColor: `${t.color}40` }}>
                            {t.name}
                          </Tag>
                        ) : null
                      })}
                    </div>
                  </div>
                )}
                {selectedPeople.length > 0 && (
                  <div>
                    <p className="text-xs text-ink-500 mb-1">人物：</p>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedPeople.map(pid => {
                        const p = people.find(x => x.id === pid)
                        return p ? <Tag key={pid} className="bg-blue-50 text-blue-700 border-blue-200">{p.name}</Tag> : null
                      })}
                    </div>
                  </div>
                )}
                {selectedPlaces.length > 0 && (
                  <div>
                    <p className="text-xs text-ink-500 mb-1">地点：</p>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedPlaces.map(pid => {
                        const p = places.find(x => x.id === pid)
                        return p ? <Tag key={pid} className="bg-green-50 text-green-700 border-green-200">{p.name}</Tag> : null
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-between items-center pt-6 mt-6 border-t border-parchment-200">
          <Button variant="ghost" onClick={() => step > 1 ? setStep(step - 1) : navigate(-1)} disabled={step === 1}>
            <Icon name="ChevronLeft" size={16} /> {step === 1 ? '取消' : '上一步'}
          </Button>
          {step < 4 ? (
            <Button onClick={() => setStep(step + 1)} disabled={!canGoNext}>
              下一步 <Icon name="ChevronRight" size={16} />
            </Button>
          ) : (
            <Button onClick={handleSubmit}>
              <Icon name="Check" size={16} /> 确认入库
            </Button>
          )}
        </div>
      </Card>
    </div>
  )
}

function sampleOCR(type: ArchiveType): string {
  const samples: Record<ArchiveType, string> = {
    photo: '照片拍摄于民国年间，画面中可见古老的城墙与护城河，远处山峦起伏，近处行人往来。照片保存完好，清晰度较高。',
    document: '盖闻治国之道，在乎得贤。贤才之兴，由于教育。我朝定鼎以来，崇儒重道，建立书院，作育人才……',
    map: '本地图采用计里画方之法绘制，每方十里。图中标注城池、山川、道路、村镇、关隘等地理要素。',
    genealogy: '粤稽我族，系出周灵王太子晋之后。至宋南渡，始祖由江西吉安府迁于湖南衡州府，遂家焉……',
    newspaper: '本报今日出版第一百三十五号。昨日本省要闻：巡抚衙门昨日召开新政筹备会议，商讨地方自治事宜……',
    artifact: '此器物为清代中期作品，铜质，包浆自然。器身纹饰精美，具有典型的时代特征与艺术价值。',
  }
  return samples[type]
}
