import { QueryState } from '@/shared/components/QueryState'
import { lookProps, SECTION_LOOK } from '@/shared/lib/look'
import { useDocumentTitle } from '@/shared/lib/useDocumentTitle'
import { HeroSlider, type Slide } from '../components/HeroSlider'
import {
  CategoriesSection,
  FeatureSection,
  ImageSection,
  ProductsSection,
  PromoSection,
  SplitSection,
  TestimonialsSection,
  TextSection,
  TilesSection,
} from '../components/Sections'
import { TrustStrip, type TrustItem } from '../components/TrustStrip'
import { list, str, type HomeSection } from '../layout/types'
import { useHomeLayout } from '../layout/useHomeLayout'

const toSlide = (s: Record<string, unknown>): Slide => ({
  style: str(s, 'style') || 'overlay',
  eyebrow: str(s, 'eyebrow'),
  title: str(s, 'title'),
  subtitle: str(s, 'subtitle'),
  buttonLabel: str(s, 'buttonLabel'),
  link: str(s, 'link'),
  secondButtonLabel: str(s, 'secondButtonLabel'),
  secondLink: str(s, 'secondLink'),
  image: str(s, 'image'),
  mobileImage: str(s, 'mobileImage'),
})

const toTrust = (s: Record<string, unknown>): TrustItem => ({ icon: str(s, 'icon'), color: str(s, 'color') || 'green', title: str(s, 'title'), text: str(s, 'text') })

function Section({ section, preview, item }: { section: HomeSection; preview: boolean; item: number | null }) {
  const props = { id: `home-${section.id}`, settings: section.settings }
  switch (section.type) {
    case 'hero': return <HeroSlider slides={list(section.settings, 'slides').map(toSlide)} still={preview} showSlide={item} />
    case 'trust': return <TrustStrip items={list(section.settings, 'items').map(toTrust)} still={preview} />
    case 'categories': return <CategoriesSection {...props} />
    case 'split': return <SplitSection {...props} />
    case 'products': return <ProductsSection {...props} />
    case 'promo': return <PromoSection {...props} />
    case 'feature': return <FeatureSection {...props} />
    case 'tiles': return <TilesSection {...props} />
    case 'testimonials': return <TestimonialsSection {...props} />
    case 'text': return <TextSection {...props} />
    case 'image': return <ImageSection {...props} preview={preview} />
    default: return null
  }
}

/** The home page is a list of sections, arranged in the admin under Pages → Home page. */
export function HomePage() {
  useDocumentTitle()
  const { layout, isLoading, error, preview, focus } = useHomeLayout()

  return (
    <QueryState isLoading={isLoading} error={error} loading={<div className="hero skeleton" aria-hidden="true" />}>
      {layout?.sections.filter((s) => s.visible).map((s) => {
        const selected = preview && focus?.id === s.id
        // The colours and text sizes chosen for this section in the editor.
        const look = lookProps(s.settings.look, 'sx', SECTION_LOOK)
        return (
          <div key={s.id} data-section={s.id} data-type={s.type} className={`home-section ${look.className}${selected ? ' selected' : ''}`} style={look.style}>
            <Section section={s} preview={preview} item={selected ? focus.item : null} />
          </div>
        )
      })}
    </QueryState>
  )
}
