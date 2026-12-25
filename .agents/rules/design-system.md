---
description: Дизайн-система, токени кольорів, типографіка, відступи та UI-компоненти для сайту Анастасії Пилявської
---

# Дизайн-система: Теплий мінімалізм (Figma ↔ CSS)

Кожен токен нижче має точний відповідник у Figma Variables і в `src/styles/tokens.css`.

## 1. Палітра кольорів

### Primitives (Примітиви)
| Figma Token | Hex | Призначення |
|---|---|---|
| `warm/50` | `#FAF8F5` | Основний кремово-молочний фон |
| `warm/100` | `#F4EFE8` | М'яка тепла поверхня секцій та карток |
| `warm/200` | `#E8DFD3` | Делікатні розділювачі та рамки |
| `warm/300` | `#D6C7B5` | Стандартні бордери та hover-рамки |
| `sand/400` | `#B89B7A` | Світлий пісочний декоративний акцент |
| `sand/500` | `#9E7E5C` | Основний пісочний акцент / фокус |
| `sand/600` | `#7F6244` | Темний пісочний акцент (текст, hover) |
| `charcoal/900` | `#23201D` | Глибокий теплий графіт (основний текст, Primary CTA) |
| `charcoal/800` | `#36312C` | Hover стан темних кнопок |
| `charcoal/600` | `#5F5850` | Вторинний текст (контраст > 6.5:1 на `#FAF8F5`) |
| `charcoal/400` | `#8C8379` | Допоміжні підписи та метадані |
| `white` | `#FFFFFF` | Поля вводу, підняті картки, текст на темному фоні |
| `status/success` | `#4E6E58` | Повідомлення про успішну відправку форми |
| `status/error` | `#A84A3E` | Помилки валідації форми |

### Semantic Tokens (Light ↔ Dark · Теплий мінімалізм)
Темна тема зберігає теплу редакційну естетику (глибокий теплий еспресо-графіт та пісочні акценти, без неонових чи холодних фіолетових кольорів) із контрастністю WCAG AA+.

| Figma Variable | CSS Custom Property | Warm Light | Warm Dark |
|---|---|---|---|
| `color/bg/canvas` | `var(--color-bg-canvas)` | `#FAF8F5` (`warm/50`) | `#171513` (`espresso/950`) |
| `color/bg/surface` | `var(--color-bg-surface)` | `#F4EFE8` (`warm/100`) | `#1F1C19` (`espresso/900`) |
| `color/bg/elevated` | `var(--color-bg-elevated)` | `#FFFFFF` (`white`) | `#282420` (`espresso/800`) |
| `color/bg/accent-soft` | `var(--color-bg-accent-soft)` | `#E8DFD3` (`warm/200`) | `#332D27` (`espresso/700`) |
| `color/bg/inverse` | `var(--color-bg-inverse)` | `#23201D` (`charcoal/900`) | `#F4EFE8` (`warm/100`) |
| `color/bg/inverse-hover` | `var(--color-bg-inverse-hover)` | `#36312C` (`charcoal/800`) | `#E8DFD3` (`warm/200`) |
| `color/text/primary` | `var(--color-text-primary)` | `#23201D` (`charcoal/900`) | `#F5F1EB` (`warm/50`) |
| `color/text/secondary` | `var(--color-text-secondary)` | `#5F5850` (`charcoal/600`) | `#C2B9AE` (`sand/200`) |
| `color/text/muted` | `var(--color-text-muted)` | `#8C8379` (`charcoal/400`) | `#948B80` (`sand/300`) |
| `color/text/accent` | `var(--color-text-accent)` | `#7F6244` (`sand/600`) | `#CFAF8A` (`sand/350`) |
| `color/text/inverse` | `var(--color-text-inverse)` | `#FFFFFF` (`white`) | `#171513` (`espresso/950`) |
| `color/border/subtle` | `var(--color-border-subtle)` | `#E8DFD3` (`warm/200`) | `#2F2A25` (`espresso/750`) |
| `color/border/default` | `var(--color-border-default)` | `#D6C7B5` (`warm/300`) | `#433C35` (`espresso/600`) |
| `color/border/focus` | `var(--color-border-focus)` | `#9E7E5C` (`sand/500`) | `#CFAF8A` (`sand/350`) |
| `color/accent/primary` | `var(--color-accent-primary)` | `#9E7E5C` (`sand/500`) | `#C4A480` (`sand/380`) |
| `color/accent/hover` | `var(--color-accent-hover)` | `#7F6244` (`sand/600`) | `#D8BC9B` (`sand/320`) |
| `color/status/success` | `var(--color-status-success)` | `#4E6E58` | `#7AA887` |
| `color/status/error` | `var(--color-status-error)` | `#A84A3E` | `#E07A6E` |

