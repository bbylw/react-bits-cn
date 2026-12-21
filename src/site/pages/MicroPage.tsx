import PageHeader from '../components/PageHeader'
import Showcase from '../components/Showcase'
import { MICRO, MICRO_COMPONENTS } from '../data/micro'
import { usePageMeta } from '../lib/usePageMeta'

export default function MicroPage() {
  usePageMeta(
    '微交互',
    '51 个面向 AI 界面与高频操作的微交互控件：状态球、代理授权、提示词输入、审阅差异与各种各样的弹性反馈。',
  )

  return (
    <>
      <PageHeader
        eyebrow="Micro"
        title="微交互"
        description="为 AI 界面与高频操作准备的细粒度交互控件：状态球、代理授权、提示词输入、审阅差异与各种弹性反馈，全部可直接取用。"
        count={MICRO.length}
      />

      <div className="mx-auto grid max-w-7xl gap-5 px-5 py-14 md:grid-cols-2 md:px-8 md:py-20 xl:grid-cols-3">
        {MICRO.map((item) => (
          <Showcase
            key={item.name}
            name={item.name}
            description={item.desc}
            height={item.height}
            tags={item.tags}
          >
            {item.node ?? MICRO_COMPONENTS[item.name]}
          </Showcase>
        ))}
      </div>
    </>
  )
}