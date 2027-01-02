/**
 * Auto-generated from WPT css/css-color/parsing/
 */
import { assert, describe, it } from 'vitest';
import { resolve } from '../../../../src/index.js';

describe('WPT (css-color): color-computed-named-color.html', () => {
  it("[test_computed_value] /**/transparent", () => {
    assert.strictEqual(resolve("/**/transparent"), "rgba(0, 0, 0, 0)");
  });
  it("[test_computed_value] transparent", () => {
    assert.strictEqual(resolve("transparent"), "rgba(0, 0, 0, 0)");
  });
  it("[test_computed_value]  transparent\n", () => {
    assert.strictEqual(resolve(" transparent\n"), "rgba(0, 0, 0, 0)");
  });
  it("[test_computed_value] TransParent", () => {
    assert.strictEqual(resolve("TransParent"), "rgba(0, 0, 0, 0)");
  });
  it.skip("[test_computed_value] currentColor", () => {
    assert.strictEqual(resolve("currentColor"), "rgb(255, 0, 0)");
  });
  it.skip("[test_computed_value] CURRENTcolor", () => {
    assert.strictEqual(resolve("CURRENTcolor"), "rgb(255, 0, 0)");
  });
  it("[test_computed_value] black", () => {
    assert.strictEqual(resolve("black"), "rgb(0, 0, 0)");
  });
  it("[test_computed_value] white", () => {
    assert.strictEqual(resolve("white"), "rgb(255, 255, 255)");
  });
  it("[test_computed_value] fuchsia", () => {
    assert.strictEqual(resolve("fuchsia"), "rgb(255, 0, 255)");
  });
  it("[test_computed_value] cyan", () => {
    assert.strictEqual(resolve("cyan"), "rgb(0, 255, 255)");
  });
  it("[test_computed_value] CyAn", () => {
    assert.strictEqual(resolve("CyAn"), "rgb(0, 255, 255)");
  });
  it("[test_computed_value] transparent", () => {
    assert.strictEqual(resolve("transparent"), "rgba(0, 0, 0, 0)");
  });
  it("[test_computed_value] TRANSPARENT", () => {
    assert.strictEqual(resolve("TRANSPARENT"), "rgba(0, 0, 0, 0)");
  });
  it("[test_computed_value] transparent", () => {
    assert.strictEqual(resolve("transparent"), "rgba(0, 0, 0, 0)");
  });
  it("[test_computed_value] aliceblue", () => {
    assert.strictEqual(resolve("aliceblue"), "rgb(240, 248, 255)");
  });
  it("[test_computed_value] ALICEBLUE", () => {
    assert.strictEqual(resolve("ALICEBLUE"), "rgb(240, 248, 255)");
  });
  it("[test_computed_value] aliceblue", () => {
    assert.strictEqual(resolve("aliceblue"), "rgb(240, 248, 255)");
  });
  it("[test_computed_value] antiquewhite", () => {
    assert.strictEqual(resolve("antiquewhite"), "rgb(250, 235, 215)");
  });
  it("[test_computed_value] ANTIQUEWHITE", () => {
    assert.strictEqual(resolve("ANTIQUEWHITE"), "rgb(250, 235, 215)");
  });
  it("[test_computed_value] antiquewhite", () => {
    assert.strictEqual(resolve("antiquewhite"), "rgb(250, 235, 215)");
  });
  it("[test_computed_value] aqua", () => {
    assert.strictEqual(resolve("aqua"), "rgb(0, 255, 255)");
  });
  it("[test_computed_value] AQUA", () => {
    assert.strictEqual(resolve("AQUA"), "rgb(0, 255, 255)");
  });
  it("[test_computed_value] aqua", () => {
    assert.strictEqual(resolve("aqua"), "rgb(0, 255, 255)");
  });
  it("[test_computed_value] aquamarine", () => {
    assert.strictEqual(resolve("aquamarine"), "rgb(127, 255, 212)");
  });
  it("[test_computed_value] AQUAMARINE", () => {
    assert.strictEqual(resolve("AQUAMARINE"), "rgb(127, 255, 212)");
  });
  it("[test_computed_value] aquamarine", () => {
    assert.strictEqual(resolve("aquamarine"), "rgb(127, 255, 212)");
  });
  it("[test_computed_value] azure", () => {
    assert.strictEqual(resolve("azure"), "rgb(240, 255, 255)");
  });
  it("[test_computed_value] AZURE", () => {
    assert.strictEqual(resolve("AZURE"), "rgb(240, 255, 255)");
  });
  it("[test_computed_value] azure", () => {
    assert.strictEqual(resolve("azure"), "rgb(240, 255, 255)");
  });
  it("[test_computed_value] beige", () => {
    assert.strictEqual(resolve("beige"), "rgb(245, 245, 220)");
  });
  it("[test_computed_value] BEIGE", () => {
    assert.strictEqual(resolve("BEIGE"), "rgb(245, 245, 220)");
  });
  it("[test_computed_value] beige", () => {
    assert.strictEqual(resolve("beige"), "rgb(245, 245, 220)");
  });
  it("[test_computed_value] bisque", () => {
    assert.strictEqual(resolve("bisque"), "rgb(255, 228, 196)");
  });
  it("[test_computed_value] BISQUE", () => {
    assert.strictEqual(resolve("BISQUE"), "rgb(255, 228, 196)");
  });
  it("[test_computed_value] bisque", () => {
    assert.strictEqual(resolve("bisque"), "rgb(255, 228, 196)");
  });
  it("[test_computed_value] black", () => {
    assert.strictEqual(resolve("black"), "rgb(0, 0, 0)");
  });
  it("[test_computed_value] BLACK", () => {
    assert.strictEqual(resolve("BLACK"), "rgb(0, 0, 0)");
  });
  it("[test_computed_value] black", () => {
    assert.strictEqual(resolve("black"), "rgb(0, 0, 0)");
  });
  it("[test_computed_value] blanchedalmond", () => {
    assert.strictEqual(resolve("blanchedalmond"), "rgb(255, 235, 205)");
  });
  it("[test_computed_value] BLANCHEDALMOND", () => {
    assert.strictEqual(resolve("BLANCHEDALMOND"), "rgb(255, 235, 205)");
  });
  it("[test_computed_value] blanchedalmond", () => {
    assert.strictEqual(resolve("blanchedalmond"), "rgb(255, 235, 205)");
  });
  it("[test_computed_value] blue", () => {
    assert.strictEqual(resolve("blue"), "rgb(0, 0, 255)");
  });
  it("[test_computed_value] BLUE", () => {
    assert.strictEqual(resolve("BLUE"), "rgb(0, 0, 255)");
  });
  it("[test_computed_value] blue", () => {
    assert.strictEqual(resolve("blue"), "rgb(0, 0, 255)");
  });
  it("[test_computed_value] blueviolet", () => {
    assert.strictEqual(resolve("blueviolet"), "rgb(138, 43, 226)");
  });
  it("[test_computed_value] BLUEVIOLET", () => {
    assert.strictEqual(resolve("BLUEVIOLET"), "rgb(138, 43, 226)");
  });
  it("[test_computed_value] blueviolet", () => {
    assert.strictEqual(resolve("blueviolet"), "rgb(138, 43, 226)");
  });
  it("[test_computed_value] brown", () => {
    assert.strictEqual(resolve("brown"), "rgb(165, 42, 42)");
  });
  it("[test_computed_value] BROWN", () => {
    assert.strictEqual(resolve("BROWN"), "rgb(165, 42, 42)");
  });
  it("[test_computed_value] brown", () => {
    assert.strictEqual(resolve("brown"), "rgb(165, 42, 42)");
  });
  it("[test_computed_value] burlywood", () => {
    assert.strictEqual(resolve("burlywood"), "rgb(222, 184, 135)");
  });
  it("[test_computed_value] BURLYWOOD", () => {
    assert.strictEqual(resolve("BURLYWOOD"), "rgb(222, 184, 135)");
  });
  it("[test_computed_value] burlywood", () => {
    assert.strictEqual(resolve("burlywood"), "rgb(222, 184, 135)");
  });
  it("[test_computed_value] cadetblue", () => {
    assert.strictEqual(resolve("cadetblue"), "rgb(95, 158, 160)");
  });
  it("[test_computed_value] CADETBLUE", () => {
    assert.strictEqual(resolve("CADETBLUE"), "rgb(95, 158, 160)");
  });
  it("[test_computed_value] cadetblue", () => {
    assert.strictEqual(resolve("cadetblue"), "rgb(95, 158, 160)");
  });
  it("[test_computed_value] chartreuse", () => {
    assert.strictEqual(resolve("chartreuse"), "rgb(127, 255, 0)");
  });
  it("[test_computed_value] CHARTREUSE", () => {
    assert.strictEqual(resolve("CHARTREUSE"), "rgb(127, 255, 0)");
  });
  it("[test_computed_value] chartreuse", () => {
    assert.strictEqual(resolve("chartreuse"), "rgb(127, 255, 0)");
  });
  it("[test_computed_value] chocolate", () => {
    assert.strictEqual(resolve("chocolate"), "rgb(210, 105, 30)");
  });
  it("[test_computed_value] CHOCOLATE", () => {
    assert.strictEqual(resolve("CHOCOLATE"), "rgb(210, 105, 30)");
  });
  it("[test_computed_value] chocolate", () => {
    assert.strictEqual(resolve("chocolate"), "rgb(210, 105, 30)");
  });
  it("[test_computed_value] coral", () => {
    assert.strictEqual(resolve("coral"), "rgb(255, 127, 80)");
  });
  it("[test_computed_value] CORAL", () => {
    assert.strictEqual(resolve("CORAL"), "rgb(255, 127, 80)");
  });
  it("[test_computed_value] coral", () => {
    assert.strictEqual(resolve("coral"), "rgb(255, 127, 80)");
  });
  it("[test_computed_value] cornflowerblue", () => {
    assert.strictEqual(resolve("cornflowerblue"), "rgb(100, 149, 237)");
  });
  it("[test_computed_value] CORNFLOWERBLUE", () => {
    assert.strictEqual(resolve("CORNFLOWERBLUE"), "rgb(100, 149, 237)");
  });
  it("[test_computed_value] cornflowerblue", () => {
    assert.strictEqual(resolve("cornflowerblue"), "rgb(100, 149, 237)");
  });
  it("[test_computed_value] cornsilk", () => {
    assert.strictEqual(resolve("cornsilk"), "rgb(255, 248, 220)");
  });
  it("[test_computed_value] CORNSILK", () => {
    assert.strictEqual(resolve("CORNSILK"), "rgb(255, 248, 220)");
  });
  it("[test_computed_value] cornsilk", () => {
    assert.strictEqual(resolve("cornsilk"), "rgb(255, 248, 220)");
  });
  it("[test_computed_value] crimson", () => {
    assert.strictEqual(resolve("crimson"), "rgb(220, 20, 60)");
  });
  it("[test_computed_value] CRIMSON", () => {
    assert.strictEqual(resolve("CRIMSON"), "rgb(220, 20, 60)");
  });
  it("[test_computed_value] crimson", () => {
    assert.strictEqual(resolve("crimson"), "rgb(220, 20, 60)");
  });
  it("[test_computed_value] cyan", () => {
    assert.strictEqual(resolve("cyan"), "rgb(0, 255, 255)");
  });
  it("[test_computed_value] CYAN", () => {
    assert.strictEqual(resolve("CYAN"), "rgb(0, 255, 255)");
  });
  it("[test_computed_value] cyan", () => {
    assert.strictEqual(resolve("cyan"), "rgb(0, 255, 255)");
  });
  it("[test_computed_value] darkblue", () => {
    assert.strictEqual(resolve("darkblue"), "rgb(0, 0, 139)");
  });
  it("[test_computed_value] DARKBLUE", () => {
    assert.strictEqual(resolve("DARKBLUE"), "rgb(0, 0, 139)");
  });
  it("[test_computed_value] darkblue", () => {
    assert.strictEqual(resolve("darkblue"), "rgb(0, 0, 139)");
  });
  it("[test_computed_value] darkcyan", () => {
    assert.strictEqual(resolve("darkcyan"), "rgb(0, 139, 139)");
  });
  it("[test_computed_value] DARKCYAN", () => {
    assert.strictEqual(resolve("DARKCYAN"), "rgb(0, 139, 139)");
  });
  it("[test_computed_value] darkcyan", () => {
    assert.strictEqual(resolve("darkcyan"), "rgb(0, 139, 139)");
  });
  it("[test_computed_value] darkgoldenrod", () => {
    assert.strictEqual(resolve("darkgoldenrod"), "rgb(184, 134, 11)");
  });
  it("[test_computed_value] DARKGOLDENROD", () => {
    assert.strictEqual(resolve("DARKGOLDENROD"), "rgb(184, 134, 11)");
  });
  it("[test_computed_value] darkgoldenrod", () => {
    assert.strictEqual(resolve("darkgoldenrod"), "rgb(184, 134, 11)");
  });
  it("[test_computed_value] darkgray", () => {
    assert.strictEqual(resolve("darkgray"), "rgb(169, 169, 169)");
  });
  it("[test_computed_value] DARKGRAY", () => {
    assert.strictEqual(resolve("DARKGRAY"), "rgb(169, 169, 169)");
  });
  it("[test_computed_value] darkgray", () => {
    assert.strictEqual(resolve("darkgray"), "rgb(169, 169, 169)");
  });
  it("[test_computed_value] darkgreen", () => {
    assert.strictEqual(resolve("darkgreen"), "rgb(0, 100, 0)");
  });
  it("[test_computed_value] DARKGREEN", () => {
    assert.strictEqual(resolve("DARKGREEN"), "rgb(0, 100, 0)");
  });
  it("[test_computed_value] darkgreen", () => {
    assert.strictEqual(resolve("darkgreen"), "rgb(0, 100, 0)");
  });
  it("[test_computed_value] darkgrey", () => {
    assert.strictEqual(resolve("darkgrey"), "rgb(169, 169, 169)");
  });
  it("[test_computed_value] DARKGREY", () => {
    assert.strictEqual(resolve("DARKGREY"), "rgb(169, 169, 169)");
  });
  it("[test_computed_value] darkgrey", () => {
    assert.strictEqual(resolve("darkgrey"), "rgb(169, 169, 169)");
  });
  it("[test_computed_value] darkkhaki", () => {
    assert.strictEqual(resolve("darkkhaki"), "rgb(189, 183, 107)");
  });
  it("[test_computed_value] DARKKHAKI", () => {
    assert.strictEqual(resolve("DARKKHAKI"), "rgb(189, 183, 107)");
  });
  it("[test_computed_value] darkkhaki", () => {
    assert.strictEqual(resolve("darkkhaki"), "rgb(189, 183, 107)");
  });
  it("[test_computed_value] darkmagenta", () => {
    assert.strictEqual(resolve("darkmagenta"), "rgb(139, 0, 139)");
  });
  it("[test_computed_value] DARKMAGENTA", () => {
    assert.strictEqual(resolve("DARKMAGENTA"), "rgb(139, 0, 139)");
  });
  it("[test_computed_value] darkmagenta", () => {
    assert.strictEqual(resolve("darkmagenta"), "rgb(139, 0, 139)");
  });
  it("[test_computed_value] darkolivegreen", () => {
    assert.strictEqual(resolve("darkolivegreen"), "rgb(85, 107, 47)");
  });
  it("[test_computed_value] DARKOLIVEGREEN", () => {
    assert.strictEqual(resolve("DARKOLIVEGREEN"), "rgb(85, 107, 47)");
  });
  it("[test_computed_value] darkolivegreen", () => {
    assert.strictEqual(resolve("darkolivegreen"), "rgb(85, 107, 47)");
  });
  it("[test_computed_value] darkorange", () => {
    assert.strictEqual(resolve("darkorange"), "rgb(255, 140, 0)");
  });
  it("[test_computed_value] DARKORANGE", () => {
    assert.strictEqual(resolve("DARKORANGE"), "rgb(255, 140, 0)");
  });
  it("[test_computed_value] darkorange", () => {
    assert.strictEqual(resolve("darkorange"), "rgb(255, 140, 0)");
  });
  it("[test_computed_value] darkorchid", () => {
    assert.strictEqual(resolve("darkorchid"), "rgb(153, 50, 204)");
  });
  it("[test_computed_value] DARKORCHID", () => {
    assert.strictEqual(resolve("DARKORCHID"), "rgb(153, 50, 204)");
  });
  it("[test_computed_value] darkorchid", () => {
    assert.strictEqual(resolve("darkorchid"), "rgb(153, 50, 204)");
  });
  it("[test_computed_value] darkred", () => {
    assert.strictEqual(resolve("darkred"), "rgb(139, 0, 0)");
  });
  it("[test_computed_value] DARKRED", () => {
    assert.strictEqual(resolve("DARKRED"), "rgb(139, 0, 0)");
  });
  it("[test_computed_value] darkred", () => {
    assert.strictEqual(resolve("darkred"), "rgb(139, 0, 0)");
  });
  it("[test_computed_value] darksalmon", () => {
    assert.strictEqual(resolve("darksalmon"), "rgb(233, 150, 122)");
  });
  it("[test_computed_value] DARKSALMON", () => {
    assert.strictEqual(resolve("DARKSALMON"), "rgb(233, 150, 122)");
  });
  it("[test_computed_value] darksalmon", () => {
    assert.strictEqual(resolve("darksalmon"), "rgb(233, 150, 122)");
  });
  it("[test_computed_value] darkseagreen", () => {
    assert.strictEqual(resolve("darkseagreen"), "rgb(143, 188, 143)");
  });
  it("[test_computed_value] DARKSEAGREEN", () => {
    assert.strictEqual(resolve("DARKSEAGREEN"), "rgb(143, 188, 143)");
  });
  it("[test_computed_value] darkseagreen", () => {
    assert.strictEqual(resolve("darkseagreen"), "rgb(143, 188, 143)");
  });
  it("[test_computed_value] darkslateblue", () => {
    assert.strictEqual(resolve("darkslateblue"), "rgb(72, 61, 139)");
  });
  it("[test_computed_value] DARKSLATEBLUE", () => {
    assert.strictEqual(resolve("DARKSLATEBLUE"), "rgb(72, 61, 139)");
  });
  it("[test_computed_value] darkslateblue", () => {
    assert.strictEqual(resolve("darkslateblue"), "rgb(72, 61, 139)");
  });
  it("[test_computed_value] darkslategray", () => {
    assert.strictEqual(resolve("darkslategray"), "rgb(47, 79, 79)");
  });
  it("[test_computed_value] DARKSLATEGRAY", () => {
    assert.strictEqual(resolve("DARKSLATEGRAY"), "rgb(47, 79, 79)");
  });
  it("[test_computed_value] darkslategray", () => {
    assert.strictEqual(resolve("darkslategray"), "rgb(47, 79, 79)");
  });
  it("[test_computed_value] darkslategrey", () => {
    assert.strictEqual(resolve("darkslategrey"), "rgb(47, 79, 79)");
  });
  it("[test_computed_value] DARKSLATEGREY", () => {
    assert.strictEqual(resolve("DARKSLATEGREY"), "rgb(47, 79, 79)");
  });
  it("[test_computed_value] darkslategrey", () => {
    assert.strictEqual(resolve("darkslategrey"), "rgb(47, 79, 79)");
  });
  it("[test_computed_value] darkturquoise", () => {
    assert.strictEqual(resolve("darkturquoise"), "rgb(0, 206, 209)");
  });
  it("[test_computed_value] DARKTURQUOISE", () => {
    assert.strictEqual(resolve("DARKTURQUOISE"), "rgb(0, 206, 209)");
  });
  it("[test_computed_value] darkturquoise", () => {
    assert.strictEqual(resolve("darkturquoise"), "rgb(0, 206, 209)");
  });
  it("[test_computed_value] darkviolet", () => {
    assert.strictEqual(resolve("darkviolet"), "rgb(148, 0, 211)");
  });
  it("[test_computed_value] DARKVIOLET", () => {
    assert.strictEqual(resolve("DARKVIOLET"), "rgb(148, 0, 211)");
  });
  it("[test_computed_value] darkviolet", () => {
    assert.strictEqual(resolve("darkviolet"), "rgb(148, 0, 211)");
  });
  it("[test_computed_value] deeppink", () => {
    assert.strictEqual(resolve("deeppink"), "rgb(255, 20, 147)");
  });
  it("[test_computed_value] DEEPPINK", () => {
    assert.strictEqual(resolve("DEEPPINK"), "rgb(255, 20, 147)");
  });
  it("[test_computed_value] deeppink", () => {
    assert.strictEqual(resolve("deeppink"), "rgb(255, 20, 147)");
  });
  it("[test_computed_value] deepskyblue", () => {
    assert.strictEqual(resolve("deepskyblue"), "rgb(0, 191, 255)");
  });
  it("[test_computed_value] DEEPSKYBLUE", () => {
    assert.strictEqual(resolve("DEEPSKYBLUE"), "rgb(0, 191, 255)");
  });
  it("[test_computed_value] deepskyblue", () => {
    assert.strictEqual(resolve("deepskyblue"), "rgb(0, 191, 255)");
  });
  it("[test_computed_value] dimgray", () => {
    assert.strictEqual(resolve("dimgray"), "rgb(105, 105, 105)");
  });
  it("[test_computed_value] DIMGRAY", () => {
    assert.strictEqual(resolve("DIMGRAY"), "rgb(105, 105, 105)");
  });
  it("[test_computed_value] dimgray", () => {
    assert.strictEqual(resolve("dimgray"), "rgb(105, 105, 105)");
  });
  it("[test_computed_value] dimgrey", () => {
    assert.strictEqual(resolve("dimgrey"), "rgb(105, 105, 105)");
  });
  it("[test_computed_value] DIMGREY", () => {
    assert.strictEqual(resolve("DIMGREY"), "rgb(105, 105, 105)");
  });
  it("[test_computed_value] dimgrey", () => {
    assert.strictEqual(resolve("dimgrey"), "rgb(105, 105, 105)");
  });
  it("[test_computed_value] dodgerblue", () => {
    assert.strictEqual(resolve("dodgerblue"), "rgb(30, 144, 255)");
  });
  it("[test_computed_value] DODGERBLUE", () => {
    assert.strictEqual(resolve("DODGERBLUE"), "rgb(30, 144, 255)");
  });
  it("[test_computed_value] dodgerblue", () => {
    assert.strictEqual(resolve("dodgerblue"), "rgb(30, 144, 255)");
  });
  it("[test_computed_value] firebrick", () => {
    assert.strictEqual(resolve("firebrick"), "rgb(178, 34, 34)");
  });
  it("[test_computed_value] FIREBRICK", () => {
    assert.strictEqual(resolve("FIREBRICK"), "rgb(178, 34, 34)");
  });
  it("[test_computed_value] firebrick", () => {
    assert.strictEqual(resolve("firebrick"), "rgb(178, 34, 34)");
  });
  it("[test_computed_value] floralwhite", () => {
    assert.strictEqual(resolve("floralwhite"), "rgb(255, 250, 240)");
  });
  it("[test_computed_value] FLORALWHITE", () => {
    assert.strictEqual(resolve("FLORALWHITE"), "rgb(255, 250, 240)");
  });
  it("[test_computed_value] floralwhite", () => {
    assert.strictEqual(resolve("floralwhite"), "rgb(255, 250, 240)");
  });
  it("[test_computed_value] forestgreen", () => {
    assert.strictEqual(resolve("forestgreen"), "rgb(34, 139, 34)");
  });
  it("[test_computed_value] FORESTGREEN", () => {
    assert.strictEqual(resolve("FORESTGREEN"), "rgb(34, 139, 34)");
  });
  it("[test_computed_value] forestgreen", () => {
    assert.strictEqual(resolve("forestgreen"), "rgb(34, 139, 34)");
  });
  it("[test_computed_value] fuchsia", () => {
    assert.strictEqual(resolve("fuchsia"), "rgb(255, 0, 255)");
  });
  it("[test_computed_value] FUCHSIA", () => {
    assert.strictEqual(resolve("FUCHSIA"), "rgb(255, 0, 255)");
  });
  it("[test_computed_value] fuchsia", () => {
    assert.strictEqual(resolve("fuchsia"), "rgb(255, 0, 255)");
  });
  it("[test_computed_value] gainsboro", () => {
    assert.strictEqual(resolve("gainsboro"), "rgb(220, 220, 220)");
  });
  it("[test_computed_value] GAINSBORO", () => {
    assert.strictEqual(resolve("GAINSBORO"), "rgb(220, 220, 220)");
  });
  it("[test_computed_value] gainsboro", () => {
    assert.strictEqual(resolve("gainsboro"), "rgb(220, 220, 220)");
  });
  it("[test_computed_value] ghostwhite", () => {
    assert.strictEqual(resolve("ghostwhite"), "rgb(248, 248, 255)");
  });
  it("[test_computed_value] GHOSTWHITE", () => {
    assert.strictEqual(resolve("GHOSTWHITE"), "rgb(248, 248, 255)");
  });
  it("[test_computed_value] ghostwhite", () => {
    assert.strictEqual(resolve("ghostwhite"), "rgb(248, 248, 255)");
  });
  it("[test_computed_value] gold", () => {
    assert.strictEqual(resolve("gold"), "rgb(255, 215, 0)");
  });
  it("[test_computed_value] GOLD", () => {
    assert.strictEqual(resolve("GOLD"), "rgb(255, 215, 0)");
  });
  it("[test_computed_value] gold", () => {
    assert.strictEqual(resolve("gold"), "rgb(255, 215, 0)");
  });
  it("[test_computed_value] goldenrod", () => {
    assert.strictEqual(resolve("goldenrod"), "rgb(218, 165, 32)");
  });
  it("[test_computed_value] GOLDENROD", () => {
    assert.strictEqual(resolve("GOLDENROD"), "rgb(218, 165, 32)");
  });
  it("[test_computed_value] goldenrod", () => {
    assert.strictEqual(resolve("goldenrod"), "rgb(218, 165, 32)");
  });
  it("[test_computed_value] gray", () => {
    assert.strictEqual(resolve("gray"), "rgb(128, 128, 128)");
  });
  it("[test_computed_value] GRAY", () => {
    assert.strictEqual(resolve("GRAY"), "rgb(128, 128, 128)");
  });
  it("[test_computed_value] gray", () => {
    assert.strictEqual(resolve("gray"), "rgb(128, 128, 128)");
  });
  it("[test_computed_value] green", () => {
    assert.strictEqual(resolve("green"), "rgb(0, 128, 0)");
  });
  it("[test_computed_value] GREEN", () => {
    assert.strictEqual(resolve("GREEN"), "rgb(0, 128, 0)");
  });
  it("[test_computed_value] green", () => {
    assert.strictEqual(resolve("green"), "rgb(0, 128, 0)");
  });
  it("[test_computed_value] greenyellow", () => {
    assert.strictEqual(resolve("greenyellow"), "rgb(173, 255, 47)");
  });
  it("[test_computed_value] GREENYELLOW", () => {
    assert.strictEqual(resolve("GREENYELLOW"), "rgb(173, 255, 47)");
  });
  it("[test_computed_value] greenyellow", () => {
    assert.strictEqual(resolve("greenyellow"), "rgb(173, 255, 47)");
  });
  it("[test_computed_value] grey", () => {
    assert.strictEqual(resolve("grey"), "rgb(128, 128, 128)");
  });
  it("[test_computed_value] GREY", () => {
    assert.strictEqual(resolve("GREY"), "rgb(128, 128, 128)");
  });
  it("[test_computed_value] grey", () => {
    assert.strictEqual(resolve("grey"), "rgb(128, 128, 128)");
  });
  it("[test_computed_value] honeydew", () => {
    assert.strictEqual(resolve("honeydew"), "rgb(240, 255, 240)");
  });
  it("[test_computed_value] HONEYDEW", () => {
    assert.strictEqual(resolve("HONEYDEW"), "rgb(240, 255, 240)");
  });
  it("[test_computed_value] honeydew", () => {
    assert.strictEqual(resolve("honeydew"), "rgb(240, 255, 240)");
  });
  it("[test_computed_value] hotpink", () => {
    assert.strictEqual(resolve("hotpink"), "rgb(255, 105, 180)");
  });
  it("[test_computed_value] HOTPINK", () => {
    assert.strictEqual(resolve("HOTPINK"), "rgb(255, 105, 180)");
  });
  it("[test_computed_value] hotpink", () => {
    assert.strictEqual(resolve("hotpink"), "rgb(255, 105, 180)");
  });
  it("[test_computed_value] indianred", () => {
    assert.strictEqual(resolve("indianred"), "rgb(205, 92, 92)");
  });
  it("[test_computed_value] INDIANRED", () => {
    assert.strictEqual(resolve("INDIANRED"), "rgb(205, 92, 92)");
  });
  it("[test_computed_value] indianred", () => {
    assert.strictEqual(resolve("indianred"), "rgb(205, 92, 92)");
  });
  it("[test_computed_value] indigo", () => {
    assert.strictEqual(resolve("indigo"), "rgb(75, 0, 130)");
  });
  it("[test_computed_value] INDIGO", () => {
    assert.strictEqual(resolve("INDIGO"), "rgb(75, 0, 130)");
  });
  it("[test_computed_value] indigo", () => {
    assert.strictEqual(resolve("indigo"), "rgb(75, 0, 130)");
  });
  it("[test_computed_value] ivory", () => {
    assert.strictEqual(resolve("ivory"), "rgb(255, 255, 240)");
  });
  it("[test_computed_value] IVORY", () => {
    assert.strictEqual(resolve("IVORY"), "rgb(255, 255, 240)");
  });
  it("[test_computed_value] ivory", () => {
    assert.strictEqual(resolve("ivory"), "rgb(255, 255, 240)");
  });
  it("[test_computed_value] khaki", () => {
    assert.strictEqual(resolve("khaki"), "rgb(240, 230, 140)");
  });
  it("[test_computed_value] KHAKI", () => {
    assert.strictEqual(resolve("KHAKI"), "rgb(240, 230, 140)");
  });
  it("[test_computed_value] khaki", () => {
    assert.strictEqual(resolve("khaki"), "rgb(240, 230, 140)");
  });
  it("[test_computed_value] lavender", () => {
    assert.strictEqual(resolve("lavender"), "rgb(230, 230, 250)");
  });
  it("[test_computed_value] LAVENDER", () => {
    assert.strictEqual(resolve("LAVENDER"), "rgb(230, 230, 250)");
  });
  it("[test_computed_value] lavender", () => {
    assert.strictEqual(resolve("lavender"), "rgb(230, 230, 250)");
  });
  it("[test_computed_value] lavenderblush", () => {
    assert.strictEqual(resolve("lavenderblush"), "rgb(255, 240, 245)");
  });
  it("[test_computed_value] LAVENDERBLUSH", () => {
    assert.strictEqual(resolve("LAVENDERBLUSH"), "rgb(255, 240, 245)");
  });
  it("[test_computed_value] lavenderblush", () => {
    assert.strictEqual(resolve("lavenderblush"), "rgb(255, 240, 245)");
  });
  it("[test_computed_value] lawngreen", () => {
    assert.strictEqual(resolve("lawngreen"), "rgb(124, 252, 0)");
  });
  it("[test_computed_value] LAWNGREEN", () => {
    assert.strictEqual(resolve("LAWNGREEN"), "rgb(124, 252, 0)");
  });
  it("[test_computed_value] lawngreen", () => {
    assert.strictEqual(resolve("lawngreen"), "rgb(124, 252, 0)");
  });
  it("[test_computed_value] lemonchiffon", () => {
    assert.strictEqual(resolve("lemonchiffon"), "rgb(255, 250, 205)");
  });
  it("[test_computed_value] LEMONCHIFFON", () => {
    assert.strictEqual(resolve("LEMONCHIFFON"), "rgb(255, 250, 205)");
  });
  it("[test_computed_value] lemonchiffon", () => {
    assert.strictEqual(resolve("lemonchiffon"), "rgb(255, 250, 205)");
  });
  it("[test_computed_value] lightblue", () => {
    assert.strictEqual(resolve("lightblue"), "rgb(173, 216, 230)");
  });
  it("[test_computed_value] LIGHTBLUE", () => {
    assert.strictEqual(resolve("LIGHTBLUE"), "rgb(173, 216, 230)");
  });
  it("[test_computed_value] lightblue", () => {
    assert.strictEqual(resolve("lightblue"), "rgb(173, 216, 230)");
  });
  it("[test_computed_value] lightcoral", () => {
    assert.strictEqual(resolve("lightcoral"), "rgb(240, 128, 128)");
  });
  it("[test_computed_value] LIGHTCORAL", () => {
    assert.strictEqual(resolve("LIGHTCORAL"), "rgb(240, 128, 128)");
  });
  it("[test_computed_value] lightcoral", () => {
    assert.strictEqual(resolve("lightcoral"), "rgb(240, 128, 128)");
  });
  it("[test_computed_value] lightcyan", () => {
    assert.strictEqual(resolve("lightcyan"), "rgb(224, 255, 255)");
  });
  it("[test_computed_value] LIGHTCYAN", () => {
    assert.strictEqual(resolve("LIGHTCYAN"), "rgb(224, 255, 255)");
  });
  it("[test_computed_value] lightcyan", () => {
    assert.strictEqual(resolve("lightcyan"), "rgb(224, 255, 255)");
  });
  it("[test_computed_value] lightgoldenrodyellow", () => {
    assert.strictEqual(resolve("lightgoldenrodyellow"), "rgb(250, 250, 210)");
  });
  it("[test_computed_value] LIGHTGOLDENRODYELLOW", () => {
    assert.strictEqual(resolve("LIGHTGOLDENRODYELLOW"), "rgb(250, 250, 210)");
  });
  it("[test_computed_value] lightgoldenrodyellow", () => {
    assert.strictEqual(resolve("lightgoldenrodyellow"), "rgb(250, 250, 210)");
  });
  it("[test_computed_value] lightgray", () => {
    assert.strictEqual(resolve("lightgray"), "rgb(211, 211, 211)");
  });
  it("[test_computed_value] LIGHTGRAY", () => {
    assert.strictEqual(resolve("LIGHTGRAY"), "rgb(211, 211, 211)");
  });
  it("[test_computed_value] lightgray", () => {
    assert.strictEqual(resolve("lightgray"), "rgb(211, 211, 211)");
  });
  it("[test_computed_value] lightgreen", () => {
    assert.strictEqual(resolve("lightgreen"), "rgb(144, 238, 144)");
  });
  it("[test_computed_value] LIGHTGREEN", () => {
    assert.strictEqual(resolve("LIGHTGREEN"), "rgb(144, 238, 144)");
  });
  it("[test_computed_value] lightgreen", () => {
    assert.strictEqual(resolve("lightgreen"), "rgb(144, 238, 144)");
  });
  it("[test_computed_value] lightgrey", () => {
    assert.strictEqual(resolve("lightgrey"), "rgb(211, 211, 211)");
  });
  it("[test_computed_value] LIGHTGREY", () => {
    assert.strictEqual(resolve("LIGHTGREY"), "rgb(211, 211, 211)");
  });
  it("[test_computed_value] lightgrey", () => {
    assert.strictEqual(resolve("lightgrey"), "rgb(211, 211, 211)");
  });
  it("[test_computed_value] lightpink", () => {
    assert.strictEqual(resolve("lightpink"), "rgb(255, 182, 193)");
  });
  it("[test_computed_value] LIGHTPINK", () => {
    assert.strictEqual(resolve("LIGHTPINK"), "rgb(255, 182, 193)");
  });
  it("[test_computed_value] lightpink", () => {
    assert.strictEqual(resolve("lightpink"), "rgb(255, 182, 193)");
  });
  it("[test_computed_value] lightsalmon", () => {
    assert.strictEqual(resolve("lightsalmon"), "rgb(255, 160, 122)");
  });
  it("[test_computed_value] LIGHTSALMON", () => {
    assert.strictEqual(resolve("LIGHTSALMON"), "rgb(255, 160, 122)");
  });
  it("[test_computed_value] lightsalmon", () => {
    assert.strictEqual(resolve("lightsalmon"), "rgb(255, 160, 122)");
  });
  it("[test_computed_value] lightseagreen", () => {
    assert.strictEqual(resolve("lightseagreen"), "rgb(32, 178, 170)");
  });
  it("[test_computed_value] LIGHTSEAGREEN", () => {
    assert.strictEqual(resolve("LIGHTSEAGREEN"), "rgb(32, 178, 170)");
  });
  it("[test_computed_value] lightseagreen", () => {
    assert.strictEqual(resolve("lightseagreen"), "rgb(32, 178, 170)");
  });
  it("[test_computed_value] lightskyblue", () => {
    assert.strictEqual(resolve("lightskyblue"), "rgb(135, 206, 250)");
  });
  it("[test_computed_value] LIGHTSKYBLUE", () => {
    assert.strictEqual(resolve("LIGHTSKYBLUE"), "rgb(135, 206, 250)");
  });
  it("[test_computed_value] lightskyblue", () => {
    assert.strictEqual(resolve("lightskyblue"), "rgb(135, 206, 250)");
  });
  it("[test_computed_value] lightslategray", () => {
    assert.strictEqual(resolve("lightslategray"), "rgb(119, 136, 153)");
  });
  it("[test_computed_value] LIGHTSLATEGRAY", () => {
    assert.strictEqual(resolve("LIGHTSLATEGRAY"), "rgb(119, 136, 153)");
  });
  it("[test_computed_value] lightslategray", () => {
    assert.strictEqual(resolve("lightslategray"), "rgb(119, 136, 153)");
  });
  it("[test_computed_value] lightslategrey", () => {
    assert.strictEqual(resolve("lightslategrey"), "rgb(119, 136, 153)");
  });
  it("[test_computed_value] LIGHTSLATEGREY", () => {
    assert.strictEqual(resolve("LIGHTSLATEGREY"), "rgb(119, 136, 153)");
  });
  it("[test_computed_value] lightslategrey", () => {
    assert.strictEqual(resolve("lightslategrey"), "rgb(119, 136, 153)");
  });
  it("[test_computed_value] lightsteelblue", () => {
    assert.strictEqual(resolve("lightsteelblue"), "rgb(176, 196, 222)");
  });
  it("[test_computed_value] LIGHTSTEELBLUE", () => {
    assert.strictEqual(resolve("LIGHTSTEELBLUE"), "rgb(176, 196, 222)");
  });
  it("[test_computed_value] lightsteelblue", () => {
    assert.strictEqual(resolve("lightsteelblue"), "rgb(176, 196, 222)");
  });
  it("[test_computed_value] lightyellow", () => {
    assert.strictEqual(resolve("lightyellow"), "rgb(255, 255, 224)");
  });
  it("[test_computed_value] LIGHTYELLOW", () => {
    assert.strictEqual(resolve("LIGHTYELLOW"), "rgb(255, 255, 224)");
  });
  it("[test_computed_value] lightyellow", () => {
    assert.strictEqual(resolve("lightyellow"), "rgb(255, 255, 224)");
  });
  it("[test_computed_value] lime", () => {
    assert.strictEqual(resolve("lime"), "rgb(0, 255, 0)");
  });
  it("[test_computed_value] LIME", () => {
    assert.strictEqual(resolve("LIME"), "rgb(0, 255, 0)");
  });
  it("[test_computed_value] lime", () => {
    assert.strictEqual(resolve("lime"), "rgb(0, 255, 0)");
  });
  it("[test_computed_value] limegreen", () => {
    assert.strictEqual(resolve("limegreen"), "rgb(50, 205, 50)");
  });
  it("[test_computed_value] LIMEGREEN", () => {
    assert.strictEqual(resolve("LIMEGREEN"), "rgb(50, 205, 50)");
  });
  it("[test_computed_value] limegreen", () => {
    assert.strictEqual(resolve("limegreen"), "rgb(50, 205, 50)");
  });
  it("[test_computed_value] linen", () => {
    assert.strictEqual(resolve("linen"), "rgb(250, 240, 230)");
  });
  it("[test_computed_value] LINEN", () => {
    assert.strictEqual(resolve("LINEN"), "rgb(250, 240, 230)");
  });
  it("[test_computed_value] linen", () => {
    assert.strictEqual(resolve("linen"), "rgb(250, 240, 230)");
  });
  it("[test_computed_value] magenta", () => {
    assert.strictEqual(resolve("magenta"), "rgb(255, 0, 255)");
  });
  it("[test_computed_value] MAGENTA", () => {
    assert.strictEqual(resolve("MAGENTA"), "rgb(255, 0, 255)");
  });
  it("[test_computed_value] magenta", () => {
    assert.strictEqual(resolve("magenta"), "rgb(255, 0, 255)");
  });
  it("[test_computed_value] maroon", () => {
    assert.strictEqual(resolve("maroon"), "rgb(128, 0, 0)");
  });
  it("[test_computed_value] MAROON", () => {
    assert.strictEqual(resolve("MAROON"), "rgb(128, 0, 0)");
  });
  it("[test_computed_value] maroon", () => {
    assert.strictEqual(resolve("maroon"), "rgb(128, 0, 0)");
  });
  it("[test_computed_value] mediumaquamarine", () => {
    assert.strictEqual(resolve("mediumaquamarine"), "rgb(102, 205, 170)");
  });
  it("[test_computed_value] MEDIUMAQUAMARINE", () => {
    assert.strictEqual(resolve("MEDIUMAQUAMARINE"), "rgb(102, 205, 170)");
  });
  it("[test_computed_value] mediumaquamarine", () => {
    assert.strictEqual(resolve("mediumaquamarine"), "rgb(102, 205, 170)");
  });
  it("[test_computed_value] mediumblue", () => {
    assert.strictEqual(resolve("mediumblue"), "rgb(0, 0, 205)");
  });
  it("[test_computed_value] MEDIUMBLUE", () => {
    assert.strictEqual(resolve("MEDIUMBLUE"), "rgb(0, 0, 205)");
  });
  it("[test_computed_value] mediumblue", () => {
    assert.strictEqual(resolve("mediumblue"), "rgb(0, 0, 205)");
  });
  it("[test_computed_value] mediumorchid", () => {
    assert.strictEqual(resolve("mediumorchid"), "rgb(186, 85, 211)");
  });
  it("[test_computed_value] MEDIUMORCHID", () => {
    assert.strictEqual(resolve("MEDIUMORCHID"), "rgb(186, 85, 211)");
  });
  it("[test_computed_value] mediumorchid", () => {
    assert.strictEqual(resolve("mediumorchid"), "rgb(186, 85, 211)");
  });
  it("[test_computed_value] mediumpurple", () => {
    assert.strictEqual(resolve("mediumpurple"), "rgb(147, 112, 219)");
  });
  it("[test_computed_value] MEDIUMPURPLE", () => {
    assert.strictEqual(resolve("MEDIUMPURPLE"), "rgb(147, 112, 219)");
  });
  it("[test_computed_value] mediumpurple", () => {
    assert.strictEqual(resolve("mediumpurple"), "rgb(147, 112, 219)");
  });
  it("[test_computed_value] mediumseagreen", () => {
    assert.strictEqual(resolve("mediumseagreen"), "rgb(60, 179, 113)");
  });
  it("[test_computed_value] MEDIUMSEAGREEN", () => {
    assert.strictEqual(resolve("MEDIUMSEAGREEN"), "rgb(60, 179, 113)");
  });
  it("[test_computed_value] mediumseagreen", () => {
    assert.strictEqual(resolve("mediumseagreen"), "rgb(60, 179, 113)");
  });
  it("[test_computed_value] mediumslateblue", () => {
    assert.strictEqual(resolve("mediumslateblue"), "rgb(123, 104, 238)");
  });
  it("[test_computed_value] MEDIUMSLATEBLUE", () => {
    assert.strictEqual(resolve("MEDIUMSLATEBLUE"), "rgb(123, 104, 238)");
  });
  it("[test_computed_value] mediumslateblue", () => {
    assert.strictEqual(resolve("mediumslateblue"), "rgb(123, 104, 238)");
  });
  it("[test_computed_value] mediumspringgreen", () => {
    assert.strictEqual(resolve("mediumspringgreen"), "rgb(0, 250, 154)");
  });
  it("[test_computed_value] MEDIUMSPRINGGREEN", () => {
    assert.strictEqual(resolve("MEDIUMSPRINGGREEN"), "rgb(0, 250, 154)");
  });
  it("[test_computed_value] mediumspringgreen", () => {
    assert.strictEqual(resolve("mediumspringgreen"), "rgb(0, 250, 154)");
  });
  it("[test_computed_value] mediumturquoise", () => {
    assert.strictEqual(resolve("mediumturquoise"), "rgb(72, 209, 204)");
  });
  it("[test_computed_value] MEDIUMTURQUOISE", () => {
    assert.strictEqual(resolve("MEDIUMTURQUOISE"), "rgb(72, 209, 204)");
  });
  it("[test_computed_value] mediumturquoise", () => {
    assert.strictEqual(resolve("mediumturquoise"), "rgb(72, 209, 204)");
  });
  it("[test_computed_value] mediumvioletred", () => {
    assert.strictEqual(resolve("mediumvioletred"), "rgb(199, 21, 133)");
  });
  it("[test_computed_value] MEDIUMVIOLETRED", () => {
    assert.strictEqual(resolve("MEDIUMVIOLETRED"), "rgb(199, 21, 133)");
  });
  it("[test_computed_value] mediumvioletred", () => {
    assert.strictEqual(resolve("mediumvioletred"), "rgb(199, 21, 133)");
  });
  it("[test_computed_value] midnightblue", () => {
    assert.strictEqual(resolve("midnightblue"), "rgb(25, 25, 112)");
  });
  it("[test_computed_value] MIDNIGHTBLUE", () => {
    assert.strictEqual(resolve("MIDNIGHTBLUE"), "rgb(25, 25, 112)");
  });
  it("[test_computed_value] midnightblue", () => {
    assert.strictEqual(resolve("midnightblue"), "rgb(25, 25, 112)");
  });
  it("[test_computed_value] mintcream", () => {
    assert.strictEqual(resolve("mintcream"), "rgb(245, 255, 250)");
  });
  it("[test_computed_value] MINTCREAM", () => {
    assert.strictEqual(resolve("MINTCREAM"), "rgb(245, 255, 250)");
  });
  it("[test_computed_value] mintcream", () => {
    assert.strictEqual(resolve("mintcream"), "rgb(245, 255, 250)");
  });
  it("[test_computed_value] mistyrose", () => {
    assert.strictEqual(resolve("mistyrose"), "rgb(255, 228, 225)");
  });
  it("[test_computed_value] MISTYROSE", () => {
    assert.strictEqual(resolve("MISTYROSE"), "rgb(255, 228, 225)");
  });
  it("[test_computed_value] mistyrose", () => {
    assert.strictEqual(resolve("mistyrose"), "rgb(255, 228, 225)");
  });
  it("[test_computed_value] moccasin", () => {
    assert.strictEqual(resolve("moccasin"), "rgb(255, 228, 181)");
  });
  it("[test_computed_value] MOCCASIN", () => {
    assert.strictEqual(resolve("MOCCASIN"), "rgb(255, 228, 181)");
  });
  it("[test_computed_value] moccasin", () => {
    assert.strictEqual(resolve("moccasin"), "rgb(255, 228, 181)");
  });
  it("[test_computed_value] navajowhite", () => {
    assert.strictEqual(resolve("navajowhite"), "rgb(255, 222, 173)");
  });
  it("[test_computed_value] NAVAJOWHITE", () => {
    assert.strictEqual(resolve("NAVAJOWHITE"), "rgb(255, 222, 173)");
  });
  it("[test_computed_value] navajowhite", () => {
    assert.strictEqual(resolve("navajowhite"), "rgb(255, 222, 173)");
  });
  it("[test_computed_value] navy", () => {
    assert.strictEqual(resolve("navy"), "rgb(0, 0, 128)");
  });
  it("[test_computed_value] NAVY", () => {
    assert.strictEqual(resolve("NAVY"), "rgb(0, 0, 128)");
  });
  it("[test_computed_value] navy", () => {
    assert.strictEqual(resolve("navy"), "rgb(0, 0, 128)");
  });
  it("[test_computed_value] oldlace", () => {
    assert.strictEqual(resolve("oldlace"), "rgb(253, 245, 230)");
  });
  it("[test_computed_value] OLDLACE", () => {
    assert.strictEqual(resolve("OLDLACE"), "rgb(253, 245, 230)");
  });
  it("[test_computed_value] oldlace", () => {
    assert.strictEqual(resolve("oldlace"), "rgb(253, 245, 230)");
  });
  it("[test_computed_value] olive", () => {
    assert.strictEqual(resolve("olive"), "rgb(128, 128, 0)");
  });
  it("[test_computed_value] OLIVE", () => {
    assert.strictEqual(resolve("OLIVE"), "rgb(128, 128, 0)");
  });
  it("[test_computed_value] olive", () => {
    assert.strictEqual(resolve("olive"), "rgb(128, 128, 0)");
  });
  it("[test_computed_value] olivedrab", () => {
    assert.strictEqual(resolve("olivedrab"), "rgb(107, 142, 35)");
  });
  it("[test_computed_value] OLIVEDRAB", () => {
    assert.strictEqual(resolve("OLIVEDRAB"), "rgb(107, 142, 35)");
  });
  it("[test_computed_value] olivedrab", () => {
    assert.strictEqual(resolve("olivedrab"), "rgb(107, 142, 35)");
  });
  it("[test_computed_value] orange", () => {
    assert.strictEqual(resolve("orange"), "rgb(255, 165, 0)");
  });
  it("[test_computed_value] ORANGE", () => {
    assert.strictEqual(resolve("ORANGE"), "rgb(255, 165, 0)");
  });
  it("[test_computed_value] orange", () => {
    assert.strictEqual(resolve("orange"), "rgb(255, 165, 0)");
  });
  it("[test_computed_value] orangered", () => {
    assert.strictEqual(resolve("orangered"), "rgb(255, 69, 0)");
  });
  it("[test_computed_value] ORANGERED", () => {
    assert.strictEqual(resolve("ORANGERED"), "rgb(255, 69, 0)");
  });
  it("[test_computed_value] orangered", () => {
    assert.strictEqual(resolve("orangered"), "rgb(255, 69, 0)");
  });
  it("[test_computed_value] orchid", () => {
    assert.strictEqual(resolve("orchid"), "rgb(218, 112, 214)");
  });
  it("[test_computed_value] ORCHID", () => {
    assert.strictEqual(resolve("ORCHID"), "rgb(218, 112, 214)");
  });
  it("[test_computed_value] orchid", () => {
    assert.strictEqual(resolve("orchid"), "rgb(218, 112, 214)");
  });
  it("[test_computed_value] palegoldenrod", () => {
    assert.strictEqual(resolve("palegoldenrod"), "rgb(238, 232, 170)");
  });
  it("[test_computed_value] PALEGOLDENROD", () => {
    assert.strictEqual(resolve("PALEGOLDENROD"), "rgb(238, 232, 170)");
  });
  it("[test_computed_value] palegoldenrod", () => {
    assert.strictEqual(resolve("palegoldenrod"), "rgb(238, 232, 170)");
  });
  it("[test_computed_value] palegreen", () => {
    assert.strictEqual(resolve("palegreen"), "rgb(152, 251, 152)");
  });
  it("[test_computed_value] PALEGREEN", () => {
    assert.strictEqual(resolve("PALEGREEN"), "rgb(152, 251, 152)");
  });
  it("[test_computed_value] palegreen", () => {
    assert.strictEqual(resolve("palegreen"), "rgb(152, 251, 152)");
  });
  it("[test_computed_value] paleturquoise", () => {
    assert.strictEqual(resolve("paleturquoise"), "rgb(175, 238, 238)");
  });
  it("[test_computed_value] PALETURQUOISE", () => {
    assert.strictEqual(resolve("PALETURQUOISE"), "rgb(175, 238, 238)");
  });
  it("[test_computed_value] paleturquoise", () => {
    assert.strictEqual(resolve("paleturquoise"), "rgb(175, 238, 238)");
  });
  it("[test_computed_value] palevioletred", () => {
    assert.strictEqual(resolve("palevioletred"), "rgb(219, 112, 147)");
  });
  it("[test_computed_value] PALEVIOLETRED", () => {
    assert.strictEqual(resolve("PALEVIOLETRED"), "rgb(219, 112, 147)");
  });
  it("[test_computed_value] palevioletred", () => {
    assert.strictEqual(resolve("palevioletred"), "rgb(219, 112, 147)");
  });
  it("[test_computed_value] papayawhip", () => {
    assert.strictEqual(resolve("papayawhip"), "rgb(255, 239, 213)");
  });
  it("[test_computed_value] PAPAYAWHIP", () => {
    assert.strictEqual(resolve("PAPAYAWHIP"), "rgb(255, 239, 213)");
  });
  it("[test_computed_value] papayawhip", () => {
    assert.strictEqual(resolve("papayawhip"), "rgb(255, 239, 213)");
  });
  it("[test_computed_value] peachpuff", () => {
    assert.strictEqual(resolve("peachpuff"), "rgb(255, 218, 185)");
  });
  it("[test_computed_value] PEACHPUFF", () => {
    assert.strictEqual(resolve("PEACHPUFF"), "rgb(255, 218, 185)");
  });
  it("[test_computed_value] peachpuff", () => {
    assert.strictEqual(resolve("peachpuff"), "rgb(255, 218, 185)");
  });
  it("[test_computed_value] peru", () => {
    assert.strictEqual(resolve("peru"), "rgb(205, 133, 63)");
  });
  it("[test_computed_value] PERU", () => {
    assert.strictEqual(resolve("PERU"), "rgb(205, 133, 63)");
  });
  it("[test_computed_value] peru", () => {
    assert.strictEqual(resolve("peru"), "rgb(205, 133, 63)");
  });
  it("[test_computed_value] pink", () => {
    assert.strictEqual(resolve("pink"), "rgb(255, 192, 203)");
  });
  it("[test_computed_value] PINK", () => {
    assert.strictEqual(resolve("PINK"), "rgb(255, 192, 203)");
  });
  it("[test_computed_value] pink", () => {
    assert.strictEqual(resolve("pink"), "rgb(255, 192, 203)");
  });
  it("[test_computed_value] plum", () => {
    assert.strictEqual(resolve("plum"), "rgb(221, 160, 221)");
  });
  it("[test_computed_value] PLUM", () => {
    assert.strictEqual(resolve("PLUM"), "rgb(221, 160, 221)");
  });
  it("[test_computed_value] plum", () => {
    assert.strictEqual(resolve("plum"), "rgb(221, 160, 221)");
  });
  it("[test_computed_value] powderblue", () => {
    assert.strictEqual(resolve("powderblue"), "rgb(176, 224, 230)");
  });
  it("[test_computed_value] POWDERBLUE", () => {
    assert.strictEqual(resolve("POWDERBLUE"), "rgb(176, 224, 230)");
  });
  it("[test_computed_value] powderblue", () => {
    assert.strictEqual(resolve("powderblue"), "rgb(176, 224, 230)");
  });
  it("[test_computed_value] purple", () => {
    assert.strictEqual(resolve("purple"), "rgb(128, 0, 128)");
  });
  it("[test_computed_value] PURPLE", () => {
    assert.strictEqual(resolve("PURPLE"), "rgb(128, 0, 128)");
  });
  it("[test_computed_value] purple", () => {
    assert.strictEqual(resolve("purple"), "rgb(128, 0, 128)");
  });
  it("[test_computed_value] red", () => {
    assert.strictEqual(resolve("red"), "rgb(255, 0, 0)");
  });
  it("[test_computed_value] RED", () => {
    assert.strictEqual(resolve("RED"), "rgb(255, 0, 0)");
  });
  it("[test_computed_value] red", () => {
    assert.strictEqual(resolve("red"), "rgb(255, 0, 0)");
  });
  it("[test_computed_value] rosybrown", () => {
    assert.strictEqual(resolve("rosybrown"), "rgb(188, 143, 143)");
  });
  it("[test_computed_value] ROSYBROWN", () => {
    assert.strictEqual(resolve("ROSYBROWN"), "rgb(188, 143, 143)");
  });
  it("[test_computed_value] rosybrown", () => {
    assert.strictEqual(resolve("rosybrown"), "rgb(188, 143, 143)");
  });
  it("[test_computed_value] royalblue", () => {
    assert.strictEqual(resolve("royalblue"), "rgb(65, 105, 225)");
  });
  it("[test_computed_value] ROYALBLUE", () => {
    assert.strictEqual(resolve("ROYALBLUE"), "rgb(65, 105, 225)");
  });
  it("[test_computed_value] royalblue", () => {
    assert.strictEqual(resolve("royalblue"), "rgb(65, 105, 225)");
  });
  it("[test_computed_value] saddlebrown", () => {
    assert.strictEqual(resolve("saddlebrown"), "rgb(139, 69, 19)");
  });
  it("[test_computed_value] SADDLEBROWN", () => {
    assert.strictEqual(resolve("SADDLEBROWN"), "rgb(139, 69, 19)");
  });
  it("[test_computed_value] saddlebrown", () => {
    assert.strictEqual(resolve("saddlebrown"), "rgb(139, 69, 19)");
  });
  it("[test_computed_value] salmon", () => {
    assert.strictEqual(resolve("salmon"), "rgb(250, 128, 114)");
  });
  it("[test_computed_value] SALMON", () => {
    assert.strictEqual(resolve("SALMON"), "rgb(250, 128, 114)");
  });
  it("[test_computed_value] salmon", () => {
    assert.strictEqual(resolve("salmon"), "rgb(250, 128, 114)");
  });
  it("[test_computed_value] sandybrown", () => {
    assert.strictEqual(resolve("sandybrown"), "rgb(244, 164, 96)");
  });
  it("[test_computed_value] SANDYBROWN", () => {
    assert.strictEqual(resolve("SANDYBROWN"), "rgb(244, 164, 96)");
  });
  it("[test_computed_value] sandybrown", () => {
    assert.strictEqual(resolve("sandybrown"), "rgb(244, 164, 96)");
  });
  it("[test_computed_value] seagreen", () => {
    assert.strictEqual(resolve("seagreen"), "rgb(46, 139, 87)");
  });
  it("[test_computed_value] SEAGREEN", () => {
    assert.strictEqual(resolve("SEAGREEN"), "rgb(46, 139, 87)");
  });
  it("[test_computed_value] seagreen", () => {
    assert.strictEqual(resolve("seagreen"), "rgb(46, 139, 87)");
  });
  it("[test_computed_value] seashell", () => {
    assert.strictEqual(resolve("seashell"), "rgb(255, 245, 238)");
  });
  it("[test_computed_value] SEASHELL", () => {
    assert.strictEqual(resolve("SEASHELL"), "rgb(255, 245, 238)");
  });
  it("[test_computed_value] seashell", () => {
    assert.strictEqual(resolve("seashell"), "rgb(255, 245, 238)");
  });
  it("[test_computed_value] sienna", () => {
    assert.strictEqual(resolve("sienna"), "rgb(160, 82, 45)");
  });
  it("[test_computed_value] SIENNA", () => {
    assert.strictEqual(resolve("SIENNA"), "rgb(160, 82, 45)");
  });
  it("[test_computed_value] sienna", () => {
    assert.strictEqual(resolve("sienna"), "rgb(160, 82, 45)");
  });
  it("[test_computed_value] silver", () => {
    assert.strictEqual(resolve("silver"), "rgb(192, 192, 192)");
  });
  it("[test_computed_value] SILVER", () => {
    assert.strictEqual(resolve("SILVER"), "rgb(192, 192, 192)");
  });
  it("[test_computed_value] silver", () => {
    assert.strictEqual(resolve("silver"), "rgb(192, 192, 192)");
  });
  it("[test_computed_value] skyblue", () => {
    assert.strictEqual(resolve("skyblue"), "rgb(135, 206, 235)");
  });
  it("[test_computed_value] SKYBLUE", () => {
    assert.strictEqual(resolve("SKYBLUE"), "rgb(135, 206, 235)");
  });
  it("[test_computed_value] skyblue", () => {
    assert.strictEqual(resolve("skyblue"), "rgb(135, 206, 235)");
  });
  it("[test_computed_value] slateblue", () => {
    assert.strictEqual(resolve("slateblue"), "rgb(106, 90, 205)");
  });
  it("[test_computed_value] SLATEBLUE", () => {
    assert.strictEqual(resolve("SLATEBLUE"), "rgb(106, 90, 205)");
  });
  it("[test_computed_value] slateblue", () => {
    assert.strictEqual(resolve("slateblue"), "rgb(106, 90, 205)");
  });
  it("[test_computed_value] slategray", () => {
    assert.strictEqual(resolve("slategray"), "rgb(112, 128, 144)");
  });
  it("[test_computed_value] SLATEGRAY", () => {
    assert.strictEqual(resolve("SLATEGRAY"), "rgb(112, 128, 144)");
  });
  it("[test_computed_value] slategray", () => {
    assert.strictEqual(resolve("slategray"), "rgb(112, 128, 144)");
  });
  it("[test_computed_value] slategrey", () => {
    assert.strictEqual(resolve("slategrey"), "rgb(112, 128, 144)");
  });
  it("[test_computed_value] SLATEGREY", () => {
    assert.strictEqual(resolve("SLATEGREY"), "rgb(112, 128, 144)");
  });
  it("[test_computed_value] slategrey", () => {
    assert.strictEqual(resolve("slategrey"), "rgb(112, 128, 144)");
  });
  it("[test_computed_value] snow", () => {
    assert.strictEqual(resolve("snow"), "rgb(255, 250, 250)");
  });
  it("[test_computed_value] SNOW", () => {
    assert.strictEqual(resolve("SNOW"), "rgb(255, 250, 250)");
  });
  it("[test_computed_value] snow", () => {
    assert.strictEqual(resolve("snow"), "rgb(255, 250, 250)");
  });
  it("[test_computed_value] springgreen", () => {
    assert.strictEqual(resolve("springgreen"), "rgb(0, 255, 127)");
  });
  it("[test_computed_value] SPRINGGREEN", () => {
    assert.strictEqual(resolve("SPRINGGREEN"), "rgb(0, 255, 127)");
  });
  it("[test_computed_value] springgreen", () => {
    assert.strictEqual(resolve("springgreen"), "rgb(0, 255, 127)");
  });
  it("[test_computed_value] steelblue", () => {
    assert.strictEqual(resolve("steelblue"), "rgb(70, 130, 180)");
  });
  it("[test_computed_value] STEELBLUE", () => {
    assert.strictEqual(resolve("STEELBLUE"), "rgb(70, 130, 180)");
  });
  it("[test_computed_value] steelblue", () => {
    assert.strictEqual(resolve("steelblue"), "rgb(70, 130, 180)");
  });
  it("[test_computed_value] tan", () => {
    assert.strictEqual(resolve("tan"), "rgb(210, 180, 140)");
  });
  it("[test_computed_value] TAN", () => {
    assert.strictEqual(resolve("TAN"), "rgb(210, 180, 140)");
  });
  it("[test_computed_value] tan", () => {
    assert.strictEqual(resolve("tan"), "rgb(210, 180, 140)");
  });
  it("[test_computed_value] teal", () => {
    assert.strictEqual(resolve("teal"), "rgb(0, 128, 128)");
  });
  it("[test_computed_value] TEAL", () => {
    assert.strictEqual(resolve("TEAL"), "rgb(0, 128, 128)");
  });
  it("[test_computed_value] teal", () => {
    assert.strictEqual(resolve("teal"), "rgb(0, 128, 128)");
  });
  it("[test_computed_value] thistle", () => {
    assert.strictEqual(resolve("thistle"), "rgb(216, 191, 216)");
  });
  it("[test_computed_value] THISTLE", () => {
    assert.strictEqual(resolve("THISTLE"), "rgb(216, 191, 216)");
  });
  it("[test_computed_value] thistle", () => {
    assert.strictEqual(resolve("thistle"), "rgb(216, 191, 216)");
  });
  it("[test_computed_value] tomato", () => {
    assert.strictEqual(resolve("tomato"), "rgb(255, 99, 71)");
  });
  it("[test_computed_value] TOMATO", () => {
    assert.strictEqual(resolve("TOMATO"), "rgb(255, 99, 71)");
  });
  it("[test_computed_value] tomato", () => {
    assert.strictEqual(resolve("tomato"), "rgb(255, 99, 71)");
  });
  it("[test_computed_value] turquoise", () => {
    assert.strictEqual(resolve("turquoise"), "rgb(64, 224, 208)");
  });
  it("[test_computed_value] TURQUOISE", () => {
    assert.strictEqual(resolve("TURQUOISE"), "rgb(64, 224, 208)");
  });
  it("[test_computed_value] turquoise", () => {
    assert.strictEqual(resolve("turquoise"), "rgb(64, 224, 208)");
  });
  it("[test_computed_value] violet", () => {
    assert.strictEqual(resolve("violet"), "rgb(238, 130, 238)");
  });
  it("[test_computed_value] VIOLET", () => {
    assert.strictEqual(resolve("VIOLET"), "rgb(238, 130, 238)");
  });
  it("[test_computed_value] violet", () => {
    assert.strictEqual(resolve("violet"), "rgb(238, 130, 238)");
  });
  it("[test_computed_value] wheat", () => {
    assert.strictEqual(resolve("wheat"), "rgb(245, 222, 179)");
  });
  it("[test_computed_value] WHEAT", () => {
    assert.strictEqual(resolve("WHEAT"), "rgb(245, 222, 179)");
  });
  it("[test_computed_value] wheat", () => {
    assert.strictEqual(resolve("wheat"), "rgb(245, 222, 179)");
  });
  it("[test_computed_value] white", () => {
    assert.strictEqual(resolve("white"), "rgb(255, 255, 255)");
  });
  it("[test_computed_value] WHITE", () => {
    assert.strictEqual(resolve("WHITE"), "rgb(255, 255, 255)");
  });
  it("[test_computed_value] white", () => {
    assert.strictEqual(resolve("white"), "rgb(255, 255, 255)");
  });
  it("[test_computed_value] whitesmoke", () => {
    assert.strictEqual(resolve("whitesmoke"), "rgb(245, 245, 245)");
  });
  it("[test_computed_value] WHITESMOKE", () => {
    assert.strictEqual(resolve("WHITESMOKE"), "rgb(245, 245, 245)");
  });
  it("[test_computed_value] whitesmoke", () => {
    assert.strictEqual(resolve("whitesmoke"), "rgb(245, 245, 245)");
  });
  it("[test_computed_value] yellow", () => {
    assert.strictEqual(resolve("yellow"), "rgb(255, 255, 0)");
  });
  it("[test_computed_value] YELLOW", () => {
    assert.strictEqual(resolve("YELLOW"), "rgb(255, 255, 0)");
  });
  it("[test_computed_value] yellow", () => {
    assert.strictEqual(resolve("yellow"), "rgb(255, 255, 0)");
  });
  it("[test_computed_value] yellowgreen", () => {
    assert.strictEqual(resolve("yellowgreen"), "rgb(154, 205, 50)");
  });
  it("[test_computed_value] YELLOWGREEN", () => {
    assert.strictEqual(resolve("YELLOWGREEN"), "rgb(154, 205, 50)");
  });
  it("[test_computed_value] yellowgreen", () => {
    assert.strictEqual(resolve("yellowgreen"), "rgb(154, 205, 50)");
  });
});
