import { useEffect, useMemo, useRef, useState } from 'react';
import {
  type CatalogCar,
  glassOptions,
  installOptions,
  isYearInCarRange,
  priceRows,
  searchCarCatalog,
} from '../data/siteData';
import { ArrowButton } from './ArrowButton';
import { Check, ChevronLeft } from './icons';

type GlassZoneId = 'front' | 'rear' | 'trunk' | 'windshield';

type ZoneChoice = {
  enabled: boolean;
  packageId: string;
  install: string;
};

const glassZones: Array<{ id: GlassZoneId; label: string; note: string }> = [
  { id: 'front', label: glassOptions[0], note: 'Водитель и пассажир' },
  { id: 'rear', label: glassOptions[1], note: 'Задний ряд' },
  { id: 'trunk', label: glassOptions[2], note: 'Пятая дверь или багажник' },
  { id: 'windshield', label: glassOptions[3], note: 'Отдельный расчет по размеру' },
];

const packageOptions = priceRows.filter(
  (row) => row.category === 'Комплект' && row.id !== 'static' && row.id !== 'gel',
);

const defaultZones: Record<GlassZoneId, ZoneChoice> = {
  front: { enabled: false, packageId: 'standard', install: 'Магниты' },
  rear: { enabled: false, packageId: 'standard', install: 'Магниты' },
  trunk: { enabled: false, packageId: 'standard', install: 'Лента' },
  windshield: { enabled: false, packageId: 'econom', install: 'Водный раствор' },
};

const formatRub = (value: number) => `${value.toLocaleString('ru-RU').replace(/\u00a0/g, ' ')} ₽`;
const minCarYear = 1980;
const maxCarYear = new Date().getFullYear();
const spamGuardKey = `${import.meta.env.VITE_LEAD_STORAGE_KEY || 'generel_quote_requests'}_anti_spam`;
const spamWindowMs = 10 * 60 * 1000;
const duplicateWindowMs = 10 * 60 * 1000;
const maxLeadsPerWindow = 3;

const installAddonPrices: Record<string, number> = {
  Лента: priceRows.find((row) => row.id === 'tape')?.priceValue || 150,
  Магниты: priceRows.find((row) => row.id === 'magnets')?.priceValue || 1000,
  'Водный раствор': 0,
};

const getInstallAddonPrice = (install: string) => installAddonPrices[install] || 0;

const getInstallOptionLabel = (install: string) => {
  const price = getInstallAddonPrice(install);

  return price > 0 ? `${install} + ${formatRub(price)}` : `${install} + 0 ₽`;
};

const sanitizeCarYear = (value: string) => value.replace(/\D/g, '').slice(0, 4);

const getYearValidationError = (year: string, selectedCar?: CatalogCar) => {
  if (!/^\d{4}$/.test(year)) {
    return 'Введите год выпуска четырьмя цифрами.';
  }

  const numericYear = Number(year);

  if (numericYear < minCarYear || numericYear > maxCarYear) {
    return `Год выпуска должен быть от ${minCarYear} до ${maxCarYear}.`;
  }

  if (selectedCar && !isYearInCarRange(selectedCar, numericYear)) {
    return `Для ${selectedCar.brand} ${selectedCar.model} укажите год из диапазона ${selectedCar.years}.`;
  }

  return '';
};

const normalizeRuPhoneDigits = (value: string) => {
  const digits = value.replace(/\D/g, '');

  if (!digits) {
    return '';
  }

  if (digits.startsWith('8')) {
    return `7${digits.slice(1)}`.slice(0, 11);
  }

  if (digits.startsWith('7')) {
    return digits.slice(0, 11);
  }

  if (digits.startsWith('9')) {
    return `7${digits}`.slice(0, 11);
  }

  return '';
};

const formatRuPhone = (value: string) => {
  const digits = normalizeRuPhoneDigits(value);

  if (!digits) {
    return '';
  }

  const body = digits.slice(1);
  const area = body.slice(0, 3);
  const first = body.slice(3, 6);
  const second = body.slice(6, 8);
  const third = body.slice(8, 10);

  let phone = '+7';

  if (area) {
    phone += ` (${area}`;
  }

  if (area.length === 3) {
    phone += ')';
  }

  if (first) {
    phone += ` ${first}`;
  }

  if (second) {
    phone += `-${second}`;
  }

  if (third) {
    phone += `-${third}`;
  }

  return phone;
};

