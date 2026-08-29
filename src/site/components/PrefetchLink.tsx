import { forwardRef, type ComponentPropsWithoutRef } from 'react'
import { Link } from 'react-router-dom'
import { prefetchRoute } from '../lib/routes'

type PrefetchLinkProps = ComponentPropsWithoutRef<typeof Link>

/**
 * 与 react-router 的 Link 完全一致，只是指针一进入就预取目标页 chunk。
 * 页面正文里的入口链接也用上它，点击时才不会中途出现加载态。
 */
const PrefetchLink = forwardRef<HTMLAnchorElement, PrefetchLinkProps>(function PrefetchLink(
  { to, onPointerEnter, onFocus, ...rest },
  ref,
) {
  const warm = () => {
    if (typeof to === 'string') void prefetchRoute(to)
  }

  return (
    <Link
      ref={ref}
      to={to}
      onPointerEnter={(event) => {
        warm()
        onPointerEnter?.(event)
      }}
      onFocus={(event) => {
        warm()
        onFocus?.(event)
      }}
      {...rest}
    />
  )
})

export default PrefetchLink
