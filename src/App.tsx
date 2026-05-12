import { useEffect, useState } from 'react';
import { ArrowButton } from './components/ArrowButton';
import { CostQuiz } from './components/CostQuiz';
import { CarFront, Menu, MessageCircle, Phone, ShieldCheck, Star } from './components/icons';
import {
  heroStats,
  installVideos,
  media,
  navItems,
  phone,
  priceRows,
  proofPoints,
  reviews,
  videoReviews,
} from './data/siteData';

const mainPriceIds = ['econom', 'standard', 'vip', 'vip-plus'];
const basePath = (import.meta.env.VITE_PUBLIC_BASE_PATH || '').replace(/\/$/, '');
const withBasePath = (href: string) => (href.startsWith('/') ? `${basePath}${href}` : href);
const getLocalPathname = () =>
  basePath && window.location.pathname.startsWith(basePath)
    ? window.location.pathname.slice(basePath.length) || '/'
    : window.location.pathname;

function App() {
  const [quizOpen, setQuizOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isVideoPage = getLocalPathname().startsWith('/video-reviews');

  useEffect(() => {
    const title = isVideoPage
      ? 'Видео отзывы GENERAL — съемная тонировка'
      : 'GENERAL — жесткая съемная тонировка от 2 400 ₽';
    const description = isVideoPage
      ? 'Видео отзывы клиентов и ролики установки жесткой съемной тонировки GENERAL.'
      : 'Жесткая съемная тонировка GENERAL: прайс от 2 400 ₽, быстрый расчет стоимости, каталог авто и доставка по России.';
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [isVideoPage]);

  const openQuiz = () => {
    setMobileMenuOpen(false);

    if (isVideoPage) {
      window.location.href = withBasePath('/#quiz');
      return;
    }

    setQuizOpen(true);
    window.setTimeout(() => {
      document.getElementById('quiz')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 30);
  };

  return (
    <div className="app-bg">
      <div className="site-frame">
        <header className="topbar">
          <a className="brand" href={isVideoPage ? withBasePath('/') : '#top'} aria-label="GENERAL">
            <span className="brand__mark">G</span>
            <span>
              <strong>GENERAL</strong>
              <small>съемная тонировка</small>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Основная навигация">
            {navItems.map((item) => (
              <a key={item.label} href={withBasePath(item.href)}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="topbar__actions">
            <button
              className="mobile-menu-button"
              type="button"
              aria-label="Открыть меню"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              <Menu size={18} />
            </button>
            <a className="icon-link" href={`tel:${phone}`} aria-label="Позвонить">
              <Phone size={15} />
            </a>
            <button className="top-cta" type="button" onClick={openQuiz}>
              Узнать стоимость
            </button>
          </div>

          {mobileMenuOpen && (
            <nav className="mobile-nav" aria-label="Мобильная навигация">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={withBasePath(item.href)}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          )}
        </header>

        <main id="top">
          {isVideoPage ? (
            <VideoReviewsPage openQuiz={openQuiz} />
          ) : (
            <>
              <section className="hero-section" aria-label="GENERAL">
                <div className="hero-section__image" aria-hidden="true">
                  <img src={media.heroGeneral} alt="" />
                </div>
                <div className="hero-copy">
                  <p className="hero-brand">GENERAL</p>
                  <h1>Жесткая съемная тонировка высочайшего качества</h1>
                  <p>
                    Законная альтернатива обычной тонировке: установка за 30 секунд без воды и
                    снятия стекол, идеальная видимость днем и ночью.
                  </p>
                </div>

                <div className="hero-strip">
                  {heroStats.map((item) => (
                    <div key={item.label}>
                      <span>{item.label}</span>
                      <strong>{item.value}</strong>
                    </div>
                  ))}
                </div>
              </section>

              <CostQuiz isOpen={quizOpen} />

              <section className="proof-section">
                <h2>С 2010 года производим жесткую съемную тонировку для любых марок авто</h2>
                <p>
                  Собственное производство, опт и розница, доставка по России и СНГ. Комплекты
                  изготавливаются под автомобиль и отправляются готовыми к установке.
                </p>

                <div className="proof-showcase">
                  <figure>
                    <img src={media.productSide} alt="Комплект съемной тонировки GENERAL" />
                    <figcaption>Комплект изготавливается под конкретную марку, модель и год.</figcaption>
                  </figure>
                  <div className="proof-summary">
                    <div className="proof-total">
                      <strong>100 000+</strong>
                      <span>довольных покупателей</span>
                    </div>
                    <div className="proof-facts">
                      <div>
                        <span>Опыт</span>
                        <strong>с 2010 года</strong>
                      </div>
                      <div>
                        <span>География</span>
                        <strong>Россия и СНГ</strong>
                      </div>
                      <div>
                        <span>Подбор</span>
                        <strong>2000+ авто</strong>
                      </div>
                    </div>
                    <p>
                      Стоимость фиксируется по прайсу до изготовления. Комплект приходит готовым к
                      установке, без снятия стекол и скрытых доплат.
                    </p>
                  </div>
                </div>
              </section>

              <section id="прайс-лист" className="catalog-section">
                <div className="section-heading">
                  <h2>Прайс-лист комплектов GENERAL</h2>
                  <p>
                    Цена за два стекла. Остальные позиции собраны компактно, чтобы не дублировать
                    одну и ту же информацию.
                  </p>
                </div>

                <div className="pricing-layout">
                  <div className="tier-grid">
                    {priceRows
                      .filter((tier) => mainPriceIds.includes(tier.id))
                      .map((tier) => (
                        <article className="tier-card" key={tier.name}>
                          <div className="tier-card__media">
                            <img src={tier.image} alt={tier.name} />
                          </div>
                          <div className="tier-card__body">
                            <h3>{tier.name}</h3>
                            <div className="price-line">
                              {tier.oldPrice && <s>{tier.oldPrice}</s>}
                              <strong>{tier.price}</strong>
                            </div>
                            <p>{tier.description}</p>
                          </div>
                        </article>
                      ))}
                  </div>

                  <div className="price-compact">
                    <h3>Дополнительные позиции</h3>
                    {priceRows.filter((row) => !mainPriceIds.includes(row.id)).map((row) => (
                      <div className="price-compact__row" key={row.id}>
                        <span>{row.name}</span>
                        <b>{row.price}</b>
                      </div>
                    ))}
                    <p>Финальная сумма уточняется в опроснике после выбора авто и стекол.</p>
                  </div>
                </div>
              </section>

              <section id="каталог" className="detail-section">
                <div>
                  <h2>Жесткая съемная тонировка нового поколения</h2>
                  <p>
                    Не мутная, не гелевая и не каркасная сетка. Многослойный жаропрочный композит
                    держит форму, имеет антицарапное покрытие и подходит для боковых стекол и
                    лобового.
                  </p>
                  <ul>
                    {proofPoints.map((point) => (
                      <li key={point}>
                        <ShieldCheck size={18} />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <ArrowButton onClick={openQuiz}>Подобрать комплект</ArrowButton>
                </div>
                <figure>
                  <img src={media.processImage} alt="Процесс изготовления GENERAL" />
                  <figcaption>Лазерная резка и изготовление под размеры автомобиля</figcaption>
                </figure>
              </section>

              <section id="faq" className="install-section">
                <div className="section-heading">
                  <h2>Простая установка за 15 секунд</h2>
                  <p>Три рабочих варианта фиксации без снятия стекол и сложного инструмента.</p>
                </div>
                <div className="install-steps">
                  {['Лента по верхней кромке', 'Магниты в верхней части', 'Водный раствор'].map(
                    (item, index) => (
                      <div key={item}>
                        <span>{String(index + 1).padStart(2, '0')}</span>
                        <strong>{item}</strong>
                      </div>
                    ),
                  )}
                </div>
              </section>

              <section id="отзывы" className="reviews-section">
                <div className="section-heading">
                  <h2>Что пишут покупатели</h2>
                  <p>
                    Текстовые отзывы остались на главной. Видео отзывы вынесены на отдельную
                    страницу.
                  </p>
                </div>
                <div className="review-grid">
                  {reviews.map((review) => (
                    <article key={review.name}>
                      <div>
                        <strong>{review.name}</strong>
                        <span>{review.date}</span>
                      </div>
                      <p>{review.text}</p>
                      <span className="review-score">
                        <Star size={14} fill="currentColor" /> {review.score}
                      </span>
                    </article>
                  ))}
                </div>
              </section>

              <Footer openQuiz={openQuiz} />
            </>
          )}
        </main>
      </div>
    </div>
  );
}

function VideoReviewsPage({ openQuiz }: { openQuiz: () => void }) {
  return (
    <>
      <section className="video-page">
        <div className="video-page__head">
          <p className="hero-brand">GENERAL</p>
          <h1>Видео отзывы и установка съемной тонировки</h1>
          <p>
            Отдельная страница с роликами клиентов и демонстрацией монтажа. Главная остается
            чистой витриной с калькулятором.
          </p>
          <ArrowButton onClick={openQuiz}>Узнать стоимость</ArrowButton>
        </div>

        <div className="video-block">
          <div className="section-heading">
            <h2>Видео отзывы</h2>
            <p>Реальные ролики клиентов GENERAL с исходного сайта.</p>
          </div>
          <div className="video-grid">
            {videoReviews.map((video) => (
              <article key={video.src} className="video-card">
                <iframe
                  title={video.title}
                  src={video.src}
                  allow="clipboard-write; autoplay"
                  allowFullScreen
                  loading="lazy"
                />
                <strong>{video.title}</strong>
              </article>
            ))}
          </div>
        </div>

        <div className="video-block">
          <div className="section-heading">
            <h2>Видео установки</h2>
            <p>Короткие ролики по монтажу и фиксации комплекта.</p>
          </div>
          <div className="video-grid video-grid--compact">
            {installVideos.map((video) => (
              <article key={video.src} className="video-card">
                <iframe
                  title={video.title}
                  src={video.src}
                  allow="clipboard-write; autoplay"
                  allowFullScreen
                  loading="lazy"
                />
                <strong>{video.title}</strong>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Footer openQuiz={openQuiz} />
    </>
  );
}

function Footer({ openQuiz }: { openQuiz: () => void }) {
  return (
    <footer id="контакты" className="footer-section">
      <div>
        <h2>Остались вопросы?</h2>
        <p>Оставьте заявку через опросник или позвоните напрямую.</p>
      </div>
      <div className="footer-actions">
        <a href={`tel:${phone}`}>
          <Phone size={16} />
          +7 (937) 667-00-17
        </a>
        <a href="https://wa.me/79376670017">
          <MessageCircle size={16} />
          WhatsApp
        </a>
        <button type="button" onClick={openQuiz}>
          <CarFront size={16} />
          Узнать стоимость
        </button>
      </div>
    </footer>
  );
}

export default App;
