import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Icon, Button, Card, Badge, Modal, Textarea, Label, Avatar, EmptyState } from '@/components/ui'
import { useApp } from '@/context/AppContext'
import { formatDate, formatDateTime, getAccessLevelLabel, getAccessLevelColor, truncateText } from '@/lib/utils'
import type { ApprovalStatus } from '@/types'
import { cn } from '@/lib/utils'

type TabType = 'pending' | 'approved' | 'rejected'

export default function AccessRequests() {
  const navigate = useNavigate()
  const { accessRequests, archives, store, refreshData, currentUser } = useApp()
  const [activeTab, setActiveTab] = useState<TabType>('pending')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [reviewNote, setReviewNote] = useState('')

  const filtered = accessRequests.filter(r => r.status === activeTab)
  const selected = accessRequests.find(r => r.id === selectedId)
  const selectedArchive = selected ? archives.find(a => a.metadata.id === selected.archiveId) : null

  const handleReview = (approved: boolean) => {
    if (!selected) return
    store.reviewAccessRequest(selected.id, approved, reviewNote.trim() || undefined)
    setSelectedId(null)
    setReviewNote('')
    refreshData()
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-serif font-bold text-ink-900 mb-1">查阅申请审核</h1>
        <p className="text-sm text-ink-500">管理档案查阅权限，审核公众与研究者的查阅请求</p>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-ink-500">待审核</p>
              <p className="text-2xl font-bold text-amber-600">{accessRequests.filter(r => r.status === 'pending').length}</p>
            </div>
            <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
              <Icon name="AlertCircle" size={20} className="text-amber-600" />
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-ink-500">已通过</p>
              <p className="text-2xl font-bold text-green-600">{accessRequests.filter(r => r.status === 'approved').length}</p>
            </div>
            <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
              <Icon name="Check" size={20} className="text-green-600" />
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-ink-500">已拒绝</p>
              <p className="text-2xl font-bold text-red-600">{accessRequests.filter(r => r.status === 'rejected').length}</p>
            </div>
            <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
              <Icon name="X" size={20} className="text-red-600" />
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-ink-500">总计</p>
              <p className="text-2xl font-bold text-ink-900">{accessRequests.length}</p>
            </div>
            <div className="w-10 h-10 rounded-lg bg-parchment-100 flex items-center justify-center">
              <Icon name="ShieldCheck" size={20} className="text-ink-600" />
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <Card className="lg:col-span-2 overflow-hidden">
          <div className="flex border-b border-parchment-200">
            {(['pending', 'approved', 'rejected'] as TabType[]).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  'flex-1 py-3 text-sm font-medium transition-colors relative',
                  activeTab === tab ? 'text-vermilion-600' : 'text-ink-500 hover:text-ink-700'
                )}
              >
                {tab === 'pending' && `待审核 (${accessRequests.filter(r => r.status === 'pending').length})`}
                {tab === 'approved' && `已通过 (${accessRequests.filter(r => r.status === 'approved').length})`}
                {tab === 'rejected' && `已拒绝 (${accessRequests.filter(r => r.status === 'rejected').length})`}
                {activeTab === tab && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-vermilion-600" />}
              </button>
            ))}
          </div>

          <div className="overflow-y-auto max-h-[600px]">
            {filtered.length > 0 ? (
              <ul className="divide-y divide-parchment-100">
                {filtered.map(r => {
                  const arch = archives.find(a => a.metadata.id === r.archiveId)
                  const isSelected = r.id === selectedId
                  return (
                    <li
                      key={r.id}
                      onClick={() => setSelectedId(r.id)}
                      className={cn(
                        'p-4 cursor-pointer transition-colors',
                        isSelected ? 'bg-vermilion-50/60' : 'hover:bg-parchment-50'
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <Avatar name={r.userName} size="sm" />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="text-sm font-medium text-ink-900">{r.userName}</p>
                              <p className="text-xs text-ink-500">{formatDate(r.requestedAt)}</p>
                            </div>
                            <Badge color={r.status === 'approved' ? 'bg-green-100 text-green-700' : r.status === 'rejected' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'}>
                              {r.status === 'approved' ? '已通过' : r.status === 'rejected' ? '已拒绝' : '待审核'}
                            </Badge>
                          </div>
                          {arch && (
                            <p className="text-sm font-medium text-ink-700 mt-1.5 line-clamp-1">
                              📄 {arch.metadata.title}
                            </p>
                          )}
                          <p className="text-xs text-ink-500 mt-1 line-clamp-2">{truncateText(r.purpose, 60)}</p>
                        </div>
                      </div>
                    </li>
                  )
                })}
              </ul>
            ) : (
              <EmptyState
                icon="Check"
                title={activeTab === 'pending' ? '暂无待审核申请' : activeTab === 'approved' ? '暂无已通过申请' : '暂无已拒绝申请'}
              />
            )}
          </div>
        </Card>

        <Card className="lg:col-span-3 p-6">
          {selected ? (
            <div>
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-3">
                  <Avatar name={selected.userName} size="lg" />
                  <div>
                    <h3 className="font-serif font-semibold text-ink-900 text-lg">{selected.userName}</h3>
                    <p className="text-sm text-ink-500">{selected.userEmail}</p>
                    {selected.affiliation && <p className="text-xs text-ink-400">{selected.affiliation}</p>}
                  </div>
                </div>
                <Badge color={selected.status === 'approved' ? 'bg-green-100 text-green-700' : selected.status === 'rejected' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'}>
                  {selected.status === 'approved' ? '已通过' : selected.status === 'rejected' ? '已拒绝' : '待审核'}
                </Badge>
              </div>

              {selectedArchive && (
                <div
                  className="p-4 bg-parchment-50 rounded-lg border border-parchment-200 mb-4 cursor-pointer hover:border-vermilion-300 transition-colors"
                  onClick={() => navigate(`/archives/${selectedArchive.metadata.id}`)}
                >
                  <div className="flex gap-4">
                    {selectedArchive.files[0] && (
                      <div className="w-20 h-20 flex-shrink-0 rounded overflow-hidden bg-parchment-100">
                        <img src={selectedArchive.files[0].thumbnailUrl} alt="" className="w-full h-full object-cover" />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge color={getAccessLevelColor(selectedArchive.metadata.accessLevel)}>
                          {getAccessLevelLabel(selectedArchive.metadata.accessLevel)}
                        </Badge>
                      </div>
                      <h4 className="font-serif font-semibold text-ink-900">{selectedArchive.metadata.title}</h4>
                      <p className="text-sm text-ink-500 mt-1 line-clamp-2">{truncateText(selectedArchive.metadata.description, 100)}</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <Label>申请时间</Label>
                  <p className="text-sm text-ink-700">{formatDateTime(selected.requestedAt)}</p>
                </div>
                {selected.researchTopic && (
                  <div>
                    <Label>研究课题</Label>
                    <p className="text-sm text-ink-700">{selected.researchTopic}</p>
                  </div>
                )}
                <div>
                  <Label>查阅用途</Label>
                  <p className="text-sm text-ink-700 bg-parchment-50 p-3 rounded border border-parchment-200 leading-relaxed">
                    {selected.purpose}
                  </p>
                </div>
                {selected.reviewedAt && (
                  <>
                    <div className="h-px bg-parchment-200" />
                    <div>
                      <Label>审核时间</Label>
                      <p className="text-sm text-ink-700">{formatDateTime(selected.reviewedAt)}</p>
                    </div>
                    {selected.reviewerNote && (
                      <div>
                        <Label>审核意见</Label>
                        <p className="text-sm text-ink-700 bg-parchment-50 p-3 rounded border border-parchment-200">
                          {selected.reviewerNote}
                        </p>
                      </div>
                    )}
                    {selected.expiresAt && (
                      <div>
                        <Label>权限有效期至</Label>
                        <p className="text-sm text-ink-700">{formatDate(selected.expiresAt)}</p>
                      </div>
                    )}
                  </>
                )}
              </div>

              {selected.status === 'pending' && (
                <div className="mt-6 pt-6 border-t border-parchment-200 space-y-4">
                  <div>
                    <Label>审核意见（可选）</Label>
                    <Textarea
                      rows={3}
                      placeholder="填写审核意见，如通过可说明注意事项，如拒绝可说明原因…"
                      value={reviewNote}
                      onChange={e => setReviewNote(e.target.value)}
                    />
                  </div>
                  <div className="flex gap-3">
                    <Button variant="danger" onClick={() => handleReview(false)} className="flex-1">
                      <Icon name="X" size={16} /> 拒绝申请
                    </Button>
                    <Button onClick={() => handleReview(true)} className="flex-1">
                      <Icon name="Check" size={16} /> 通过审核
                    </Button>
                  </div>
                  <p className="text-xs text-ink-500 text-center">
                    通过后将授予该用户30天的查阅权限
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="h-full flex items-center justify-center">
              <EmptyState icon="ShieldCheck" title="选择申请查看详情" description="从左侧列表选择一份查阅申请，查看详细信息并进行审核处理" />
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
