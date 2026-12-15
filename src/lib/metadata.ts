import type { Metadata } from 'next';
import { site } from './site';
export const siteMetadata: Metadata = { title: {default: `${site.name} | Data Science Portfolio`, template: `%s | ${site.name}`}, description: site.tagline, keywords: ['Data Science','Machine Learning','Python','SQL','Power BI','Sri Lanka'], authors: [{name:site.name}], metadataBase: new URL(site.url), openGraph: {title:site.name,description:site.tagline,images:['/og-image.png'],type:'website'}, twitter:{card:'summary_large_image',title:site.name,description:site.tagline,images:['/og-image.png']} };