const isValidRuPhone = (value: string) => /^7\d{10}$/.test(normalizeRuPhoneDigits(value));

type SpamGuardRecord = {
  phoneDigits: string;
  createdAt: number;
  interactionCount: number;
};

const readSpamGuard = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem(spamGuardKey) || '[]') as SpamGuardRecord[];

    return Array.isArray(parsed)
      ? parsed.filter((record) => record.phoneDigits && Number.isFinite(record.createdAt))
      : [];
  } catch {
    return [];
  }
};

const writeSpamGuard = (record: SpamGuardRecord) => {
  const now = Date.now();
  const activeRecords = readSpamGuard().filter(
    (item) => now - item.createdAt < spamWindowMs,
  );

  localStorage.setItem(spamGuardKey, JSON.stringify([record, ...activeRecords].slice(0, 20)));
};

export type QuoteForm = {
  brand: string;
  model: string;
  year: string;
  zones: Record<GlassZoneId, ZoneChoice>;
  selectedCarId: string;
  contactMethod: 'Телефон' | 'WhatsApp' | 'Telegram';
  phone: string;
  website: string;
};

const emptyForm: QuoteForm = {
  brand: '',
  model: '',
  year: '',
  zones: defaultZones,
  selectedCarId: '',
  contactMethod: 'WhatsApp',
  phone: '',
  website: '',
};

const storageKey = import.meta.env.VITE_LEAD_STORAGE_KEY || 'generel_quote_requests';

type CostQuizProps = {
  isOpen: boolean;
};

