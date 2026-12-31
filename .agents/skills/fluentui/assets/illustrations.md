# Illustrations for states

Use the product's own library first. When Milano is requested or appropriate, search
[Milano by Streamline](https://www.figma.com/community/file/1105485675187256849/1-600-free-illustrations-vector-illustrations-set-svg-png).
This optional third-party collection is separate from Microsoft Fluent UI.

## Choose by meaning

1. Identify what is missing, what caused it, and what the person can do. A zero balance differs from a failed balance request, an empty statement and a collection portfolio with no cases. Never infer a balance, a missing account or a permission from an empty API response.
2. Search the [layer index](milano.md) as text from the skill directory. No script or network is required. Interpret the request in the user’s language. Translate the intent into short English search terms yourself, including the subject and state. For example, a confirmed zero wallet balance maps to `empty wallet`. Do not ask the user to translate or add localized aliases to the index. Search a second term if needed. Prefer an exact curated phrase, then an exact layer name, then a layer matching all subject words. Check the composition in the original before recommending it.
3. Reply in the user’s language. Return one choice, its page, layer name, format, source and reason. Offer a second only for a meaningful ambiguity. If no suitable match exists, say so and check the approved source for new items. Never invent a layer or silently choose a generic image. Use text alone when it works better.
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
| Restricted operation | Security Shield | A closed padlock suggests a restriction without confirming private details. |
| No matches | Emptystate No Search Results Found | The lens connects the message to the filters. For a people search try Empty State No User Found 2. |
| Loading failed | Something Went Wrong | Use a connection image only when the failure is known to be connectivity. |

## Index and rights

[Local metadata](milano.md) records 1,680 PNG layers in 24 categories and 100 frames on All Vector Illustrations from the December 31, 2026 snapshot. Some subjects repeat. Node IDs identify layers in the indexed copy. Use page and layer names across copies. The final column contains curated alternatives separated by commas. To extend it, verify the layer and meaning in the source, preserve distinct variants and add a lookup test. The lookup is offline and cannot discover changes to the source automatically.

Illustrations © [Streamline](https://www.streamlinehq.com). The index contains no artwork. Check the [free license](https://support.streamlinehq.com/licenses/free-license) and [AI usage guidance](https://support.streamlinehq.com/licenses/ai-tools) before use. Obtain chosen assets through approved channels. Keep preview PNGs intact, never trace them or bundle the collection for redistribution. Credit Streamline with a visible, followed link in the finished work and in its repository. Check project limits and permissions before adding more.
