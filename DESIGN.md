# Peach & Purples Design System

## Brand overview
Peach & Purples offers handcrafted Chikankari and Indian ethnic wear for shoppers who value thoughtful embroidery, comfortable fabrics, and pieces that feel special in everyday life. The storefront should feel warm, feminine, polished, and rooted in Indian craft.

## Design thesis
A soft blush canvas lets the craft lead, while deep plum type and confident plum buttons give every shopping decision clear contrast.

## Colors
| Name | Value | Token | Role |
| --- | --- | --- | --- |
| Soft Ivory | #F8F2F2 | --paper | Main page background |
| Dusty Pink | #EDDCE9 | --paper-deep | Sections and footer |
| Muted Mauve | #8D6C8F | --announcement / --muted | Announcement surface and secondary text |
| Dusty Plum | #895C7E | --cocoa | Buttons, links, and review accents |
| Soft Lavender | #B99BAB | --rose / --line / --button-hover | Decorative accents, borders, and button hover |
| Muted Peach | #E4CBC8 | --accent-bg | Soft accent surfaces and placeholders |
| Blush Pink | #F0E4E8 | --highlight | Soft highlights and header-icon hover |
| Deep Plum | #351F37 | --ink | Headings, body copy, and primary on-surface text |

The merchant can edit the color values in Shopify Theme settings under Brand colours. Components should use these semantic tokens rather than fixed palette hex values.

## Typography
- Editorial headings: Georgia, regular weight, with the existing responsive scale and compact line height.
- Body, navigation, and controls: Arial, regular weight; use stronger weight for buttons, labels, and navigation.
- Keep long descriptions readable with generous line height. Use the existing serif/sans pairing and do not add a third type family.

## Spacing and composition
- Preserve the existing full-width campaign hero, centered content rails, and generous section spacing.
- Use the theme's current responsive gutters: about 32px on desktop and 18px per side on mobile.
- Keep card and media gaps consistent. Product media remains the focal point.
- Use the existing rounded product and Shop the Look cards; controls should be easy to tap on mobile.
- Shadows remain subtle. Use Soft Lavender for visible borders and focus rings.

## Components
- Header: Soft Ivory surface, Deep Plum text and icons; icon controls receive a circular Blush Pink hover/focus surface.
- Primary buttons: Dusty Plum fill with Soft Ivory text; hover uses Soft Lavender with Deep Plum text.
- Product and collection cards: use Soft Ivory/Dusty Pink surfaces with product photography first.
- Product options: retain product-specific swatch colors; selected states use the global Dusty Plum accent.
- Review area: use global page surfaces, Deep Plum copy, and Dusty Plum stars/actions.
- Footer: Dusty Pink surface, Deep Plum text, and Dusty Plum social links.
- Announcement color is provided as a global setting for an announcement section when one is present.

## Dos and don'ts
- Do use the global palette settings for site-wide color changes.
- Do keep body and button text legible against every surface.
- Do keep product photography and product information visually dominant.
- Don't reintroduce the former brown, sage, or bright green UI accents.
- Don't use decorative colors for long paragraphs or small text when they reduce readability.
- Don't hard-code brand colors into sections when a global token exists.

## Motion philosophy
Keep existing movement quiet and purposeful: image hover zooms, short button transitions, and the Shop the Look marquee. Respect reduced-motion preferences and preserve keyboard focus visibility.

## Header and warm neutrals
Keep the home page header translucent over the hero at the top. Once the visitor scrolls, the sticky header uses Deep Plum with Soft Ivory controls and wordmark. Inner pages use the same Deep Plum header from the start. Use a warm ivory surface blend of Soft Ivory and a small amount of warm beige so the palette retains the original store warmth; use Dusty Pink for larger section and footer accents.

Keep the Shop the Look carousel contained within its own section and give it generous bottom spacing before the contact callout, so the moving cards never feel like they run into the next section.

## Homepage section palette and alignment
From Shop by collection to the footer, use warm Soft Ivory for the collection introduction, Dusty Pink for the featured collection, Blush Pink behind Shop the Look, Muted Peach for the Contact callout, and Dusty Pink for the footer. Align the collection, featured collection, Shop the Look heading and Contact content to the same centered 1440px container on desktop and consistent 18px gutters on mobile.
