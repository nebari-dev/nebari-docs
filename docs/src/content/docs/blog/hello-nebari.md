---
title: 'Sample post: formatting preview'
date: 2026-12-10
authors: khuyentran
tags:
  - Guides
excerpt: A placeholder post that shows how text, code, images, and video look on the blog. Not a real article.
cover:
  alt: Placeholder cover image
  image: ../../../assets/blog/hello-nebari/cover.svg
draft: false
---

:::note[This is a sample post]
It shows how each kind of content looks on the Nebari blog. None of the text is real. Delete this post before the first real one is published.
:::

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.

## Text formatting

Duis aute irure dolor in **bold text** reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat _italic text_ cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Here is `inline code` and a [link to the docs](/docs/introduction/).

> Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. This is a blockquote.

### A third-level heading

- First bullet point
- Second bullet point, with a bit more text so it wraps onto a second line on narrow screens
- Third bullet point

1. First numbered step
2. Second numbered step
3. Third numbered step

| Column A | Column B | Column C |
| -------- | -------- | -------- |
| Alpha    | 1        | Yes      |
| Beta     | 2        | No       |
| Gamma    | 3        | Yes      |

## Code

A shell command:

```bash
echo "Hello from the sample post"
```

A Python snippet with a file name:

```python title="example.py"
def greet(name: str) -> str:
    return f"Hello, {name}!"


print(greet("Nebari"))
```

A YAML snippet:

```yaml
sample:
  enabled: true
  items:
    - one
    - two
```

## Image

An SVG image from the post's assets folder:

![Placeholder image](../../../assets/blog/hello-nebari/sample-image.svg)

## Video

An embedded YouTube video:

<iframe src="https://www.youtube-nocookie.com/embed/o4bSD_tB-oY" title="Sample video" style="width: 100%; aspect-ratio: 16 / 9; border: 0; border-radius: 0.75rem;" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

## Callouts

:::tip
Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.
:::

:::caution
Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.
:::
