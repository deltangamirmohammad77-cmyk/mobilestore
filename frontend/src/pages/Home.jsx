import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import {imgUrl} from "../utils/format";
import {
  ShieldCheck,
  Truck,
  Headphones,
  Tag,
  Zap,
  BatteryCharging,
  Shield,
  ArrowUpRight,
} from "lucide-react";
import ProductCard from "../components/ProductCard";
import ProductImage from "../components/ProductImage";
import { products, findProduct } from "../data/products";
import { formatNumber, discountPercent } from "../utils/format";
import { isEmail } from "../utils/validate";
import "./Home.css";

const slides = [
  { id: "iphone-16-pro-max", title: "slide1" },
  { id: "galaxy-s24-ultra", title: "slide2" },
  { id: "xiaomi-15-ultra", title: "slide3" },
];
const categories = [
  {
    key: "smartLabel",
    to: "/products?type=smartphone",
    photo: "iphone-16-pro-max",
  },
  { key: "earbuds", to: "/products?q=earbuds", icon: Headphones },
  { key: "charger", to: "/products?q=charger", icon: Zap },
  { key: "powerbank", to: "/products?q=powerbank", icon: BatteryCharging },
  { key: "case", to: "/products?q=case", icon: Shield },
];
const duo = ["iphone-16", "galaxy-a55"];

export default function Home() {
  const { t, i18n } = useTranslation();
  const [email, setEmail] = useState("");

  const bestSellers = [...products].sort((a, b) => b.sold - a.sold).slice(0, 4);
  const newArrivals = products.filter((p) => p.isNew).slice(0, 4);
  const offers = products
    .filter((p) => p.oldPrice && p.stock > 0)
    .sort(
      (a, b) =>
        (b.oldPrice - b.price) / b.oldPrice -
        (a.oldPrice - a.price) / a.oldPrice,
    )
    .slice(0, 4);
  const maxDeal = Math.max(
    ...products
      .filter((p) => p.type === "accessory")
      .map((p) => discountPercent(p.price, p.oldPrice)),
  );

  const subscribe = (e) => {
    e.preventDefault();
    if (!isEmail(email))
      return toast.error(t("errors.email"), { toastId: "news-error" });
    toast.success(t("toast.subscribed"));
    setEmail("");
  };

  const why = [
    { icon: ShieldCheck, k: "w1" },
    { icon: Tag, k: "w2" },
    { icon: Truck, k: "w3" },
    { icon: Headphones, k: "w4" },
  ];

  return (
    <>
      <Hero />

      <section className="container features">
        {why.map(({ icon: Icon, k }) => (
          <div key={k} className="feature">
            <Icon size={26} />
            <div>
              <strong>{t(`home.${k}t`)}</strong>
              <span>{t(`home.${k}d`)}</span>
            </div>
          </div>
        ))}
      </section>

      <section className="container block">
        <div className="section-head">
          <h2>{t("home.categories")}</h2>
          <Link to="/categories">{t("home.viewAll")}</Link>
        </div>
        <div className="cats">
          {categories.map(({ key, to, photo, icon: Icon }) => (
            <Link key={key} to={to} className="cat">
              <div className="cat-art">
                {photo ? (
                  <ProductImage product={findProduct(photo)} />
                ) : (
                  <Icon size={44} strokeWidth={1.4} />
                )}
              </div>
              <span>{t(`showcase.${key}`)}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="container block duo">
        {duo.map((id) => {
          const p = findProduct(id);
          return (
            <Link key={id} to={`/products/${id}`} className="duo-card">
              <div>
                <h3>{p.name}</h3>
                <p>{p.cpu}</p>
                <b>
                  {t("showcase.buy")} <ArrowUpRight size={16} />
                </b>
              </div>
              <div className="duo-art">
                <ProductImage product={p} />
              </div>
            </Link>
          );
        })}
      </section>

      <ProductSection title={t("home.bestSellers")} items={bestSellers} />
      <ProductSection title={t("home.newArrivals")} items={newArrivals} alt />
      <ProductSection title={t("home.offers")} items={offers} />

      <section className="container block">
        <div className="deal">
          <div>
            <h2>
              {t("showcase.deal", { n: formatNumber(maxDeal, i18n.language) })}
            </h2>
            <p>{t("showcase.dealText")}</p>
            <Link to="/products?type=accessory" className="btn btn-light">
              {t("hero.shop")}
            </Link>
          </div>
          <div className="deal-art">
            <ProductImage product={findProduct("galaxy-s25")} />
          </div>
        </div>
      </section>

      <section className="newsletter">
        <div className="container newsletter-inner">
          <div>
            <h2>{t("home.newsTitle")}</h2>
            <p>{t("home.newsText")}</p>
          </div>
          <form onSubmit={subscribe} className="newsletter-form">
            <input
              className="input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t("home.newsPlaceholder")}
              aria-label={t("home.newsPlaceholder")}
            />
            <button className="btn btn-primary">{t("home.subscribe")}</button>
          </form>
        </div>
      </section>
    </>
  );
}

function HeroPhone({ product }) {
  const [noCutout, setNoCutout] = useState(false);
  if (noCutout)
    return (
      <div className="hero-stage">
        <ProductImage product={product} />
      </div>
    );
  return (
    <img
      className="hero-cutout"
      src={imgUrl(`/images/hero/${product.id}.png`)}
      alt={product.name}
      onError={() => setNoCutout(true)}
    />
  );
}

function Hero() {
  const { t } = useTranslation();
  const [active, setActive] = useState(0);
  const slide = slides[active];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(
      () => setActive((active + 1) % slides.length),
      6000,
    );
    return () => clearTimeout(timer);
  }, [active]);

  const product = findProduct(slide.id);
  return (
    <section className="hero">
      <div className="container hero-inner" key={slide.id}>
        <div className="hero-text">
          <span className="hero-model">{product.name}</span>
          <h1>{t(`showcase.${slide.title}`)}</h1>
          <p>{t("showcase.sub")}</p>
          <div className="hero-buttons">
            <Link to={`/products/${product.id}`} className="btn btn-light">
              {t("showcase.buy")} <ArrowUpRight size={18} />
            </Link>
            <Link to="/products" className="btn btn-ghost">
              {t("hero.explore")}
            </Link>
          </div>
        </div>
        <div className="hero-art">
          <HeroPhone product={product} />
        </div>
      </div>
      <div className="dots">
        {slides.map((s, i) => (
          <button
            key={s.id}
            className={i === active ? "active" : ""}
            onClick={() => setActive(i)}
            aria-label={findProduct(s.id).name}
          />
        ))}
      </div>
    </section>
  );
}

function ProductSection({ title, items, alt }) {
  const { t } = useTranslation();
  return (
    <section className={alt ? "section section-alt" : "section"}>
      <div className="container">
        <div className="section-head">
          <h2>{title}</h2>
          <Link to="/products">{t("home.viewAll")}</Link>
        </div>
        <div className="product-grid">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
