import { useNavigate } from 'react-router-dom'
import { Icon, Button, Card, Badge, EmptyState } from '@/components/ui'
import { useApp } from '@/context/AppContext'
import { formatDate, truncateText } from '@/lib/utils'

export default function Exhibitions() {
  const navigate = useNavigate()
  const { exhibitions } = useApp()
  const published = exhibitions.filter(e => e.published)

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-serif font-bold text-ink-900 mb-1">数字展览</h1>
          <p className="text-sm text-ink-500">精选档案，打造可嵌入官网的在线专题展览</p>
        </div>
        <Button>
          <Icon name="Plus" size={16} /> 创建展览
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {published.map(ex => (
          <Card
            key={ex.id}
            onClick={() => navigate(`/exhibitions/${ex.id}`)}
            className="overflow-hidden cursor-pointer group hover:shadow-xl transition-all"
          >
            <div className="aspect-[16/9] relative overflow-hidden bg-parchment-100">
              <img src={ex.coverImage} alt={ex.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-ink-900/20 to-transparent" />
              <div className="absolute top-3 left-3">
                <Badge color="bg-white/90 backdrop-blur text-ink-900">
                  <Icon name="Sparkles" size={12} className="mr-1" />
                  数字展览
                </Badge>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="font-serif font-bold text-white text-xl mb-1 group-hover:text-parchment-200 transition-colors leading-snug">
                  {ex.title}
                </h3>
                {ex.subtitle && <p className="text-parchment-200 text-sm">{ex.subtitle}</p>}
              </div>
            </div>
            <div className="p-4">
              <p className="text-sm text-ink-600 line-clamp-2 mb-3">{truncateText(ex.description, 100)}</p>
              <div className="flex items-center justify-between text-xs text-ink-500">
                <span className="flex items-center gap-1">
                  <Icon name="User" size={12} /> 策展人：{ex.curator}
                </span>
                <span>{ex.sections.reduce((sum, s) => sum + s.items.length, 0)} 件展品</span>
              </div>
              <div className="mt-3 pt-3 border-t border-parchment-200 flex items-center justify-between">
                <span className="text-xs text-ink-400">更新于 {formatDate(ex.updatedAt)}</span>
                <span className="text-sm text-vermilion-600 font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                  参观展览 <Icon name="ChevronRight" size={14} />
                </span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {published.length === 0 && (
        <Card className="p-12">
          <EmptyState
            icon="Sparkles"
            title="暂无数字展览"
            description="您可以从精选档案中挑选素材，策划制作一期数字展览专题"
            action={<Button><Icon name="Plus" size={16} /> 创建第一个展览</Button>}
          />
        </Card>
      )}
    </div>
  )
}
