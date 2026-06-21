import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="container px-4 py-24">
      <div className="mx-auto max-w-2xl rounded-[2rem] border border-stone-300 bg-white/85 p-10 text-center shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.36em] text-amber-800">未找到页面</p>
        <h1 className="mt-4 text-4xl font-semibold text-stone-950">这页暂时没有老物件可看</h1>
        <p className="mt-4 text-sm leading-8 text-stone-600">
          你访问的内容不存在，可能是链接写错了，也可能这个页面还没收录进馆。
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex rounded-full bg-stone-900 px-5 py-3 text-sm font-semibold text-[#f6ead5] transition hover:-translate-y-0.5"
        >
          回到首页
        </Link>
      </div>
    </div>
  )
}
