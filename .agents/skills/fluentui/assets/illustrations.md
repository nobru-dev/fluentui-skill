# Illustrations for states

Use the product's own library first. When Milano is requested or appropriate, search the local layer index. This optional third-party collection is separate from Microsoft Fluent UI.

## Choose by meaning

1. Identify what is missing, what caused it, and what the person can do. A zero balance differs from a failed balance request, an empty statement and a collection portfolio with no cases. Never infer a balance, a missing account or a permission from an empty API response.
2. Search the [layer index](milano.md) as text from the skill directory. No script or network is required. Interpret the request in the user’s language. Translate the intent into short English search terms yourself, including the subject and state. For example, a confirmed zero wallet balance maps to `empty wallet`. Do not ask the user to translate or add localized aliases to the index. Search a second term if needed. Match the exact situation or layer first, then all subject words. Prefer the original vector of the same variant. Check the composition in the original before recommending it.
3. Reply in the user’s language. Return one choice, its page, layer name, format and reason. Keep credits and source links in the repository README only. Offer a second only for a meaningful ambiguity. If no suitable match exists, say so and check the approved source for new items. Never invent a layer or silently choose a generic image. Use text alone when it works better.
4. Put the title, next step and primary action in the UI, outside the artwork. For decorative images use an empty alt attribute and reserve space. Keep focus on the page heading or originating control. Test a missing image, dark and light backgrounds, narrow screens and keyboard recovery. Keep form errors, menu options and brief status updates compact. See [feedback](authoring.md#feedback-and-confirmation).

```sh
rg -i -F -- "empty wallet" assets/milano.md
rg -i -F -- "access denied" assets/milano.md
rg -i -F -- "team brainstorming" assets/milano.md
```

| Situation | First candidate | Why |
| --- | --- | --- |
| Verified zero wallet balance | Emptystate Empty Wallet | The empty wallet represents a balance. Use Emptystates No Transactions for a statement without entries. |
| Empty collections portfolio | Emptystates Empty Folder | A collections portfolio contains cases. A wallet image would suggest funds. |
| Unknown route | Page Not Found 1 | The 404 belongs to the page, not to a filtered collection. |
| Restricted operation | security-shield | A closed padlock suggests a restriction without confirming private details. |
| No matches | Emptystate No Search Results Found | The lens connects the message to the filters. For a people search try the original empty-state-no-user-found. |
| Loading failed | Something Went Wrong | Use a connection image only when the failure is known to be connectivity. |

## Prepare theme-aware artwork

1. Inspect the matching original vector first. Use its paths, viewBox, transforms and cutouts. Match the PNG node in the vector table when names repeat. A node ID pins a variant. A different variant with a similar title is not a substitute.
2. Check the optional local cache at `${XDG_DATA_HOME:-$HOME/.local/share}/fluentui/illustrations/milano/`. Replace the colon in a node ID with a dash. Original curves use `original/146-818.svg`. Only when no equivalent exists, use the corresponding trace, such as `traced/117-629.svg` for an empty wallet. Check that the file exists. If absent, obtain the authorized source. Never assume an installation includes artwork.
3. For a monochrome PNG that permits adaptation and has no original vector, run Potrace offline at authoring time. Flatten transparency onto white, resample grayscale to twice the dimensions, then trace. For example, with ImageMagick and Potrace installed, run `magick input.png -background white -alpha remove -alpha off -colorspace Gray -filter Triangle -resize 200% -depth 8 pgm:- | potrace --svg --flat --turdsize 0 --blacklevel 0.51 --opttolerance 0.15 --output trace.svg -`. Review thin strokes, holes and silhouettes. Adjust the threshold when detail drops. Never promise lossless reconstruction, trace a restricted preview or wrap a bitmap in an SVG.
4. Sanitize the SVG. Keep only the necessary geometry and presentation attributes. Remove fixed dimensions, opaque backdrops, scripts, external resources and raster embeds. Preserve the viewBox and use `fill="currentColor"` or `stroke="currentColor"` as appropriate. Use the active Fluent provider's `colorNeutralForeground1` token by default. For inline SVGs inherit color directly. For standalone monochrome assets apply the SVG as an alpha mask with `background-color: currentColor`, centered and contained without repetition. An external image cannot inherit the page's color. Guard unsupported masks and preserve text recovery if the resource fails.
5. Switch light and dark mode on the same page, including manual overrides, and check narrow layouts, forced colors, transparent corners and cutouts. Do not add an opaque tile. Keep decorative art hidden from assistive technology. Ship only selected assets. Record the source, license and edits in the project README.

## Index and rights

[Local metadata](milano.md) records 1,680 PNG layers in 24 categories and 100 original vector frames from the December 31, 2026 snapshot. They match 99 PNGs because two frames depict the same student. Node IDs refer to the indexed copy. Use page and layer names across copies. To extend the index, verify the layer, its visual match and its meaning in the original, then add a lookup test. Offline lookup cannot detect new releases.

The skill ships metadata only. See the [repository README](https://github.com/nobru-dev/fluentui-skill#illustration-lookup) for source and license information. Confirm the intended use and credit placement before publication.
