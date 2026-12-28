import { useSyncExternalStore, useEffect, type AnchorHTMLAttributes, type MouseEvent, type ReactNode } from 'react'

export const routes = {
  home: '/',
  about: '/about',
  how: '/how-it-works',
  features: '/features',
  why: '/why-birqai',
  pricing: '/#pricing',
  blog: '/blog',
  contact: '/contact',
} as const

export type RouteKey = keyof typeof routes

interface RouteState {
  pathname: string
  search: string
  hash: string
}

const listeners = new Set<() => void>()

function readLocation(): RouteState {
  const { pathname, search, hash } = window.location
  return { pathname, search, hash }
}

let currentLocation = readLocation()

function emitLocation() {
  currentLocation = readLocation()
  listeners.forEach(listener => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

function scrollToTarget(hash: string) {
  if (hash) {
    const targetId = decodeURIComponent(hash.slice(1))
    let attempts = 0
    const scrollWhenReady = () => {
      const element = document.getElementById(targetId)
      if (element) {
        element.scrollIntoView()
        return
      }
      if (attempts++ < 5) window.requestAnimationFrame(scrollWhenReady)
    }
    window.requestAnimationFrame(scrollWhenReady)
    return
  }
  window.scrollTo({ top: 0, left: 0 })
}

if (typeof window !== 'undefined') {
  window.addEventListener('popstate', () => {
    emitLocation()
    scrollToTarget(currentLocation.hash)
  })
}

export function normalizePathname(pathname: string) {
  return pathname.replace(/\/+$/, '') || '/'
}

export function isInternalHref(href: string) {
  return href.startsWith('/') && !href.startsWith('//')
}

export function navigate(to: string, options?: { replace?: boolean }) {
  const url = new URL(to, window.location.origin)
  if (url.origin !== window.location.origin) {
    window.location.assign(to)
    return
  }
  const next = url.pathname + url.search + url.hash
  const current = window.location.pathname + window.location.search + window.location.hash
  if (next === current) {
    scrollToTarget(url.hash)
    return
  }
  if (options?.replace) window.history.replaceState(null, '', next)
  else window.history.pushState(null, '', next)
  emitLocation()
  scrollToTarget(url.hash)
}

export function handleLinkClick(event: MouseEvent<HTMLAnchorElement>, href?: string) {
  if (!href || !isInternalHref(href)) return
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  navigate(href)
}

export function useRoute(): RouteState {
  return useSyncExternalStore(subscribe, () => currentLocation)
}

export function useDocumentTitle(title?: string) {
  useEffect(() => {
    if (!title) return
    const previous = document.title
    document.title = title
    return () => { document.title = previous }
  }, [title])
}

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  to: string
  children?: ReactNode
}

export function Link({ to, onClick, children, ...rest }: LinkProps) {
  return <a href={to} onClick={event => {
    onClick?.(event)
    handleLinkClick(event, to)
  }} {...rest}>{children}</a>
}

export function linkProps(to: string) {
  return {
    href: to,
    onClick: (event: MouseEvent<HTMLAnchorElement>) => handleLinkClick(event, to),
  }
}
