#!/usr/bin/env python3
"""Replace PAGE_IMAGES.* inline with per-route pageImagePublicPath / getPageImage."""
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parents[1] / "app"
SLOTS = ["section-1", "section-2", "section-3", "hero"]


def route_for(path: pathlib.Path) -> str:
    rel = path.relative_to(ROOT)
    parts = list(rel.parts)
    if parts == ["page.tsx"]:
        return "/"
    if parts[-1] == "page.tsx":
        parts = parts[:-1]
    return "/" + "/".join(parts)


def transform(text: str, route: str) -> str:
    idx = 0

    def next_slot() -> str:
        nonlocal idx
        slot = SLOTS[idx % len(SLOTS)]
        idx += 1
        return slot

    def repl_block(match: re.Match) -> str:
        slot = next_slot()
        prop = match.group(1)
        if prop == "src":
            return f'pageImagePublicPath("{route}", "{slot}")'
        return f'getPageImage("{route}", "{slot}").alt'

    pattern = re.compile(r"PAGE_IMAGES\.\w+\.(src|alt)")
    return pattern.sub(repl_block, text)


for path in sorted(ROOT.rglob("page.tsx")):
    text = path.read_text()
    if "PAGE_IMAGES" not in text:
        continue
    route = route_for(path)
    new = transform(text, route)
    if "pageImagePublicPath" in new and "from \"@/lib/route-page-images\"" not in new:
        new = new.replace(
            'import { PAGE_IMAGES } from "@/lib/page-images";\n',
            'import {\n  getPageImage,\n  pageImagePublicPath,\n} from "@/lib/route-page-images";\n',
        )
        if "from \"@/lib/page-images\"" in new:
            new = re.sub(
                r'import \{ PAGE_IMAGES \} from "@/lib/page-images";\n',
                'import {\n  getPageImage,\n  pageImagePublicPath,\n} from "@/lib/route-page-images";\n',
                new,
            )
    if new != text:
        path.write_text(new)
        print("updated", path)