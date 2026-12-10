# Peach & Purples Shopify Theme

A responsive Shopify storefront theme for Peach & Purples, featuring Chikankari and Indian ethnicwear.

## Storefront features

- **Homepage:** campaign video hero with image fallback, shop-by-collection cards, featured products, a scrolling Shop the Look section, and a contact callout.
- **Shop the Look:** video cards can link directly to their matching products.
- **Header:** announcement bar, navigation menu, and optional search, customer account, and shopping bag links.
- **Product pages:** image gallery, product variants such as color and size, price, size-guide link, add-to-bag button, optional accelerated checkout, shipping note, product description, and customer reviews section.
- **Collections:** collection product grids and an all-collections page.
- **Other templates:** shopping bag, search, blog, article, standard content page, and 404 page.
- **Footer:** brand information, navigation menus, newsletter signup, and social or contact links.
- **Reviews:** the product reviews section supports review-app blocks, including apps such as Judge.me. Review collection and approval are managed through the connected review app.

## Managing the store in Shopify

The theme is designed so routine updates can be made in Shopify without editing code:

- Add and update products under **Products**, including names, descriptions, prices, photos, sizes, colors, and inventory.
- Create and organize collections under **Products → Collections**.
- Edit homepage content and theme sections under **Online Store → Themes → Customize**.
- Update pages, blog posts, navigation menus, and footer links in Shopify Admin.
- Upload videos and images using Shopify’s content/file tools, then select them in the relevant theme section.
- Manage customer accounts, orders, checkout, shipping, and the store domain through Shopify Admin.

Some theme settings and section content can be edited in the visual theme editor. More advanced layout or behavior changes may require editing the theme code.

## Theme files

- `assets/` — theme stylesheets, JavaScript, and brand wordmark.
- `config/` — theme settings and their definitions.
- `layout/` — the main Shopify theme layout.
- `locales/` — storefront language text.
- `sections/` — reusable homepage, product, collection, header, footer, and other sections.
- `snippets/` — reusable components, including product cards.
- `templates/` — templates for storefront pages.
- `DESIGN.md` — design-system notes.

## Theme and store content

This repository contains the Shopify theme source code. Product records, collections, customer and order data, uploaded product media, policies, and page content are managed separately in Shopify Admin and are not included in the theme files.

Changes made in Shopify do not automatically update this GitHub repository unless a Shopify-to-GitHub connection is configured or the theme is exported and the changes are committed.

To upload the theme manually, create a ZIP with the theme files and folders at the top level, including `layout/theme.liquid`. In Shopify Admin, go to **Online Store → Themes → Add theme → Upload zip file**, preview the theme, and publish it when it is ready.
