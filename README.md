# Doron CMS

Sanity Studio for the [Doron Hadad law firm website](https://doron-hadad.vercel.app/) (Hebrew, RTL).
The frontend lives in [`doron-frontend`](https://github.com/barel31/doron-frontend) and reads this content through the public Sanity API.

- Project `cprr9tyl`, dataset `production`
- Hosted Studio: https://doron.sanity.studio

## Requirements

- Node.js 22.12 or newer

## Scripts

| Command             | What it does                                         |
| ------------------- | ---------------------------------------------------- |
| `npm run dev`       | Run the Studio locally at http://localhost:3333      |
| `npm run build`     | Build the Studio into `dist/`                        |
| `npm run deploy`    | Deploy the Studio to doron.sanity.studio             |
| `npm run typecheck` | TypeScript check                                     |
| `npm run lint`      | ESLint                                               |
| `npm run validate`  | Validate all production documents against the schema |

## Content model

| Type          | Kind      | Notes                                                                                      |
| ------------- | --------- | ------------------------------------------------------------------------------------------ |
| `routes`      | document  | One per page. Fields: name, slug, keywords, isChild, children, image, header, content, images, qAndA, cards |
| `contactInfo` | singleton | Phone, mobile, email, fax, address, social links, image, bio                               |
| `blockField`  | array     | Rich text: styles h1–h5, goldH1, goldText, blockquote; lists; links; image, youtube, breakTag |

`contactInfo` is a singleton: it is pinned at the top of the Studio and cannot be created, duplicated or deleted.

## Rules for schema changes

Production content depends on these names, so:

- Never rename or remove a field, type or block style value.
- Only add **optional** fields.
- `qAndA` and `cards` items are anonymous objects (no `_type`); keep them that way.
- Run `npm run validate` after any schema change.

## Structure

```
schemaTypes/
  documents/   routes, contactInfo
  objects/     blockField, youtube, breakTag, arrays (children, secondsImages, qAndAItem, cardItem)
components/    Studio previews (YouTube thumbnail, divider)
structure.ts   Studio sidebar
lib/env.ts     Project id, dataset, singleton id
```
