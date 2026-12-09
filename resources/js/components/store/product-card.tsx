import { Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { useMoney } from '@/components/store/money';
import type { ProductCard as ProductCardData } from '@/types/commerce';

export function Stars({ value }: { value: number }) {
    return (
        <span className="text-[12px] tracking-tight text-[#1c1612]" aria-label={`${value} stars`}>
            {'★★★★★'.slice(0, Math.round(value))}
            <span className="text-[#d9d0c4]">{'★★★★★'.slice(Math.round(value))}</span>
        </span>
    );
}

export function ProductCard({ product }: { product: ProductCardData }) {
    const money = useMoney();
    const [adding, setAdding] = useState(false);
    const price = Number(product.price);
    const compare = Number(product.compare_price || 0);
    const onSale = compare > price;

    const add = () => {
        setAdding(true);
        router.post('/cart', {
            product_id: product.id,
            quantity: 1,
            ...(product.default_variant_id ? { variant_id: product.default_variant_id } : {}),
        }, {
            preserveScroll: true,
            onFinish: () => setAdding(false),
        });
    };

    return (
        <article className="flex h-full flex-col rounded-2xl bg-white p-2 text-[#121417]">
            <Link href={`/product/${product.slug}`} className="relative block overflow-hidden rounded-xl bg-[#eef0f3]">
                <span className="block aspect-square">
                    {product.image ? (
                        <img src={product.image} alt={product.image_alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                    ) : (
                        <span className="grid h-full place-items-center px-3 text-center text-sm text-[#121417]">{product.name}</span>
                    )}
                </span>
                {onSale && (
                    <span className="absolute top-2 left-2 rounded-full bg-[#121417] px-2 py-1 text-[10px] text-white">Sale</span>
                )}
            </Link>
            <div className="flex flex-1 flex-col px-1 pt-3">
                <Link href={`/product/${product.slug}`} className="line-clamp-2 min-h-10 text-sm font-medium leading-5 text-[#121417]">{product.name}</Link>
                {product.short_description ? (
                    <p className="line-clamp-1 min-h-5 text-xs text-[#4b5563]">{product.short_description}</p>
                ) : (
                    <p className="min-h-5" />
                )}
                <div className="mt-1 flex items-center justify-between gap-2 text-sm text-[#121417]">
                    <p>
                        <span className="font-semibold">{money(product.price)}</span>
                        {onSale && <span className="ml-2 text-[#6b7280] line-through">{money(product.compare_price || 0)}</span>}
                    </p>
                    <p className="min-h-4 shrink-0 text-xs font-medium text-[#121417]">
                        {product.reviews_count > 0 && product.rating !== null ? `⭐ ${product.rating}` : ''}
                    </p>
                </div>
                <button
                    type="button"
                    disabled={!product.in_stock || adding}
                    onClick={add}
                    className="mt-3 w-full rounded-full bg-[#121417] py-2.5 text-sm text-white disabled:opacity-40"
                >
                    {adding ? 'Adding…' : product.in_stock ? 'Add to bag' : 'Sold out'}
                </button>
            </div>
        </article>
    );
}

export function Pagination({ current, last }: { current: number; last: number }) {
    const { url } = usePage();

    if (last <= 1) {
        return null;
    }

    const href = (page: number) => {
        const [path, query = ''] = url.split('?');
        const params = new URLSearchParams(query);
        params.set('page', String(page));

        return `${path}?${params.toString()}`;
    };

    return (
        <nav className="mt-12 flex items-center justify-center gap-3 text-sm">
            {current > 1 && <Link href={href(current - 1)}>Previous</Link>}
            <span>{current} / {last}</span>
            {current < last && <Link href={href(current + 1)}>Next</Link>}
        </nav>
    );
}
