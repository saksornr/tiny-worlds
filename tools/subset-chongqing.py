"""Rebuild the deploy-only font with Python fonttools. Keep the submission intact."""
import re
from pathlib import Path
from fontTools import subset
from fontTools.ttLib import TTFont

tools = Path(__file__).resolve().parent
world = tools.parent / "worlds/china-grok-4-7"
source = world / "fonts/NotoSerifSC.ttf"
target = tools / "chongqing-subset.ttf"
text = "".join(p.read_text() for p in world.rglob("*") if p.suffix in {".html", ".css", ".js"})
# Include escaped code points as well as literal characters and basic Latin.
chars = set(range(32, 127)) | set(map(ord, text))
chars.update(int(h, 16) for h in re.findall(r"\\u([0-9a-fA-F]{4})", text))
font = TTFont(source)
required = chars.intersection(font.getBestCmap())
options = subset.Options()
options.name_IDs = ["*"]
subsetter = subset.Subsetter(options)
subsetter.populate(unicodes=required)
subsetter.subset(font)
font.save(target)
assert required.issubset(TTFont(target).getBestCmap())
print(len(required), "code points verified,", target.stat().st_size, "bytes")
