import { useEffect } from 'react'

const SITE_URL = 'https://englishcoachidiomas.com'

function headElement(selector, tag, attributes) {
  const existing = document.head.querySelector(selector)
  if (existing) return existing
  const element = document.createElement(tag)
  Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, value))
  return document.head.appendChild(element)
}

export function useSeo({ title, description, path }) {
  useEffect(() => {
    document.title = title
    headElement('meta[name="description"]', 'meta', { name: 'description' }).setAttribute('content', description)
    headElement('link[rel="canonical"]', 'link', { rel: 'canonical' }).setAttribute('href', `${SITE_URL}${path}`)
  }, [title, description, path])
}
