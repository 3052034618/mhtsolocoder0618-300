import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  Icon, Button, Card, Tag, Badge, Modal, Textarea,
  Label, Input, EmptyState, Avatar, Divider, Tooltip,
} from '@/components/ui'
import { useApp } from '@/context/AppContext'
import {
  formatYear, formatDate, formatDateTime, formatFileSize,
  getTypeLabel, getTypeIcon, getAccessLevelLabel, getAccessLevelColor, truncateText,
} from '@/lib/utils'
import { cn } from '@/lib/utils'
import type { Annotation } from '@/types'

export default function ArchiveDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { archives, store, currentUser, refreshData } = useApp()
  const archive = archives.find(a => a.metadata.id === id)

  const [activePage, setActivePage] = useState(0)
  const [zoom, setZoom] = useState(100)
  const [showOCR, setShowOCR] = useState(false)
  const [showRequestModal, setShowRequestModal] = useState(false)
  const [showAnnotationModal, setShowAnnotationModal] = useState(false)
  const [showRelateModal, setShowRelateModal] = useState(false)
  const [newAnnotation, setNewAnnotation] = useState('')
  const [requestPurpose, setRequestPurpose] = useState('')
  const [requestResearchTopic, setRequestResearchTopic] = useState('')
  const [requestAffiliation, setRequestAffiliation] = useState('')
  const [relateKeyword, setRelateKeyword] = useState('')

  if (!archive) {
    return (
      <div className="p-6">
        <EmptyState icon="Archive" title="档案不存在" description="该档案可能已被移除或编号错误" />
      </div>
    )
  }

  const meta = archive.metadata
  const currentFile = archive.files[activePage]
  const relatedArchives = archives.filter(a => archive.relatedArchives.includes(a.metadata.id))
  const canAccess = meta.accessLevel === 'public' ||
    (meta.accessLevel === 'registered' && ['registered', 'researcher', 'staff', 'admin'].includes(currentUser.role)) ||
    (meta.accessLevel === 'researcher' && ['researcher', 'staff', 'admin'].includes(currentUser.role)) ||
    (meta.accessLevel === 'staff' && ['staff', 'admin'].includes(currentUser.role)) ||
    (meta.accessLevel === 'sensitive' && currentUser.role === 'admin')

  const handleSubmitAnnotation = () => {
    if (!newAnnotation.trim()) return
    store.addAnnotation(meta.id, newAnnotation.trim(), currentUser.id, currentUser.displayName, activePage + 1)
    setNewAnnotation('')
    setShowAnnotationModal(false)
    refreshData()
  }

  const handleSubmitRequest = () => {
    if (!requestPurpose.trim()) return
    store.createAccessRequest({
      archiveId: meta.id,
      userId: currentUser.id,
      userName: currentUser.displayName,
      userEmail: currentUser.email,
      purpose: requestPurpose.trim(),
      researchTopic: requestResearchTopic.trim() || undefined,
      affiliation: requestAffiliation.trim() || undefined,
    })
    setRequestPurpose('')
    setRequestResearchTopic('')
    setRequestAffiliation('')
    setShowRequestModal(false)
    alert('查阅申请已提交，请等待审核')
  }

  const handleRelateArchive = (relatedId: string) => {
    store.addRelatedArchive(meta.id, relatedId)
    setShowRelateModal(false)
    setRelateKeyword('')
    refreshData()
  }

  const candidates = relateKeyword
    ? archives.filter(a => a.metadata.id !== meta.id && (
        a.metadata.title.includes(relateKeyword) ||
        a.metadata.description.includes(relateKeyword)
      )).slice(0, 10)
    : []

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center gap-2 mb-4 text-sm text-ink-500">
        <button className="hover:text-vermilion-600" onClick={() => navigate(-1)}>← 返回</button>
        <Icon name="ChevronRight" size={14} />
        <button className="hover:text-vermilion-600" onClick={() => navigate('/archives')}>档案库</button>
        <Icon name="ChevronRight" size={14} />
        <span className="text-ink-700 truncate">{meta.title}</span>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-4">
          <Card className="overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2 border-b border-parchment-200 bg-parchment-50">
              <div className="flex items-center gap-2">
                <Badge color="bg-parchment-100 text-ink-700">
                  <Icon name={getTypeIcon(meta.type)} size={14} className="mr-1" />
                  {getTypeLabel(meta.type)}
                </Badge>
                <Badge color={getAccessLevelColor(meta.accessLevel)}>{getAccessLevelLabel(meta.accessLevel)}</Badge>
                <span className="text-sm text-ink-500 font-serif">
                  {formatYear(meta.year, meta.yearPrecision, meta.yearEnd)}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <Tooltip text="缩小">
                  <button className="p-1.5 rounded hover:bg-parchment-200" onClick={() => setZoom(z => Math.max(50, z - 10))}>
                    <Icon name="ZoomOut" size={18} />
                  </button>
                </Tooltip>
                <span className="text-xs text-ink-500 w-14 text-center">{zoom}%</span>
                <Tooltip text="放大">
                  <button className="p-1.5 rounded hover:bg-parchment-200" onClick={() => setZoom(z => Math.min(200, z + 10))}>
                    <Icon name="ZoomIn" size={18} />
                  </button>
                </Tooltip>
                <Tooltip text="重置">
                  <button className="p-1.5 rounded hover:bg-parchment-200" onClick={() => setZoom(100)}>
                    <Icon name="RotateCcw" size={18} />
                  </button>
                </Tooltip>
                <div className="w-px h-5 bg-parchment-300 mx-1" />
                <Tooltip text={showOCR ? '隐藏OCR文字' : '显示OCR文字'}>
                  <button className={cn('p-1.5 rounded transition-colors', showOCR ? 'bg-vermilion-100 text-vermilion-700' : 'hover:bg-parchment-200')}
                    onClick={() => setShowOCR(!showOCR)}>
                    <Icon name="FileText" size={18} />
                  </button>
                </Tooltip>
                <Tooltip text="下载">
                  <button className="p-1.5 rounded hover:bg-parchment-200">
                    <Icon name="Download" size={18} />
                  </button>
                </Tooltip>
              </div>
            </div>

            <div className="relative bg-ink-100 overflow-hidden" style={{ minHeight: '500px', maxHeight: '70vh' }}>
              {canAccess ? (
                <div className="w-full h-full flex items-center justify-center overflow-auto p-4">
                  <img
                    src={currentFile?.url}
                    alt={meta.title}
                    style={{ transform: `scale(${zoom / 100})`, maxWidth: '100%', transition: 'transform 0.2s' }}
                    className="shadow-2xl"
                  />
                </div>
              ) : (
                <div className="w-full h-full flex items-center justify-center flex-col p-8 text-center min-h-[400px]">
                  <div className="w-16 h-16 rounded-full bg-vermilion-100 flex items-center justify-center mb-4">
                    <Icon name="ShieldCheck" size={32} className="text-vermilion-600" />
                  </div>
                  <h3 className="text-lg font-serif font-semibold text-ink-900 mb-2">该档案需要查阅权限</h3>
                  <p className="text-sm text-ink-500 mb-4 max-w-md">
                    本档案为【{getAccessLevelLabel(meta.accessLevel)}】级别，您当前的权限不足。
                    如您有合理的研究需求，请提交查阅申请，经审核通过后即可查阅。
                  </p>
                  <Button onClick={() => setShowRequestModal(true)}>
                    <Icon name="FileUp" size={16} /> 提交查阅申请
                  </Button>
                </div>
              )}

              {showOCR && currentFile?.ocrResult && canAccess && (
                <div className="absolute right-0 top-0 bottom-0 w-80 bg-white border-l border-parchment-200 shadow-xl overflow-y-auto">
                  <div className="sticky top-0 bg-white px-4 py-3 border-b border-parchment-200 flex items-center justify-between">
                    <h4 className="font-medium text-ink-900 text-sm">OCR 识别结果</h4>
                    <div className="flex items-center gap-2 text-xs text-ink-500">
                      <Icon name="Check" size={14} className="text-green-600" />
                      置信度 {(currentFile.ocrResult.confidence * 100).toFixed(0)}%
                    </div>
                  </div>
                  <div className="p-4 text-sm leading-relaxed text-ink-700 whitespace-pre-wrap font-serif">
                    {currentFile.ocrResult.text}
                  </div>
                </div>
              )}
            </div>

            {archive.files.length > 1 && (
              <div className="px-4 py-3 border-t border-parchment-200 bg-parchment-50">
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {archive.files.map((f, idx) => (
                    <button
                      key={f.id}
                      onClick={() => setActivePage(idx)}
                      className={cn(
                        'flex-shrink-0 w-20 h-24 rounded overflow-hidden border-2 transition-all',
                        idx === activePage ? 'border-vermilion-600 shadow-md' : 'border-transparent opacity-70 hover:opacity-100'
                      )}
                    >
                      <img src={f.thumbnailUrl} alt={`第${idx + 1}页`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
                <p className="text-xs text-ink-500 mt-2">
                  第 {activePage + 1} / {archive.files.length} 页 · {currentFile?.fileName} · {currentFile ? formatFileSize(currentFile.fileSize) : ''}
                </p>
              </div>
            )}
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-serif font-semibold text-ink-900 flex items-center gap-2">
                <Icon name="MessageSquare" size={20} />
                研究注释 <span className="text-sm font-normal text-ink-400">({archive.annotations.length})</span>
              </h2>
              <Button size="sm" variant="secondary" onClick={() => setShowAnnotationModal(true)}>
                <Icon name="Plus" size={16} /> 添加注释
              </Button>
            </div>

            {archive.annotations.length > 0 ? (
              <div className="space-y-4">
                {archive.annotations.map((ann: Annotation) => (
                  <div key={ann.id} className="p-4 bg-parchment-50 rounded-lg border border-parchment-200">
                    <div className="flex items-start gap-3">
                      <Avatar name={ann.userName} size="sm" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-ink-900 text-sm">{ann.userName}</span>
                          {ann.targetPage && <Badge color="bg-blue-100 text-blue-700">第{ann.targetPage}页</Badge>}
                          <span className="text-xs text-ink-400">{formatDateTime(ann.createdAt)}</span>
                        </div>
                        <p className="text-sm text-ink-700 leading-relaxed">{ann.content}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState
                icon="MessageSquare"
                title="暂无注释"
                description="作为研究者，您可以在此添加您的研究笔记和见解，与其他研究者分享"
              />
            )}
          </Card>

          {relatedArchives.length > 0 && (
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-serif font-semibold text-ink-900 flex items-center gap-2">
                  <Icon name="Link2" size={20} />
                  关联档案 <span className="text-sm font-normal text-ink-400">知识网络</span>
                </h2>
                <Button size="sm" variant="secondary" onClick={() => setShowRelateModal(true)}>
                  <Icon name="Plus" size={16} /> 添加关联
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {relatedArchives.map(ra => (
                  <div
                    key={ra.metadata.id}
                    onClick={() => navigate(`/archives/${ra.metadata.id}`)}
                    className="p-3 rounded-lg border border-parchment-200 hover:border-vermilion-400 hover:bg-vermilion-50/30 cursor-pointer transition-all flex gap-3"
                  >
                    {ra.files[0] && (
                      <div className="w-16 h-16 flex-shrink-0 rounded overflow-hidden bg-parchment-100">
                        <img src={ra.files[0].thumbnailUrl} alt="" className="w-full h-full object-cover" />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-ink-400 mb-0.5 font-serif">
                        {formatYear(ra.metadata.year, ra.metadata.yearPrecision, ra.metadata.yearEnd)}
                      </p>
                      <h4 className="font-serif font-medium text-ink-900 text-sm line-clamp-1">{ra.metadata.title}</h4>
                      <p className="text-xs text-ink-500 line-clamp-2 mt-0.5">{truncateText(ra.metadata.description, 60)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>

        <div className="space-y-4">
          <Card className="p-6">
            <h1 className="text-xl font-serif font-bold text-ink-900 mb-1 leading-snug">{meta.title}</h1>
            {meta.catalogNumber && (
              <p className="text-xs text-ink-400 mb-3">档案编号：{meta.catalogNumber}</p>
            )}
            <p className="text-sm text-ink-600 leading-relaxed mb-4">{meta.description}</p>

            <Divider />

            <dl className="space-y-3 text-sm">
              <div className="flex">
                <dt className="w-24 text-ink-500 flex-shrink-0">档案类型</dt>
                <dd className="text-ink-800">{getTypeLabel(meta.type)}</dd>
              </div>
              <div className="flex">
                <dt className="w-24 text-ink-500 flex-shrink-0">形成年代</dt>
                <dd className="text-ink-800 font-serif">{formatYear(meta.year, meta.yearPrecision, meta.yearEnd)}</dd>
              </div>
              {meta.creator && (
                <div className="flex">
                  <dt className="w-24 text-ink-500 flex-shrink-0">创建者</dt>
                  <dd className="text-ink-800">{meta.creator}</dd>
                </div>
              )}
              <div className="flex">
                <dt className="w-24 text-ink-500 flex-shrink-0">来源</dt>
                <dd className="text-ink-800">{meta.source}</dd>
              </div>
              {meta.physicalFormat && (
                <div className="flex">
                  <dt className="w-24 text-ink-500 flex-shrink-0">载体形态</dt>
                  <dd className="text-ink-800">{meta.physicalFormat}</dd>
                </div>
              )}
              {meta.dimensions && (
                <div className="flex">
                  <dt className="w-24 text-ink-500 flex-shrink-0">尺寸</dt>
                  <dd className="text-ink-800">{meta.dimensions}</dd>
                </div>
              )}
              {meta.language && (
                <div className="flex">
                  <dt className="w-24 text-ink-500 flex-shrink-0">语言</dt>
                  <dd className="text-ink-800">{meta.language}</dd>
                </div>
              )}
              <div className="flex">
                <dt className="w-24 text-ink-500 flex-shrink-0">文件数量</dt>
                <dd className="text-ink-800">{archive.files.length} 页/件</dd>
              </div>
              <div className="flex">
                <dt className="w-24 text-ink-500 flex-shrink-0">入库时间</dt>
                <dd className="text-ink-800">{formatDate(meta.createdAt)}</dd>
              </div>
              <div className="flex">
                <dt className="w-24 text-ink-500 flex-shrink-0">更新时间</dt>
                <dd className="text-ink-800">{formatDate(meta.updatedAt)}</dd>
              </div>
            </dl>
          </Card>

          {archive.relatedPeople.length > 0 && (
            <Card className="p-6">
              <h3 className="font-serif font-semibold text-ink-900 mb-3 flex items-center gap-2">
                <Icon name="User" size={18} /> 相关人物
              </h3>
              <div className="space-y-3">
                {archive.relatedPeople.map(p => (
                  <div key={p.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-parchment-50 cursor-pointer"
                    onClick={() => navigate(`/people`)}>
                    <Avatar name={p.name} />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-ink-900 text-sm">{p.name}</p>
                      {p.role && <p className="text-xs text-ink-500">{p.role}</p>}
                      {(p.birthYear || p.deathYear) && (
                        <p className="text-xs text-ink-400 font-serif">
                          {p.birthYear || '?'} — {p.deathYear || '?'}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {archive.relatedPlaces.length > 0 && (
            <Card className="p-6">
              <h3 className="font-serif font-semibold text-ink-900 mb-3 flex items-center gap-2">
                <Icon name="MapPin" size={18} /> 相关地点
              </h3>
              <div className="space-y-2">
                {archive.relatedPlaces.map(p => (
                  <div key={p.id} className="p-2 rounded-lg hover:bg-parchment-50 cursor-pointer"
                    onClick={() => navigate('/geography')}>
                    <p className="font-medium text-ink-900 text-sm flex items-center gap-1.5">
                      <Icon name="Globe" size={14} className="text-vermilion-600" /> {p.name}
                    </p>
                    {p.hierarchy && (
                      <p className="text-xs text-ink-400 ml-5.5 mt-0.5">{p.hierarchy.join(' / ')}</p>
                    )}
                  </div>
                ))}
              </div>
            </Card>
          )}

          {archive.relatedThemes.length > 0 && (
            <Card className="p-6">
              <h3 className="font-serif font-semibold text-ink-900 mb-3 flex items-center gap-2">
                <Icon name="Tags" size={18} /> 主题分类
              </h3>
              <div className="flex flex-wrap gap-2">
                {archive.relatedThemes.map(t => (
                  <Tag key={t.id} className="cursor-pointer"
                    style={{ backgroundColor: `${t.color}15`, color: t.color, borderColor: `${t.color}40` }}
                    onClick={() => navigate(`/themes/${t.id}`)}>
                    {t.name}
                  </Tag>
                ))}
              </div>
            </Card>
          )}
        </div>
      </div>

      <Modal open={showRequestModal} onClose={() => setShowRequestModal(false)} title="查阅权限申请" size="md">
        <div className="space-y-4">
          <div className="p-4 bg-parchment-100 rounded-lg">
            <p className="text-sm text-ink-600">
              您正在申请查阅：<span className="font-semibold text-ink-900">{meta.title}</span>
            </p>
            <p className="text-xs text-ink-500 mt-1">
              权限级别：{getAccessLevelLabel(meta.accessLevel)}
            </p>
          </div>
          <div>
            <Label>查阅用途 <span className="text-vermilion-600">*</span></Label>
            <Textarea
              rows={4}
              placeholder="请详细说明您的查阅用途，包括研究课题、使用方式等信息…"
              value={requestPurpose}
              onChange={e => setRequestPurpose(e.target.value)}
            />
          </div>
          <div>
            <Label>研究课题</Label>
            <Input
              placeholder="如：戊戌变法史研究"
              value={requestResearchTopic}
              onChange={e => setRequestResearchTopic(e.target.value)}
            />
          </div>
          <div>
            <Label>所属机构</Label>
            <Input
              placeholder="如：某大学历史系"
              value={requestAffiliation}
              onChange={e => setRequestAffiliation(e.target.value)}
            />
          </div>
          <p className="text-xs text-ink-500">
            <Icon name="AlertCircle" size={14} className="inline mr-1 text-amber-600" />
            提交后将由档案管理员审核，审核通过后您将获得该档案30天的查阅权限。
          </p>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="ghost" onClick={() => setShowRequestModal(false)}>取消</Button>
            <Button onClick={handleSubmitRequest} disabled={!requestPurpose.trim()}>提交申请</Button>
          </div>
        </div>
      </Modal>

      <Modal open={showAnnotationModal} onClose={() => setShowAnnotationModal(false)} title="添加研究注释" size="md">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-sm text-ink-500">
            <Icon name="BookOpen" size={16} />
            当前添加到：第 {activePage + 1} 页
          </div>
          <div>
            <Label>注释内容</Label>
            <Textarea
              rows={5}
              placeholder="请输入您的研究笔记、考证见解或相关参考资料…"
              value={newAnnotation}
              onChange={e => setNewAnnotation(e.target.value)}
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="ghost" onClick={() => setShowAnnotationModal(false)}>取消</Button>
            <Button onClick={handleSubmitAnnotation} disabled={!newAnnotation.trim()}>发布注释</Button>
          </div>
        </div>
      </Modal>

      <Modal open={showRelateModal} onClose={() => setShowRelateModal(false)} title="添加关联档案" size="lg">
        <div className="space-y-4">
          <div className="relative">
            <Icon name="Search" size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
            <Input
              placeholder="搜索要关联的档案…"
              className="pl-10"
              value={relateKeyword}
              onChange={e => setRelateKeyword(e.target.value)}
            />
          </div>
          {candidates.length > 0 ? (
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {candidates.map(c => (
                <div key={c.metadata.id} className="flex items-center gap-3 p-3 rounded-lg border border-parchment-200 hover:border-vermilion-400 hover:bg-parchment-50 transition-colors">
                  {c.files[0] && (
                    <div className="w-14 h-14 rounded overflow-hidden flex-shrink-0 bg-parchment-100">
                      <img src={c.files[0].thumbnailUrl} alt="" className="w-full h-full object-cover" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm text-ink-900">{c.metadata.title}</p>
                    <p className="text-xs text-ink-500 font-serif">
                      {formatYear(c.metadata.year, c.metadata.yearPrecision, c.metadata.yearEnd)} · {getTypeLabel(c.metadata.type)}
                    </p>
                  </div>
                  <Button size="sm" variant="secondary" onClick={() => handleRelateArchive(c.metadata.id)}>
                    <Icon name="Link2" size={14} /> 关联
                  </Button>
                </div>
              ))}
            </div>
          ) : relateKeyword ? (
            <EmptyState icon="Search" title="未找到匹配的档案" />
          ) : (
            <EmptyState icon="Search" title="请输入关键词搜索" description="输入档案标题或描述中的关键词进行搜索" />
          )}
        </div>
      </Modal>
    </div>
  )
}
