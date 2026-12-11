<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Slot imagery is referenced through the shared slot registry using asset pointers, so every listing and detail page uses the same game artwork.
- Store slot artwork as byte-preserving source files through asset pointers and document exact source URLs, dimensions, and provenance limitations; this preserves native image detail without presenting upscaling as quality.
- Keep game-category artwork and destinations in a shared catalog, separate from authentic slot artwork; homepage category navigation uses compact links while artwork and articles remain on dedicated pages.
- Derive the shared bidirectional page network from the canonical sitemap registry, and render it in PageShell; this guarantees incoming links without adding aliases or noindex pages.
- Select related guides from the current pathname using topic relevance and stable neighbors; this prevents self-links and gives every registered guide editorial incoming links.
- Keep the fortune wheel client-local, explicitly opened and based on the shared operator/bonus registries; its pointer must match the selected record, and it must never issue rewards or load the retired external widget.
