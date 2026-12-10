import { useEffect } from 'react';
import { seo, brand } from '../config/brand';

interface PageMetaOptions {
  title?: string;
  description?: string;
  canonicalPath?: string;
  ogImage?: string;
}

export function usePageMeta({ title, description, canonicalPath, ogImage }: PageMetaOptions) {
  useEffect(() => {
    const fullTitle = title ? seo.titleTemplate.replace('%s', title) : seo.defaultTitle;
    const desc = description || seo.defaultDescription;
    const canonical = `${brand.siteUrl.replace(/\/$/, '')}${canonicalPath || window.location.pathname}`;
    const image = ogImage || seo.defaultOgImage;

    document.title = fullTitle;

    const setMeta = (selector: string, attr: string, value: string) => {
      let el = document.head.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement('meta');
        // derive name/property from selector
        if (selector.includes('property=')) {
          const match = selector.match(/property="([^"]+)"/);
          if (match) el.setAttribute('property', match[1]);
        } else if (selector.includes('name=')) {
          const match = selector.match(/name="([^"]+)"/);
          if (match) el.setAttribute('name', match[1]);
        }
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', 'content', desc);
    setMeta('meta[property="og:title"]', 'content', fullTitle);
    setMeta('meta[property="og:description"]', 'content', desc);
    setMeta('meta[property="og:image"]', 'content', image);
    setMeta('meta[property="og:url"]', 'content', canonical);
    setMeta('meta[name="twitter:title"]', 'content', fullTitle);
    setMeta('meta[name="twitter:description"]', 'content', desc);
    setMeta('meta[name="twitter:image"]', 'content', image);

    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', canonical);
  }, [title, description, canonicalPath, ogImage]);
}
