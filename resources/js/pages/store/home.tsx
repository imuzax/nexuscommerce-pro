import { Link, usePage } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ProductCard } from '@/components/store/product-card';
import { Seo } from '@/components/store/seo';
import type { ProductCard as Card } from '@/types/commerce';

type Banner = {
    id?: number;
    title: string;
    subtitle: string | null;
    image: string | null;
    link: string | null;
    button_text: string | null;
    offer_code?: string | null;
    effects?: string[];
};
type CouponChip = { code: string; description: string | null };
type ShopCategory = { name: string; slug: string; image: string | null };
type Collection = { name: string; slug: string; description: string | null; image: string | null; type: string };
type Quote = { name: string; rating: number; body: string };
type Festival = { title: string; subtitle: string; effects: string[]; products: Card[] };
type Reel = { title: string; caption: string | null; embed_url: string; thumbnail: string | null; product: { name: string; slug: string } | null };

export default function Home({
    banners,
    coupons = [],
    featured,
    newest,
    shopCategories,
    promos,
    offers,
    collections,
    quotes,
    festival = null,
    reels = [],
}: {
    banners: Banner[];
    coupons?: CouponChip[];
    featured: Card[];
    newest: Card[];
    shopCategories: ShopCategory[];
    promos: Banner[];
    offers: Card[];
    collections: Collection[];
    quotes: Quote[];
    festival?: Festival | null;
    reels?: Reel[];
}) {
    const { store } = usePage().props;
    const rooms = collections.filter((collection) => collection.type === 'room');
    const slides = banners.length > 0 ? banners : [{ title: 'Come on in.', subtitle: store.tagline, image: null, link: '/products', button_text: 'Start shopping', effects: ['lights'] }];

    return (
        <div>
            <Seo title={store.seo.title} description={store.seo.description} path="/" />
            <HeroSlider slides={slides} coupons={coupons} />

            <section className="mx-auto max-w-7xl px-4 py-6 md:px-6">
                <div className="shelf flex gap-4 overflow-x-auto pb-1">
                    {shopCategories.map((category) => (
                        <Link key={category.slug} href={`/products?category=${category.slug}`} className="w-[4.75rem] shrink-0 text-center md:w-24">
                            <span className="mx-auto block size-16 overflow-hidden rounded-full bg-white shadow-sm ring-4 ring-white md:size-20">
                                {category.image && <img src={category.image} alt="" className="h-full w-full object-cover" />}
                            </span>
                            <span className="mt-2 block text-xs font-medium text-[#121417]">{category.name}</span>
                        </Link>
                    ))}
                </div>
            </section>

            <ProductGrid kicker="Popular" title="What people are buying" href="/products?sort=featured" products={featured.slice(0, 8)} tone="popular" />

            {promos.length > 0 && (
                <section className="mx-auto max-w-7xl px-4 py-8 md:px-6">
                    <SectionTitle kicker="Look around" title="Two good places to start" />
                    <div className="grid gap-4 md:grid-cols-5">
                        {promos.slice(0, 2).map((promo, index) => (
                            <Link key={promo.title} href={promo.link || '/products'} className={`group relative isolate flex min-h-[32rem] overflow-hidden rounded-[1.75rem] bg-[#1a120c] ${index === 0 ? 'md:col-span-3' : 'md:col-span-2'}`}>
                                {promo.image && <img src={promo.image} alt="" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]" />}
                                <span className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-[#1a120c] via-[#1a120c]/80 to-transparent" />
                                <span className="relative mt-auto flex w-full flex-col p-6 md:p-8">
                                    <span className="w-fit rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold tracking-[0.16em] text-[#ffd27a] uppercase ring-1 ring-white/25">{(promo.button_text || 'Shop').replace(/^shop\s+/i, '')}</span>
                                    <span className="mt-4 block max-w-md font-display text-4xl leading-none text-white md:text-5xl">{promo.title}</span>
                                    <span className="mt-3 block max-w-sm text-sm leading-6 text-white">{promo.subtitle}</span>
                                    <span className="mt-6 inline-flex w-fit items-center rounded-full bg-white px-5 py-2.5 text-sm font-medium text-[#1a120c]">{promo.button_text || 'Shop'}</span>
                                </span>
                            </Link>
                        ))}
                    </div>
                </section>
            )}

            {rooms.length > 0 && (
                <section className="mx-auto max-w-7xl px-4 py-4 md:px-6">
                    <SectionTitle kicker="Rooms" title="Pick a room" />
                    <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
                        {rooms.map((room) => (
                            <Link key={room.slug} href={`/collection/${room.slug}`} className="overflow-hidden rounded-2xl bg-white">
                                {room.image && <img src={room.image} alt="" className="aspect-[4/5] w-full object-cover" />}
                                <span className="block p-3 text-sm font-medium">{room.name}</span>
                            </Link>
                        ))}
                    </div>
                </section>
            )}

            {festival && (
                <section className="relative mx-auto my-8 max-w-7xl overflow-hidden rounded-[2rem] bg-[#4a1c12] px-4 pt-16 pb-8 text-white md:px-6">
                    <Maala />
                    <div className="relative">
                        <SectionTitle kicker="Special" title={festival.title} light />
                        {festival.subtitle && <p className="mb-6 max-w-lg text-sm text-white">{festival.subtitle}</p>}
                        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                            {festival.products.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {reels.length > 0 && (
                <section className="mx-auto max-w-7xl px-4 py-8 md:px-6">
                    <SectionTitle kicker="Videos" title="See it in the room" />
                    <div className="mt-4 flex gap-4 overflow-x-auto pb-2">
                        {reels.map((reel) => (
                            <article key={reel.title} className="w-56 shrink-0 overflow-hidden rounded-2xl bg-white">
                                <div className="aspect-[9/16] bg-black">
                                    <iframe title={reel.title} src={reel.embed_url} className="h-full w-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
                                </div>
                                <div className="p-3">
                                    <h3 className="text-sm font-medium">{reel.title}</h3>
                                    {reel.product && <Link href={`/product/${reel.product.slug}`} className="mt-1 block text-xs text-[#2563eb]">{reel.product.name}</Link>}
                                </div>
                            </article>
                        ))}
                    </div>
                </section>
            )}
            <ProductGrid kicker="New" title="Just added" href="/products?sort=newest" products={newest.slice(0, 4)} />
            <ProductGrid kicker="Offers" title="Good prices right now" href="/collection/under-999" products={offers.slice(0, 4)} tone="offer" />

            {quotes.length > 0 && (
                <section className="mx-auto max-w-7xl px-4 py-10 md:px-6">
                    <SectionTitle kicker="Reviews" title="What buyers are saying" />
                    <div className="grid gap-4 md:grid-cols-3">
                        {quotes.map((quote) => (
                            <article key={quote.name + quote.body} className="flex flex-col rounded-3xl bg-white p-6 shadow-sm">
                                <p className="font-display text-6xl leading-none text-[#e7b089]">“</p>
                                <p className="mt-2 flex-1 text-base leading-7 text-[#121417]">{quote.body}</p>
                                <div className="mt-6 flex items-center justify-between border-t border-[#f0e6dc] pt-4">
                                    <p className="text-sm font-semibold">{quote.name}</p>
                                    <p className="text-sm">⭐ {quote.rating}.0</p>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
}

function SectionTitle({ kicker, title, href, light = false }: { kicker: string; title: string; href?: string; light?: boolean }) {
    return (
        <div className="mb-5 flex items-end justify-between gap-4">
            <div>
                <p className={`text-[11px] font-semibold tracking-[0.2em] uppercase ${light ? 'text-[#ffd27a]' : 'text-[#c45c26]'}`}>{kicker}</p>
                <h2 className={`mt-1 font-display text-3xl md:text-4xl ${light ? 'text-white' : 'text-[#121417]'}`}>{title}</h2>
            </div>
            {href && <Link href={href} className={`text-sm font-medium ${light ? 'text-[#ffd27a]' : 'text-[#2563eb]'}`}>View all</Link>}
        </div>
    );
}

function Maala() {
    return (
        <div className="maala" aria-hidden>
            {Array.from({ length: 22 }, (_, bead) => <i key={bead} style={{ left: `${bead * 4.6}%`, animationDelay: `${bead * 0.12}s` }} />)}
        </div>
    );
}

function PopularPins() {
    return (
        <div className="popular-pins" aria-hidden>
            {Array.from({ length: 14 }, (_, pin) => <span key={pin} style={{ left: `${pin * 7.2}%`, animationDelay: `${pin * 0.2}s` }} />)}
        </div>
    );
}

function OfferTags() {
    return (
        <div className="offer-tags" aria-hidden>
            {['−15%', '−30%', '−20%', '−40%'].map((tag, index) => (
                <span key={tag} style={{ left: `${12 + index * 22}%`, animationDelay: `${index * 0.4}s` }}>{tag}</span>
            ))}
        </div>
    );
}

function ProductGrid({ kicker, title, href, products, tone = 'plain' }: { kicker: string; title: string; href: string; products: Card[]; tone?: 'plain' | 'popular' | 'offer' }) {
    if (products.length === 0) {
        return null;
    }

    const shell = tone === 'popular'
        ? 'relative mx-auto my-4 max-w-7xl overflow-hidden rounded-[2rem] bg-[#152033] px-4 pt-12 pb-8 md:px-6'
        : tone === 'offer'
            ? 'relative mx-auto my-4 max-w-7xl overflow-hidden rounded-[2rem] border border-[#f0c9a0] bg-[#fff6ee] px-4 pt-14 pb-8 md:px-6'
            : 'mx-auto max-w-7xl px-4 py-8 md:px-6';

    return (
        <section className={shell}>
            {tone === 'popular' && <PopularPins />}
            {tone === 'offer' && <OfferTags />}
            <div className="relative">
                <SectionTitle kicker={kicker} title={title} href={href} light={tone === 'popular'} />
                <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
                    {products.map((product) => (
                        <ProductCard key={title + product.id} product={product} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function HeroSlider({ slides, coupons }: { slides: Banner[]; coupons: CouponChip[] }) {
    const [index, setIndex] = useState(0);
    const [paused, setPaused] = useState(false);
    const count = slides.length;
    const slide = slides[index] ?? slides[0];

    useEffect(() => {
        if (count < 2 || paused) {
            return;
        }

        const timer = window.setInterval(() => setIndex((current) => (current + 1) % count), 7000);

        return () => window.clearInterval(timer);
    }, [count, paused]);

    if (!slide) {
        return null;
    }

    const codes = [
        ...(slide.offer_code ? [slide.offer_code] : []),
        ...coupons.map((coupon) => coupon.code).filter((code) => code !== slide.offer_code),
    ];
    const effects = slide.effects ?? [];

    return (
        <section className="px-4 pt-4 md:px-6" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
            <div className="relative mx-auto min-h-[460px] max-w-7xl overflow-hidden rounded-3xl bg-[#1a120c] md:min-h-[560px]">
                {slides.map((item, itemIndex) => (
                    <img
                        key={item.title + itemIndex}
                        src={item.image || ''}
                        alt=""
                        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${item.image && itemIndex === index ? 'opacity-100' : 'opacity-0'}`}
                    />
                ))}
                <div className="absolute inset-0 bg-gradient-to-r from-[#1a120c]/90 via-[#1a120c]/55 to-[#1a120c]/10" />
                <BannerEffects effects={effects} />
                <div className="relative flex min-h-[460px] max-w-xl flex-col justify-end p-6 pl-16 text-white md:min-h-[560px] md:p-14 md:pl-20">
                    {effects.includes('diyas') && <p className="text-xs font-medium tracking-[0.18em] text-[#ffd27a] uppercase">For the festival</p>}
                    <h1 className="mt-2 font-display text-4xl leading-[1.02] text-white md:text-6xl">{slide.title}</h1>
                    {slide.subtitle && <p className="mt-3 max-w-md text-sm leading-6 text-white md:text-base">{slide.subtitle}</p>}
                    {codes.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2">
                            {codes.map((code) => (
                                <span key={code} className="rounded-full border border-[#ffd27a]/70 bg-[#1a120c]/40 px-3 py-1 text-xs text-[#ffd27a]">
                                    Use {code}
                                </span>
                            ))}
                        </div>
                    )}
                    <Link href={slide.link || '/products'} className="mt-6 w-fit rounded-full bg-white px-5 py-3 text-sm font-medium text-[#1a120c]">
                        {slide.button_text || 'Shop now'}
                    </Link>
                </div>
                {count > 1 && (
                    <>
                        <button type="button" aria-label="Previous slide" className="absolute top-1/2 left-3 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white/90" onClick={() => setIndex((current) => (current - 1 + count) % count)}>
                            <ChevronLeft className="size-5" />
                        </button>
                        <button type="button" aria-label="Next slide" className="absolute top-1/2 right-3 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white/90" onClick={() => setIndex((current) => (current + 1) % count)}>
                            <ChevronRight className="size-5" />
                        </button>
                        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
                            {slides.map((item, itemIndex) => (
                                <button key={item.title + itemIndex} type="button" aria-label={`Slide ${itemIndex + 1}`} className={`h-2 rounded-full ${itemIndex === index ? 'w-6 bg-white' : 'w-2 bg-white/50'}`} onClick={() => setIndex(itemIndex)} />
                            ))}
                        </div>
                    </>
                )}
            </div>
        </section>
    );
}

function BannerEffects({ effects }: { effects: string[] }) {
    if (effects.length === 0) {
        return null;
    }

    return (
        <div className="pointer-events-none absolute inset-0" aria-hidden>
            {effects.includes('lights') && (
                <div className="banner-lights">
                    {Array.from({ length: 16 }, (_, light) => <span key={light} style={{ left: `${light * 6.4}%`, animationDelay: `${light * 0.18}s` }} />)}
                </div>
            )}
            {effects.includes('diyas') && (
                <div className="banner-diyas">
                    {Array.from({ length: 6 }, (_, lamp) => <span key={lamp} style={{ left: `${12 + lamp * 15}%`, animationDelay: `${lamp * 0.4}s` }} />)}
                </div>
            )}
            {effects.includes('sparkle') && (
                <div className="banner-sparkle">
                    {Array.from({ length: 14 }, (_, star) => <span key={star} style={{ left: `${(star * 17) % 100}%`, top: `${(star * 23) % 80}%`, animationDelay: `${star * 0.25}s` }} />)}
                </div>
            )}
            {effects.includes('petals') && (
                <div className="banner-petals">
                    {Array.from({ length: 10 }, (_, petal) => <span key={petal} style={{ left: `${petal * 10}%`, animationDelay: `${petal * 0.6}s` }} />)}
                </div>
            )}
            {effects.includes('shimmer') && <div className="banner-shimmer" />}
        </div>
    );
}