export function CostQuiz({ isOpen }: CostQuizProps) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<QuoteForm>(emptyForm);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const quizRef = useRef<HTMLDivElement>(null);
  const startedAtRef = useRef(Date.now());
  const interactionCountRef = useRef(0);

  useEffect(() => {
    if (isOpen) {
      startedAtRef.current = Date.now();
      interactionCountRef.current = 0;
      quizRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [isOpen]);

  const canGoNext = useMemo(() => {
    if (step === 2) {
      return Boolean(form.brand.trim() && form.model.trim() && form.year.trim());
    }

    if (step === 3) {
      return Object.values(form.zones).some((zone) => zone.enabled);
    }

    return true;
  }, [form, step]);

  const updateField = <Field extends keyof Omit<QuoteForm, 'zones'>>(
    field: Field,
    value: QuoteForm[Field],
  ) => {
    interactionCountRef.current += 1;
    setError('');
    setForm((current) => ({
      ...current,
      [field]: value,
      selectedCarId:
        field === 'brand' || field === 'model' ? '' : current.selectedCarId,
    }));
  };

  const carSearchQuery = `${form.brand} ${form.model}`;
  const carMatches = useMemo(
    () => searchCarCatalog(carSearchQuery, 6, form.year),
    [carSearchQuery, form.year],
  );
  const selectedCar = useMemo(
    () => carMatches.find((car) => car.id === form.selectedCarId),
    [carMatches, form.selectedCarId],
  );

  const zoneRows = glassZones
    .filter((zone) => form.zones[zone.id].enabled)
    .map((zone) => {
      const choice = form.zones[zone.id];
      const packageRow = priceRows.find((row) => row.id === choice.packageId) || packageOptions[0];

      return {
        ...zone,
        install: choice.install,
        packageRow,
        basePrice: packageRow.priceValue,
        installPrice: getInstallAddonPrice(choice.install),
        price: packageRow.priceValue + getInstallAddonPrice(choice.install),
      };
    });
  const totalPrice = zoneRows.reduce((sum, zone) => sum + zone.price, 0);

  const selectCar = (car: CatalogCar) => {
    interactionCountRef.current += 1;
    setError('');
    setForm((current) => ({
      ...current,
      brand: car.brand,
      model: car.model,
      selectedCarId: car.id,
    }));
  };

  const toggleZone = (zoneId: GlassZoneId) => {
    interactionCountRef.current += 1;
    setError('');
    setForm((current) => ({
      ...current,
      zones: {
        ...current.zones,
        [zoneId]: {
          ...current.zones[zoneId],
          enabled: !current.zones[zoneId].enabled,
        },
      },
    }));
  };

  const updateZone = (zoneId: GlassZoneId, field: keyof ZoneChoice, value: string | boolean) => {
    interactionCountRef.current += 1;
    setError('');
    setForm((current) => ({
      ...current,
      zones: {
        ...current.zones,
        [zoneId]: {
          ...current.zones[zoneId],
          [field]: value,
        },
      },
    }));
  };

  const goNext = () => {
    if (!canGoNext) {
      setError(
        step === 3
          ? 'Выберите хотя бы одно стекло, чтобы продолжить.'
          : 'Заполните обязательные поля, чтобы продолжить.',
      );
      return;
    }

    if (step === 2) {
      const yearError = getYearValidationError(form.year, selectedCar);

      if (yearError) {
        setError(yearError);
        return;
      }
    }

    setStep((current) => Math.min(4, current + 1));
  };

  const getSpamGuardError = (phoneDigits: string) => {
    const now = Date.now();
    const recentRecords = readSpamGuard().filter((record) => now - record.createdAt < spamWindowMs);
    const duplicateRecord = recentRecords.find(
      (record) => record.phoneDigits === phoneDigits && now - record.createdAt < duplicateWindowMs,
    );

    if (form.website.trim()) {
      return 'Проверка защиты не пройдена. Обновите страницу и заполните форму вручную.';
    }

    if (interactionCountRef.current < 4 && now - startedAtRef.current < 4000) {
      return 'Проверка защиты не пройдена. Заполните форму вручную.';
    }

    if (duplicateRecord) {
      return 'Заявка с этим номером уже сохранена. Повторите позже.';
    }

    if (recentRecords.length >= maxLeadsPerWindow) {
      return 'Слишком много заявок за короткое время. Повторите через 10 минут.';
    }

    return '';
  };

  const submit = () => {
    const phoneDigits = normalizeRuPhoneDigits(form.phone);

    if (!phoneDigits) {
      setError('Укажите телефон для получения расчета.');
      return;
    }

    if (!isValidRuPhone(form.phone)) {
      setError('Введите российский номер в формате +7 (___) ___-__-__.');
      return;
    }

    const spamError = getSpamGuardError(phoneDigits);

    if (spamError) {
      setError(spamError);
      return;
    }

    const payload = {
      ...form,
      phone: formatRuPhone(phoneDigits),
      phoneDigits,
      matchedCar: selectedCar ? `${selectedCar.brand} ${selectedCar.model}` : null,
      isCustomCar: !selectedCar,
      glass: zoneRows.map((zone) => zone.label),
      packageName: zoneRows.map((zone) => `${zone.label}: ${zone.packageRow.name}`).join('; '),
      install: zoneRows.map((zone) => `${zone.label}: ${zone.install}`).join('; '),
      estimatedPrice: formatRub(totalPrice),
      totalPrice,
      zoneDetails: zoneRows.map((zone) => ({
        glass: zone.label,
        material: zone.packageRow.name,
        install: zone.install,
        basePrice: zone.basePrice,
        installPrice: zone.installPrice,
        price: zone.price,
      })),
      antiSpam: {
        guard: 'client-honeypot-rate-limit',
        interactionCount: interactionCountRef.current,
        elapsedMs: Date.now() - startedAtRef.current,
      },
      createdAt: new Date().toISOString(),
      source: 'top-cost-quiz',
    };
    const previous = JSON.parse(localStorage.getItem(storageKey) || '[]') as unknown[];
    localStorage.setItem(storageKey, JSON.stringify([payload, ...previous].slice(0, 20)));
    writeSpamGuard({
      phoneDigits,
      createdAt: Date.now(),
      interactionCount: interactionCountRef.current,
    });
    setSubmitted(true);
    setError('');
  };

  return (
    <section ref={quizRef} id="quiz" className="quiz-shell" aria-label="Опросник стоимости">
      <div className="quiz-shell__intro">
        <div>
          <p className="micro-label">1 из 4</p>
          <h2>Узнайте стоимость жесткой съемной тонировки GENERAL</h2>
          <p>
            Пройдите тест за 20 секунд и получите расчет комплекта, срок изготовления и
            инструкцию для езды без штрафов.
          </p>
        </div>
      </div>

      <div className="quiz-panel">
        {submitted ? (
          <div className="quiz-success" role="status">
            <div className="quiz-success__mark">
              <Check size={24} />
            </div>
            <div>
              <p className="micro-label">Заявка сохранена</p>
              <h3>Ваш автомобиль имеется, можно рассчитывать комплект</h3>
              <p>
                Демо-заявка сохранена в localStorage вместе с найденным авто, выбранным материалом,
                стеклами, способом установки и ориентиром по прайсу.
              </p>
            </div>
          </div>
        ) : (
          <>
            <div className="quiz-progress">
              <span>{step} из 4</span>
              <div>
                <i style={{ width: `${(step / 4) * 100}%` }} />
              </div>
            </div>

            {step === 1 && (
              <div className="quiz-step">
                <h3>Рассчитаем комплект под ваш автомобиль</h3>
                <p>
                  Цена единая по прайс-листу, но зависит от материала, стекол и способа фиксации.
                </p>
                <div className="bonus-grid">
                  <span>Скидка до 20%</span>
                  <span>Гарантия 3 года</span>
                  <span>2000+ марок</span>
                </div>
              </div>
            )}

                {step === 2 && (
                  <div className="quiz-step">
                    <h3>Укажите марку, модель и год выпуска</h3>
                    <div className="field-grid">
                      <label>
                        Марка авто
                        <input
                          value={form.brand}
                          onChange={(event) => updateField('brand', event.target.value)}
                          placeholder="Например, Toyota"
                        />
                      </label>
                      <label>
                        Модель
                        <input
                          value={form.model}
                          onChange={(event) => updateField('model', event.target.value)}
                          placeholder="Например, Camry"
                        />
                      </label>
                      <label>
                        Год выпуска
                        <input
                          value={form.year}
                          onChange={(event) => updateField('year', sanitizeCarYear(event.target.value))}
                          placeholder="Например, 2021"
                          inputMode="numeric"
                          maxLength={4}
                          min={minCarYear}
                          max={maxCarYear}
                          pattern="[0-9]{4}"
                        />
                      </label>
                    </div>

                    <div className="smart-search" aria-live="polite">
                      <div className="smart-search__head">
                        <strong>Умный поиск по каталогу GENERAL</strong>
                        <span>
                          {selectedCar
                            ? `Найдено: ${selectedCar.brand} ${selectedCar.model}`
                            : carMatches.length > 0
                              ? `Подходит ${carMatches.length} вариантов`
                              : form.brand || form.model
                                ? 'Авто нет в быстром списке'
                                : 'Введите марку или модель'}
                        </span>
                      </div>
                      {carMatches.length > 0 ? (
                        <div className="suggestion-list">
                          {carMatches.map((car) => (
                            <button
                              key={car.id}
                              type="button"
                              className={form.selectedCarId === car.id ? 'is-selected' : ''}
                              onClick={() => selectCar(car)}
                            >
                              <strong>
                                {car.brand} {car.model}
                              </strong>
                              <span>
                                {car.years} · {car.category}
                              </span>
                            </button>
                          ))}
                        </div>
                      ) : (
                        (form.brand || form.model) && (
                          <div className="custom-car-note">
                            Оставьте введенные данные. Заявка уйдет как индивидуальный подбор, а
                            менеджер проверит размеры и цену вручную.
                          </div>
                        )
                      )}
                    </div>
                  </div>
                )}

            {step === 3 && (
              <div className="quiz-step">
                <h3>Настройте комплект по стеклам</h3>
                <p>
                  Каждую зону можно включить отдельно и выбрать для нее свой материал и способ
                  установки.
                </p>
                <div className="zone-config-grid">
                  {glassZones.map((zone) => {
                    const choice = form.zones[zone.id];
                    const packageRow =
                      priceRows.find((row) => row.id === choice.packageId) || packageOptions[0];
                    const installPrice = getInstallAddonPrice(choice.install);
                    const zonePrice = packageRow.priceValue + installPrice;

                    return (
                      <article
                        className={`zone-card${choice.enabled ? ' is-selected' : ''}`}
                        key={zone.id}
                      >
                        <button
                          className="zone-card__toggle"
                          type="button"
                          aria-pressed={choice.enabled}
                          onClick={() => toggleZone(zone.id)}
                        >
                          <span>
                            <strong>{zone.label}</strong>
                            <small>{zone.note}</small>
                          </span>
                          <b>{choice.enabled ? formatRub(zonePrice) : 'Не выбрано'}</b>
                        </button>

                        {choice.enabled && (
                          <div className="zone-card__controls">
                            <div>
                              <span>Материал</span>
                              <div className="zone-pill-row">
                                {packageOptions.map((item) => (
                                  <button
                                    key={item.id}
                                    type="button"
                                    className={choice.packageId === item.id ? 'is-selected' : ''}
                                    onClick={() => updateZone(zone.id, 'packageId', item.id)}
                                  >
                                    {item.name}
                                  </button>
                                ))}
                              </div>
                            </div>

                            <div>
                              <span>Монтаж</span>
                              <div className="zone-pill-row">
                                {installOptions.map((item) => (
                                  <button
                                    key={item}
                                    type="button"
                                    className={choice.install === item ? 'is-selected' : ''}
                                    onClick={() => updateZone(zone.id, 'install', item)}
                                  >
                                    {getInstallOptionLabel(item)}
                                  </button>
                                ))}
                              </div>
                            </div>
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>

                <div className="zone-summary">
                  <div>
                    <span>Итого по выбранным зонам</span>
                    <strong>{zoneRows.length > 0 ? formatRub(totalPrice) : 'Выберите стекла'}</strong>
                  </div>
                  <ul>
                    {zoneRows.map((zone) => (
                      <li key={zone.id}>
                        <span>{zone.label}</span>
                        <b>
                          {zone.packageRow.name}, {zone.install}
                          {zone.installPrice > 0 ? ` + ${formatRub(zone.installPrice)}` : ''} ·{' '}
                          {formatRub(zone.price)}
                        </b>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

                {step === 4 && (
                  <div className="quiz-step">
                    <h3>Куда отправить актуальный расчет?</h3>
                    <div className="segmented">
                      {(['WhatsApp', 'Telegram', 'Телефон'] as QuoteForm['contactMethod'][]).map(
                        (item) => (
                          <button
                            key={item}
                            type="button"
                            className={form.contactMethod === item ? 'is-selected' : ''}
                            onClick={() => updateField('contactMethod', item)}
                          >
                            {item}
                          </button>
                        ),
                      )}
                    </div>
                    <label className="single-field">
                      Номер телефона *
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(event) => updateField('phone', formatRuPhone(event.target.value))}
                        placeholder="+7 (___) ___-__-__"
                        inputMode="tel"
                        autoComplete="tel"
                        maxLength={18}
                        pattern="\\+7 \\([0-9]{3}\\) [0-9]{3}-[0-9]{2}-[0-9]{2}"
                        aria-invalid={Boolean(error && step === 4)}
                      />
                    </label>
                    <label className="spam-field" aria-hidden="true">
                      Сайт
                      <input
                        tabIndex={-1}
                        autoComplete="off"
                        value={form.website}
                        onChange={(event) => updateField('website', event.target.value)}
                      />
                    </label>
                  </div>
                )}

                {error && <p className="form-error">{error}</p>}

                <div className="quiz-actions">
                  <button
                    className="back-button"
                    type="button"
                    onClick={() => setStep((current) => Math.max(1, current - 1))}
                    disabled={step === 1}
                  >
                    <ChevronLeft size={16} />
                    Назад
                  </button>
                  {step < 4 ? (
                    <ArrowButton onClick={goNext}>Далее</ArrowButton>
                  ) : (
                    <ArrowButton onClick={submit}>Получить результат</ArrowButton>
                  )}
                </div>
          </>
        )}
      </div>
    </section>
  );
}
