import { Link, usePage } from '@inertiajs/react';
import { Heart, Menu, RotateCcw, Search, ShieldCheck, ShoppingBag, Truck, UserRound } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { useMoney } from '@/components/store/money';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';

export default function StoreLayout({ children }: { children: ReactNode }) {
    const { store, auth, bag, wishlistCount, navCategories, footerPages } = usePage().props;
    const money = useMoney();
    const [open, setOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const whatsapp = store.whatsapp.replace(/\D/g, '');

    return (
        <div className="storefront min-h-screen bg-[#f5f6f8] text-[#121417]">
            {store.announcement && (
                <div className="bg-[#121417] px-4 py-2 text-center text-[12px] text-white">
                    {store.announcement}
                </div>
            )}
            <header className="sticky top-0 z-40 border-b border-[#e6e8ec] bg-white">
                <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 md:px-6">
                    <Sheet open={open} onOpenChange={setOpen}>
                        <SheetTrigger className="lg:hidden" aria-label="Open menu">
                            <Menu className="size-5" />
                        </SheetTrigger>
                        <SheetContent side="left" className="w-[86vw] overflow-y-auto bg-white p-6">
                            <SheetTitle className="text-2xl font-semibold">{store.site_name}</SheetTitle>
                            <form action="/products" className="mt-5">
                                <input name="q" placeholder="Search bedsheets, lamps, rugs" className="h-11 w-full rounded-xl border border-[#e6e8ec] px-3 text-sm outline-none" />
                            </form>
                            <nav className="mt-6 grid gap-4">
                                {navCategories.map((category) => (
                                    <div key={category.slug}>
                                        <Link href={`/products?category=${category.slug}`} className="font-medium" onClick={() => setOpen(false)}>{category.name}</Link>
                                        <div className="mt-2 grid gap-1.5 pl-3 text-sm text-[#5c6570]">
                                            {category.children?.map((child) => (
                                                <Link key={child.slug} href={`/products?category=${child.slug}`} onClick={() => setOpen(false)}>{child.name}</Link>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                                <div className="grid gap-2 border-t border-[#e6e8ec] pt-4 text-sm">
                                    <Link href="/collections" onClick={() => setOpen(false)}>Collections</Link>
                                    <Link href="/page/support" onClick={() => setOpen(false)}>Support</Link>
                                    <Link href="/bulk-orders" onClick={() => setOpen(false)}>Bulk orders</Link>
                                    <Link href="/contact" onClick={() => setOpen(false)}>Contact</Link>
                                </div>
                            </nav>
                        </SheetContent>
                    </Sheet>
                    <Link href="/" className="text-xl font-semibold tracking-tight">{store.site_name}</Link>
                    <form action="/products" className="mx-4 hidden min-w-0 flex-1 lg:block">
                        <div className="flex items-center rounded-full bg-[#f5f6f8] px-4">
                            <Search className="size-4 text-[#6b7280]" />
                            <input name="q" placeholder="Search bedsheets, lamps, rugs" className="h-11 w-full bg-transparent px-3 text-sm outline-none" />
                        </div>
                    </form>
                    <div className="ml-auto flex items-center">
                        <button type="button" aria-label="Search" className="grid size-10 place-items-center lg:hidden" onClick={() => setSearchOpen((value) => !value)}>
                            <Search className="size-[18px]" />
                        </button>
                        <Icon href={auth.user ? '/wishlist' : '/login'} label="Wishlist">
                            <Heart className="size-[18px]" />
                            {wishlistCount > 0 && <Count value={wishlistCount} />}
                        </Icon>
                        <Icon href={auth.user ? '/account' : '/login'} label="Account" className="hidden sm:grid"><UserRound className="size-[18px]" /></Icon>
                        <Icon href="/cart" label="Bag">
                            <ShoppingBag className="size-[18px]" />
                            {bag.count > 0 && <Count value={bag.count} />}
                        </Icon>
                    </div>
                </div>
                {searchOpen && (
                    <form action="/products" className="border-t border-[#e6e8ec] px-4 py-3 lg:hidden">
                        <input name="q" autoFocus placeholder="Search bedsheets, lamps, rugs" className="h-11 w-full rounded-xl border border-[#e6e8ec] px-3 text-sm outline-none" />
                    </form>
                )}
                <nav className="mx-auto hidden max-w-7xl gap-1 overflow-x-auto px-6 pb-3 lg:flex">
                    {navCategories.map((category) => (
                        <div key={category.slug} className="group relative shrink-0">
                            <Link href={`/products?category=${category.slug}`} className="inline-block rounded-full px-3 py-1.5 text-[13px] text-[#2a3038] hover:bg-[#f5f6f8]">{category.name}</Link>
                            {category.children && category.children.length > 0 && (
                                <div className="invisible absolute top-full left-0 z-50 min-w-52 rounded-2xl border border-[#e6e8ec] bg-white p-2 opacity-0 shadow-lg group-hover:visible group-hover:opacity-100">
                                    {category.children.map((child) => (
                                        <Link key={child.slug} href={`/products?category=${child.slug}`} className="block rounded-xl px-3 py-2 text-sm hover:bg-[#f5f6f8]">{child.name}</Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </nav>
            </header>
            <main className={bag.count > 0 ? 'pb-24 lg:pb-0' : ''}>{children}</main>
            <section className="border-y border-[#e6e8ec] bg-white">
                <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-6 md:grid-cols-4 md:px-6">
                    <Trust icon={<Truck className="size-5" />} title="Free shipping" detail={`On orders over ${money(store.free_shipping_over)}`} />
                    <Trust icon={<ShieldCheck className="size-5" />} title="Ships in 48 hours" detail="Most orders go out the same week" />
                    <Trust icon={<RotateCcw className="size-5" />} title="30-day returns" detail="Changed your mind? Send unused pieces back" />
                    <Trust icon={<ShoppingBag className="size-5" />} title="Easy checkout" detail="Pay by COD, UPI, or bank transfer" />
                </div>
            </section>
            <footer className="bg-[#152033] text-white">
                <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-12 md:px-6">
                    <div className="md:col-span-4">
                        <p className="font-display text-4xl">{store.site_name}</p>
                        <p className="mt-3 max-w-sm text-sm leading-6 text-white/75">{store.tagline}</p>
                        <p className="mt-4 text-sm text-white/75">{store.address}</p>
                    </div>
                    <div className="md:col-span-3">
                        <p className="text-[11px] font-semibold tracking-[0.18em] text-[#ffd27a] uppercase">Shop</p>
                        <div className="mt-4 grid gap-2 text-sm text-white/80">
                            {navCategories.map((category) => (
                                <Link key={category.slug} href={`/products?category=${category.slug}`} className="hover:text-white">{category.name}</Link>
                            ))}
                        </div>
                    </div>
                    <div className="md:col-span-2">
                        <p className="text-[11px] font-semibold tracking-[0.18em] text-[#ffd27a] uppercase">Help</p>
                        <div className="mt-4 grid gap-2 text-sm text-white/80">
                            <Link href="/bulk-orders" className="hover:text-white">Bulk orders</Link>
                            <Link href="/contact" className="hover:text-white">Contact</Link>
                            {whatsapp && <a href={`https://wa.me/${whatsapp}`} className="hover:text-white">WhatsApp</a>}
                            {footerPages.map((page) => (
                                <Link key={page.slug} href={page.type === 'post' ? `/blog/${page.slug}` : `/page/${page.slug}`} className="hover:text-white">{page.title}</Link>
                            ))}
                        </div>
                    </div>
                    <div className="rounded-3xl bg-white/10 p-5 md:col-span-3">
                        <p className="font-display text-2xl">The shop</p>
                        <p className="mt-2 text-sm leading-6 text-white/75">Order problem, a size, or a larger pack. Call on shop days, Tuesday to Sunday.</p>
                        <a href={`mailto:${store.email}`} className="mt-4 block text-sm font-medium text-[#ffd27a]">{store.email}</a>
                        <a href={`tel:${store.phone}`} className="mt-1 block text-sm text-white/80">{store.phone}</a>
                    </div>
                </div>
                <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-white/50">
                    {store.site_name} · Made for everyday Indian homes
                </div>
            </footer>
            {bag.count > 0 && (
                <div className="fixed inset-x-3 bottom-3 z-40 lg:hidden">
                    <Link href="/checkout" className="flex items-center justify-between rounded-2xl bg-[#121417] px-4 py-3 text-sm text-white">
                        <span>{bag.count} in bag · {money(bag.total)}</span>
                        <span>Checkout</span>
                    </Link>
                </div>
            )}
        </div>
    );
}

function Trust({ icon, title, detail }: { icon: ReactNode; title: string; detail: string }) {
    return (
        <div className="flex items-start gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#fff6ee] text-[#c45c26]">{icon}</span>
            <span>
                <span className="block text-sm font-semibold text-[#121417]">{title}</span>
                <span className="mt-0.5 block text-xs leading-5 text-[#5c6570]">{detail}</span>
            </span>
        </div>
    );
}

function Icon({ href, label, children, className = '' }: { href: string; label: string; children: ReactNode; className?: string }) {
    return (
        <Link href={href} aria-label={label} className={`relative grid size-10 place-items-center ${className}`}>
            {children}
        </Link>
    );
}

function Count({ value }: { value: number }) {
    return (
        <span className="absolute top-1 right-0.5 grid min-w-4 place-items-center rounded-full bg-[#121417] px-1 text-[10px] text-white">
            {value}
        </span>
    );
}