## 2. Типографіка

- **Шрифт заголовків:** `Cormorant Garamond` (Regular 400, Medium 500, SemiBold 600, Italic)
- **Шрифт інтерфейсу та тексту:** `Inter` (Regular 400, Medium 500)

| Стиль (Figma Text Style) | Шрифт | Розмір | Line Height | Letter Spacing | Використання |
|---|---|---|---|---|---|
| `Display/Desktop` | Cormorant Garamond Regular | 56px | 62px | -1.5% | Головний H1 (Desktop) |
| `Display/Mobile` | Cormorant Garamond Regular | 38px | 44px | -1% | Головний H1 (Mobile) |
| `Heading/H2-Desktop` | Cormorant Garamond Regular | 40px | 46px | -1% | Заголовки секцій (Desktop) |
| `Heading/H2-Mobile` | Cormorant Garamond Regular | 30px | 36px | -0.5% | Заголовки секцій (Mobile) |
| `Heading/H3` | Cormorant Garamond Medium | 24px | 30px | 0% | Назви пакетів, підзаголовки |
| `Body/Large` | Inter Regular | 17px | 28px | 0% | Підзаголовок Hero, цитати відгуків |
| `Body/Regular` | Inter Regular | 15px | 24px | 0% | Основний текст, описи |
| `Body/Small` | Inter Regular | 13px | 20px | 0% | Підписи фото, допоміжний текст |
| `Label/Button` | Inter Medium | 14px | 18px | 2% | Текст кнопок і фільтрів |
| `Label/Eyebrow` | Inter Medium | 11px | 16px | 14% | Надзаголовки секцій (UPPERCASE) |

## 3. Відступи та заокруглення

### Spacing
- `spacing/2xs` = `4px` (`var(--space-2xs)`)
- `spacing/xs` = `8px` (`var(--space-xs)`)
- `spacing/sm` = `12px` (`var(--space-sm)`)
- `spacing/md` = `16px` (`var(--space-md)`)
- `spacing/lg` = `24px` (`var(--space-lg)`)
- `spacing/xl` = `32px` (`var(--space-xl)`)
- `spacing/2xl` = `48px` (`var(--space-2xl)`)
- `spacing/3xl` = `64px` (`var(--space-3xl)`)
- `spacing/4xl` = `96px` (`var(--space-4xl)`)

### Border Radius
- `radius/none` = `0px` (`var(--radius-none)`)
- `radius/sm` = `4px` (`var(--radius-sm)`) — фотографії портфоліо та Hero
- `radius/md` = `8px` (`var(--radius-md)`) — інпути, картки послуг та відгуків
- `radius/lg` = `16px` (`var(--radius-lg)`) — великі інформаційні блоки
- `radius/full` = `9999px` (`var(--radius-full)`) — кнопки, фільтри-піли

### Elevation (Тіні)
- `Elevation/Soft` (Light): `0 8px 30px rgba(35, 32, 29, 0.05)`
- `Elevation/Soft` (Dark): `0 10px 32px rgba(0, 0, 0, 0.35)`

## 4. Обов'язкові UI-компоненти дизайн-системи

1. **Button**: `Variant=Primary | Secondary | Ghost`, `Size=Medium | Small`, `State=Default | Hover`
2. **ThemeToggle**: `Theme=Light | Dark` (мінімалістичний перемикач теми у хедері, touch target 44×44px)
3. **FilterChip**: `Selected=False | True` (фільтри галереї)
4. **InputField**: `State=Default | Focus` (текстове поле та textarea з лейблом)
5. **PortfolioCard**: пропорція `4:5`, м'який hover-підпис із категорією та назвою серії
6. **PackageCard**: `Featured=False | True` (назва пакету, ціна у `₴`, тривалість, короткий список пунктів, кнопка запису)
7. **TestimonialCard**: лаконічна цитата клієнта, ім'я та тип зйомки
8. **Navbar (Mobile & Desktop)**: фіксована прозора/молочна (або тепла темна) панель із перемикачем теми та тонким нижнім бордером
