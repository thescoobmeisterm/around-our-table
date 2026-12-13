# Local recipe imagery

## Scope and provenance

The owner authorized local generation on the NVIDIA RTX 4070. Only records without an image are generation targets. The two AI-filtered family photos remain unchanged. Generated images are illustrative interpretations of ingredients and preparation, not evidence of a cooked or tested recipe.

- Model: [`SG161222/RealVisXL_V5.0`](https://huggingface.co/SG161222/RealVisXL_V5.0)
- Pinned model revision: `ac93e0dda1f6d448cae19bbfab8c5e720a5e48bc`
- Model-card license: OpenRAIL++, including its use restrictions.
- Model downloads use Hugging Face; recipe text is not uploaded for inference. Inference runs locally through CUDA.
- Python environment: ignored `.venv-imagegen/` (Python 3.12).
- Model cache: the user’s Hugging Face cache, outside the repository.
- Inputs: complete current recipe bodies and recipe-specific finished-dish descriptions in `scripts/recipe_image_descriptions.py`.
- Each record includes a source-text SHA-256, exact prompt, negative prompt, deterministic seed, model revision, sampler settings, output SHA-256, elapsed time, device, and visual-review status.

## Setup

```sh
uv venv --python 3.12 .venv-imagegen
uv pip install --python .venv-imagegen/bin/python -r scripts/imagegen-requirements.txt --index-url https://pypi.org/simple
HF_HUB_DISABLE_XET=1 .venv-imagegen/bin/python scripts/local_recipe_images.py --download
```

Use PyPI for the pinned PyTorch dependencies. In this environment the PyTorch wheel index redirected some CUDA dependencies to an unreachable `pypi.nvidia.com` endpoint; installation through PyPI succeeded. The setup does not replace system Python packages, stop other GPU services, or change routing.

## Generate and review

```sh
python scripts/local_recipe_images.py --prepare
.venv-imagegen/bin/python scripts/local_recipe_images.py --generate --limit 3
python scripts/review_recipe_images.py --sheets
# Review each image against the finished dish before accepting it.
python scripts/review_recipe_images.py --accept RECIPE_ID --note 'Specific visual-review findings'
.venv-imagegen/bin/python scripts/local_recipe_images.py --generate
```

The manifest `intake/local-image-generation.json` is saved atomically after each image. Reruns skip generated/reviewed records. Outputs in `intake/local-generated-images/` are not published automatically. Do not approve an image merely because it is nonblank or the inference returned successfully. Inspect contact sheets and zoom in on ambiguous results. Reject extra ingredients, incorrect pastry shapes, raw-versus-cooked mismatches, text, generic book scenes, or glaring artifacts.

`--only RECIPE_ID ...` scopes generation. A rejected result needs an explicit prompt/seed correction and a reset to `retry` before regeneration; retain the old result and provenance for comparison.

## Publish

```sh
# Fails unless the exact expected number has passed explicit visual review.
python scripts/review_recipe_images.py --publish 106
npm run build
python -m unittest discover -s tests -p test_local_recipe_images.py
npm test
```

Publishing verifies unchanged recipe hashes and reviewed image hashes, refuses to overwrite existing real photos, creates metadata-stripped WebP derivatives, and sets `imageType: generated`. Every generated image must show **image cooked up by Matt using ai image generation** on the card, recipe view and printed copy. Public metadata includes model, revision, seed, recipe hash, and review status. Raw model weights and original generation files stay outside Git.

After pushing, verify the exact CI/deployment run and rerun tests against `https://thescoobmeisterm.github.io/around-our-table/`. Verify every image decodes at the live project subpath, not just that its URL returns HTTP 200.
