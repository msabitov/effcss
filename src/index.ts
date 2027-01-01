declare global {
    namespace EffCSS {
        type XY = 'X' | 'Y' | '';
        type VS = 'Bottom' | 'Top';
        type HS = 'Left' | 'Right';
        type Rect = VS | HS;
        type LD = 'Block' | 'Inline';
        type LS = 'Start' | 'End';
        type LSO = '' | LS;
        type LP = `${LD}${LSO}`;
        type CSide = `${VS}${HS}` | `${LS}${LS}`;
        type Side = '' | Rect | LP;
        type A = 'Anchor';
        type B = 'Behavior';
        type C = 'Color';
        type D = 'Direction';
        type L = 'Align';
        type S = 'Style';
        type P = 'Position';
        type O = 'Opacity';
        type G = 'Origin';
        type W = 'Width';
        type H = 'Height';
        type N = 'Name';
        type V = 'Visibility';
        type CSW = C | S | W;
        type TP = 'Delay' | 'Duration' | 'TimingFunction';
        type SB = W | H | `${LD}Size`;
        type CIS = 'Content' | 'Items' | 'Self';
        type ABI = 'After' | 'Before' | 'Inside';
        type SSRO = 'Source' | 'Slice' | 'Repeat' | 'Outset';
        type PK =
            | `accent${C}`
            | `align${CIS}`
            | 'alignmentBaseline'
            | 'all'
            | `anchor${N | 'Scope'}`
            | `animation${'' | TP | 'Composition' | D | 'FillMode' | 'IteractionCount' | N | 'PlayState' | `Range${LSO}` | 'Timeline' | ''}`
            | 'appearance'
            | 'aspectRatio'
            | 'backdropFilter'
            | `backface${V}`
            | `background${'Clip' | C | 'Image' | G | `${P}${XY}` | `Repeat${XY}` | 'size' | ''}`
            | `baseline${'Shift' | 'Source'}`
            | 'blockSize'
            | `border${`${CSide}Radius` | `${Side}${CSW | ''}` | 'Collapse' | 'Spacing' | `Image${SSRO | W | ''}`}`
            | 'bottom'
            | `box${L | 'DecorationBreak' | D | 'FlexGroup' | 'Flex' | 'Lines' | 'OrdinalGroup' | 'Orient' | 'Pack' | 'Shadow' | 'Sizing'}`
            | `break${ABI}`
            | 'captionSide'
            | `caret${'Animation' | C | 'Shape' | ''}`
            | `clip${'Path' | 'Rule' | ''}`
            | 'clear'
            | `color${`Interpolation${'Filters' | ''}` | 'Scheme' | ''}`
            | `column${'s' | 'Wrap' | 'Count' | 'Fill' | 'Gap' | H | W | 'Span' | `Rule${CSW | ''}`}`
            | `contain${'' | `Intrinsic${SB | 'Size'}`}`
            | `container${'' | N | 'Type'}`
            | `content${'' | V}`
            | `corner${`${LD}${LS}` | CSide | Rect | ''}Shape`
            | `counter${'Increment' | 'Reset' | 'Set'}`
            | 'cursor'
            | 'cx'
            | 'cy'
            | 'd'
            | 'direction'
            | 'display'
            | 'dominantBaseline'
            | 'dynamicRangeLimit'
            | 'emptyCells'
            | 'fieldSizing'
            | `fill${'' | 'Rule' | O}`
            | 'filter'
            | `flex${'' | 'Wrap' | 'Shrink' | 'Grow' | 'Flow' | D | 'Basis'}`
            | 'float'
            | `flood${C | O}`
            | `font${'' | 'Family' | 'FeatureSettings' | 'Kerning' | 'LanguageOverride' | 'OpticalSizing' | 'Palette' | `Size${'' | 'Adjust'}` | 'Smooth' | 'Stretch' | S | `Synthesis${'' | 'Weight' | S | 'SmallCaps' | P}` | `Variant${'' | P | 'Numeric' | 'Ligatures' | 'Emoji' | 'EastAsian' | 'Caps' | 'Alternates'}` | W | 'Weight' | 'VariationSettings'}`
            | 'forcedColorAdjust'
            | 'gap'
            | `grid${'' | 'Area' | `Auto${'Columns' | 'Flow' | 'Rows'}` | `Template${'' | 'Rows' | 'Columns' | 'Areas'}` | `${'Row' | 'Column'}${LSO}`}`
            | 'hangingPunctuation'
            | 'height'
            | `hyphenate${'Character' | 'LimitChars'}`
            | 'hyphens'
            | `image${'Resolution' | 'Rendering' | 'Orientation'}`
            | 'initialLetter'
            | 'inlineSize'
            | `inset${'' | LP}`
            | 'interactivity'
            | `interestDelay${LSO}`
            | 'interpolateSize'
            | 'isolation'
            | `justify${CIS}`
            | 'left'
            | 'letterSpacing'
            | 'lightingColor'
            | `line${`${H}${'' | 'Step'}` | 'Clamp' | 'Break'}`
            | `listStyle${'' | 'Type' | P | 'Image'}`
            | `margin${'' | 'Trim' | Rect | LP}`
            | `marker${LSO | 'Mid'}`
            | `mask${'' | `Border${'' | W | SSRO | 'Mode'}` | 'Type' | 'Size' | 'Repeat' | P | G | 'Mode' | 'Image' | 'Composite' | 'Clip'}`
            | `math${S | 'Shift' | 'Depth'}`
            | `${'min' | 'max'}${SB}`
            | 'mixBlendMode'
            | `object${'ViewBox' | P | 'Fit'}`
            | `offset${'' | 'Rotate' | P | 'Path' | 'Distance' | A}`
            | 'opacity'
            | 'order'
            | 'orphans'
            | `outline${'' | CSW | 'Offset'}`
            | `overflow${'' | XY | LD | 'Wrap' | A | 'ClipMargin'}`
            | 'overlay'
            | `overscroll${`Behavior${'' | XY | LD}`}`
            | `padding${'' | Rect | LP}`
            | `page${'' | `Break${ABI}`}`
            | 'paintOrder'
            | 'pathLength'
            | `perspective${'' | G}`
            | `place${CIS}`
            | 'pointerEvents'
            | `position${'' | A | 'Area' | V | `Try${'' | 'Order' | 'Fallbacks'}`}`
            | 'printColorAdjust'
            | 'quotes'
            | 'r'
            | `reading${'Flow' | 'Order'}`
            | 'resize'
            | 'right'
            | 'rotate'
            | 'rowGap'
            | `ruby${P | 'Overhang' | L}`
            | 'rx'
            | 'ry'
            | 'scale'
            | `scroll${`bar${C | 'Gutter' | W}` | 'InitialTarget' | B | 'MarkerGroup' | `${'Padding' | 'Margin'}${'' | Rect | LP}` | `Snap${L | 'Stop' | 'Type'}` | 'TargetGroup' | `Timeline${'' | N | 'Axis'}`}`
            | `shape${'ImageThreshold' | 'Margin' | 'Outside' | 'Rendering'}`
            | 'speakAs'
            | `stop${C | O}`
            | `stroke${'' | W | O | 'Miterlimit' | 'Linejoin' | 'Linecap' | 'Dashoffset' | 'Dasharray'}`
            | 'tabSize'
            | 'tableLayout'
            | `text${`Wrap${'' | S | 'Mode'}` | `Underline${'Offset' | P}` | 'Transform' | 'SpacingTrim' | 'SizeAdjust' | 'Shadow' | 'Rendering' | 'Overflow' | 'Orientation' | 'Justify' | 'Indent' | `Emphasis${'' | P | S | C}` | `Decoration${'' | 'Thickness' | S | `Skip${'' | 'Ink'}` | 'Line' | 'Inset' | C}` | 'CombineUpright' | `Box${'' | 'Trim' | 'Edge'}` | 'Autospace' | A | `Align${'' | 'Last'}`}`
            | 'timelineScope'
            | 'top'
            | 'touchAction'
            | `transform${'' | S | G | 'Box'}`
            | `transition${'' | TP | 'Property' | B}`
            | 'translate'
            | 'unicodeBidi'
            | `user${'Select' | 'Modify'}`
            | 'vectorEffect'
            | 'verticalAlign'
            | `viewTimeline${'' | N | 'Inset' | 'Axis'}`
            | `viewTransition${'Class' | N}`
            | 'visibility'
            | `whiteSpace${'' | 'Collapse'}`
            | 'widows'
            | 'width'
            | 'willChange'
            | `word${'Break' | 'Spacing'}`
            | 'writingMode'
            | 'x'
            | 'y'
            | 'zIndex'
            | 'zoom';
        type PV = string | number | undefined | string[];
        /**
         * CSS properties
         */
        interface Properties {}
        /**
         * Style rule
         */
        interface Rule extends Partial<Record<PK, PV>>, Properties {
            [key: string]: Rule | PV;
        }
        /**
         * Complex styles
         */
        type Styles = {
            [key: string]: Rule | Rule[] | '';
        };
    }
}
type Primitive = string | number | boolean;
type ToPrimitive = { [key in typeof Symbol.toPrimitive]: () => string };
type StringResolver = string & (() => string) & ToPrimitive;
type SelectorResolver = string & ((...modifiers: string[]) => string) & ToPrimitive;
type EffCSSStyleSheet = {
    disabled: boolean;
    cssRules: Iterable<{ cssText: string }> & { length: number } & { [index: number]: { cssText: string } };
    insertRule(rule: string, index: number): number;
    deleteRule(index: number): void;
    ownerNode: CSSStyleSheet['ownerNode'];
};
type GetProvider = () => StyleProvider;
type Settings = {
    /**
     * Unique context key
     * @description
     * Must start with a letter
     */
    key: string;
};
type Rule = EffCSS.Rule | (() => EffCSS.Rule);
type Selector = (rule: Rule) => SelectorResolver;
// layers
type LayersResolvers<T extends string> = Record<NoInfer<T>, StringResolver>;
// font
type FontConfig = {
    /**
     * References to font resources
     */
    src: string;
    /**
     * Font-display
     */
    display?: string;
    /**
     * Font-stretch
     */
    stretch?: string;
    /**
     * Font-style
     */
    style?: string;
    /**
     * Font-weight
     */
    weight?: string | number;
    /**
     * Font-variant
     */
    variant?: string;
    /**
     * Font-feature-settings
     */
    featureSettings?: string;
    /**
     * Font-variation-settings
     */
    variationSettings?: string;
    /**
     * Unicode-range
     */
    unicodeRange?: string;
    /**
     * Size-adjust
     */
    sizeAdjust?: string;
};
type FontResolver = string & ((...fallbacks: any[]) => string) & ToPrimitive;
// container
type ContainerType = '' | 'normal' | `${'inline-size' | 'size'}${'' | ' scroll-state'}` | 'anchored' | 'scroll-state';
// variable
type VariableDescription = {
    syntax?: string;
    inherits?: boolean;
    initialValue?: Primitive | null;
};
type VariableConfig = Primitive | VariableDescription;
type VariableResolver<T = any> = string &
    ((fallback?: any) => string) &
    ToPrimitive & {
        /**
         * Set next variable value
         * @param nextValue - value or value update function
         */
        set(nextValue: T | ((prev: T) => T)): void;
        /**
         * Get current variable value
         */
        get(): T;
    };
// theme
type ThemeVars<T extends Record<string, VariableConfig>> = {
    [key in keyof T]: VariableResolver;
};
// breakpoints
type BreakpointValue = number | string;
type BreakpointsConfig = Record<string, BreakpointValue>;
type BreakpointsResult<T extends BreakpointsConfig> = { [K in keyof T]: string };
type MediaProperty = 'width' | 'height';
type MediaUpOptions = { syntax?: 'range' | 'min'; property?: MediaProperty };
type MediaDownOptions = { syntax?: 'range' | 'max'; property?: MediaProperty };
type SizeConditions = Record<MediaProperty, Record<string, string>>;
type MediaQueries = Record<MediaProperty, Record<string, (val: string) => string>>;
type MediaUp = <T extends BreakpointsConfig>(config: T, options?: MediaUpOptions) => BreakpointsResult<T>;
type MediaDown = <T extends BreakpointsConfig>(config: T, options?: MediaDownOptions) => BreakpointsResult<T>;
type ContainerResolver = StringResolver & {
    /**
     * Create mobile-first container queries
     * @param value - breakpoint value
     * @param options - breakpoint options
     */
    up(value: BreakpointValue, options?: MediaUpOptions): string;
    /**
     * Create desktop-first container queries
     * @param value - breakpoint value
     * @param options - breakpoint options
     */
    down(value: BreakpointValue, options?: MediaDownOptions): string;
};
// public types

/**
 * Create id
 * @param rule - rule content or content resolver function
 * @returns Unique id token resolver
 */
export type Id = Selector;
/**
 * Create classname
 * @param rule - rule content or content resolver function
 * @returns Unique classname token resolver
 */
export type ClassName = Selector;
/**
 * Create variable (custom property)
 * @param description - variable config or value
 * @returns Unique variable token resolver
 */
export type Variable = <T extends VariableConfig = VariableConfig>(
    description?: T
) => VariableResolver<T extends string ? string : T>;
/**
 * Create animation (@keyframes)
 * @param description - keyframes config or config resolver function
 * @returns Unique keyframes token resolver
 */
export type Animation = <T extends Record<string, object>>(description: T | (() => T)) => StringResolver;
/**
 * Create container (@container)
 * @param type - container type
 * @returns Unique container token resolver
 */
export type Container = (type?: ContainerType) => ContainerResolver;
/**
 * Create font (@font-face)
 * @param descriptors - font config
 * @returns Unique font-family token resolver
 */
export type Font = (descriptors: FontConfig) => FontResolver;
/**
 * Create layers (@layer)
 * @param description - layer names in order of priority
 * @returns Object of layer token resolvers
 */
export type Layers = <T extends string>(description: T[]) => LayersResolvers<T>;
/**
 * Create arbitrary styles
 * @param content - styles object
 * @returns Styles activation function
 */
export type Style = (content: EffCSS.Styles | (() => EffCSS.Styles)) => StringResolver;
/**
 * Create theme
 * @param config - theme variables and presets
 * @returns Theme controller with `vars`, `list`, `get` and `set` methods
 */
export type Theme = <
    TVars extends Record<string, VariableConfig>,
    TOptions extends Record<string, Record<keyof TVars, Primitive>>
>(config: {
    vars: TVars;
    options: TOptions;
    initial?: keyof TOptions;
}) => {
    /**
     * Theme variables
     */
    vars: ThemeVars<TVars>;
    /**
     * Theme options list
     */
    list: (keyof TOptions)[];
    /**
     * Get current theme name
     */
    get(): keyof TOptions | undefined;
    /**
     * Set next theme name
     */
    set(name: keyof TOptions): boolean;
};
/**
 * Isolated style generation context
 * @description
 * Owns unique key, counters and stylesheets
 */
export type Context = {
    // at-rules

    /**
     * Create variable (custom property)
     * @param description - variable config or value
     * @returns Unique variable token resolver
     */
    variable: Variable;
    /**
     * Create animation (@keyframes)
     * @param description - keyframes config or config resolver function
     * @returns Unique keyframes token resolver
     */
    animation: Animation;
    /**
     * Create container (@container)
     * @param type - container type
     * @returns Unique container token resolver
     */
    container: Container;
    /**
     * Create font (@font-face)
     * @param descriptors - font config
     * @returns Unique font-family token resolver
     */
    font: Font;
    /**
     * Create layers (@layer)
     * @param config - layer names in order of priority
     * @returns Object of layer token resolvers
     */
    layers: Layers;

    // selectors

    /**
     * Create id
     * @param rule - rule content or content resolver function
     * @returns Unique id token resolver
     */
    id: Id;
    /**
     * Create classname
     * @param rule - rule content or content resolver function
     * @returns Unique classname token resolver
     */
    className: ClassName;

    // complex styles

    /**
     * Create arbitrary styles
     * @param content - styles object
     * @returns Styles activation function
     */
    style: Style;
    /**
     * Create theme
     * @param config - theme variables and presets
     * @returns Theme controller with `vars`, `list`, `get` and `set` methods
     */
    theme: Theme;

    // advanced utils

    /**
     * Serialize all generated styles into `<style>` tags string
     */
    serialize: () => string;
    /**
     * Get the actual config of the context
     */
    getConfig: () => Settings;
    /**
     * Permanently destroy the context
     */
    dispose: () => void;
    /**
     * Clear all styles and reset counters
     */
    clear: () => void;
    /**
     * Dispose logic for the `using`/`Symbol.dispose`
     */
    [Symbol.dispose]: () => void;
    /**
     * Implicitly serialize styles
     */
    [Symbol.toPrimitive]: () => string;
};

// constants
const T_LAYER = 0;
const T_FONT = 1;
const T_VARIABLE = 2;
const T_ANIMATION = 3;
const T_CONTAINER = 4;
const T_ID = 5;
const T_CLASS = 6;
const T_CUSTOM = 7;
const TOKEN_GUARD = /_[0-7]-[0-9a-z]+/;
const SELECTOR_PREFIX: Record<string, string> = {
    [T_ID]: '#',
    [T_CLASS]: '.'
};
const LIBRARY = 'effcss';
const DEFAULT_KEY = 'f';
const SEMICOLON = ';';
const DASH = '-';
const DATA_ = 'data-';
const PREFIX = DATA_ + LIBRARY + DASH;
const KEY_ATTR = PREFIX + 'key';
const COUNT_ATTR = PREFIX + 'count';
const CSS_RULES = 'cssRules';
const AT_LAYER_ = '@layer ';
const LENGTH = 'length';
const TRANSFORM = 'transform';
const PERCENTAGE = 'percentage';
const NUMBER = 'number';
const WIDTH = 'width';
const HEIGHT = 'height';
const RANGE = 'range';
const DEF_COUNTERS = {
    [T_LAYER]: 0,
    [T_FONT]: 0,
    [T_VARIABLE]: 0,
    [T_ANIMATION]: 0,
    [T_CONTAINER]: 0,
    [T_ID]: 0,
    [T_CLASS]: 0,
    [T_CUSTOM]: 0
} as Record<number, number>;
/**
 * Short syntax names for custom properties
 */
const SHORT_SYNTAX = [
    'angle',
    'color',
    'custom-ident',
    'image',
    'integer',
    LENGTH,
    LENGTH + DASH + PERCENTAGE,
    NUMBER,
    PERCENTAGE,
    'resolution',
    'string',
    'time',
    TRANSFORM + '-function',
    TRANSFORM + '-list',
    'url'
];
// derived value and utils
const isObject = (val: any) => val !== null && typeof val === 'object';
// escape a context key so it can be embedded into a RegExp source
const escapeRe = (str: string) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const makeReplacers = (key: string) => new RegExp(`${escapeRe(key)}_(${T_ID}|${T_CLASS})-`, 'g');
const kebabCache = new Map<string, string>();
const kebabCase = (str: string): string => {
    let k = kebabCache.get(str);
    if (!k) {
        k = str.replace(/[A-Z]/g, (v) => DASH + v.toLowerCase());
        kebabCache.set(str, k);
    }
    return k;
};
const propVal = (prop: string, val: any) => `${kebabCase(prop)}:${'' + val};`;
const toRadix = (num: number) => num.toString(36);
const toLength = (value: BreakpointValue) => (typeof value === 'number' ? value + 'px' : value);
const eachEntry = (obj: object, cb: (key: string, val: any) => any) =>
    Object.entries(obj).forEach(([key, val]) => cb(key, val));
const prepareInitialValue = (arg: any) => (arg !== null && arg !== undefined ? `initial-value:${arg};` : '');
const collectStyles = (key: string, value: unknown, out: string[]): void => {
    const resKey = '' + key;
    if (value === null || value === undefined) return;
    if (Array.isArray(value)) {
        for (let i = 0; i < value.length; i++) collectStyles(resKey, value[i], out);
        return;
    }
    if (isObject(value)) {
        out.push(resKey, '{');
        eachEntry(value, (key, val) => collectStyles(key, val, out));
        out.push('}');
        return;
    }
    if (value === '') {
        out.push(resKey, SEMICOLON);
        return;
    }
    out.push(propVal(resKey, value));
};
const parseStyles = (styles: object = {}): string => {
    const out: string[] = [];
    eachEntry(styles, (key, val) => collectStyles(key, val, out));
    return out.join('');
};
// top-level style may create several rules
const parseTopStyle = (styles: object = {}): string[] => {
    const rules: string[] = [];
    eachEntry(styles, (key, val) => {
        // an array of objects at the top level yields several rules with the same key
        if (Array.isArray(val) && val.some((v) => isObject(v))) {
            for (const v of val) {
                const out: string[] = [];
                collectStyles(key, v, out);
                rules.push(out.join(''));
            }
            return;
        }
        const out: string[] = [];
        collectStyles(key, val, out);
        rules.push(out.join(''));
    });
    return rules;
};
const shortSyntax = (syntax: string): string =>
    syntax === '*'
        ? '"*"'
        : SHORT_SYNTAX.includes(syntax)
          ? `"<${syntax}>"`
          : !syntax.startsWith('"')
            ? `"${syntax}"`
            : syntax;
const replaceRule = (stylesheet: EffCSSStyleSheet, index: number, rule: string): string => {
    stylesheet.deleteRule(index);
    stylesheet.insertRule(rule, index);
    return rule;
};
/**
 * Check CSS for side effects at the module level
 * @param cssContent - serialized css content to inspect
 * @param kind - kind of the inspected content
 */
const checkForSideEffects = (cssContent: string, kind: string): TypeError | null => {
    const checkResult = cssContent.match(TOKEN_GUARD);
    return checkResult
        ? new TypeError(
              `${LIBRARY}: The ${kind} contains a token (${checkResult[0]}) ` +
                  `and, consequently, triggers side effects at the module level. ` +
                  `Use the function form to keep styles lazy.`
          )
        : null;
};
const minSize = (property: string) => `min-${property}:`;
const maxSize = (property: string) => `max-${property}:`;
const sizeUp = (property: string) => property + ' >';
const sizeDown = (property: string) => property + ' <';
const upConditions: SizeConditions = {
    [WIDTH]: { [RANGE]: sizeUp(WIDTH), min: minSize(WIDTH) },
    [HEIGHT]: { [RANGE]: sizeUp(HEIGHT), min: minSize(HEIGHT) }
};
const downConditions: SizeConditions = {
    [WIDTH]: { [RANGE]: sizeDown(WIDTH), max: maxSize(WIDTH) },
    [HEIGHT]: { [RANGE]: sizeDown(HEIGHT), max: maxSize(HEIGHT) }
};
const mediaQuery = (condition: string) => (val: string) => `@media (${condition} ${val})`;
const toMediaQuery = (conditions: SizeConditions): MediaQueries =>
    Object.entries(conditions).reduce((queries, [property, syntaxes]) => {
        queries[property as MediaProperty] = Object.entries(syntaxes).reduce(
            (templates, [syntax, condition]) => {
                templates[syntax] = mediaQuery(condition);
                return templates;
            },
            {} as Record<string, (val: string) => string>
        );
        return queries;
    }, {} as MediaQueries);
const mediaUpQuery = toMediaQuery(upConditions);
const mediaDownQuery = toMediaQuery(downConditions);
// Style provider

class StyleProvider {
    // registry of live contexts refs
    static ctxRegistry: Record<string, WeakRef<Context>> = Object.create(null);
    // context key
    key = DEFAULT_KEY;
    // selector tokens regexp
    replacers: RegExp = makeReplacers(DEFAULT_KEY);
    // if context disposed
    disposed = false;
    // server rules counters
    ssr: Record<number, number> = { ...DEF_COUNTERS };
    // client rules counters
    counters: Record<number, number> = { ...DEF_COUNTERS };
    // global stylesheets in creation order
    stylesheets: Map<number, EffCSSStyleSheet> = new Map();
    // tag env
    tagEnv = {
        create: (type: number): EffCSSStyleSheet => {
            const doc = globalThis.document!;
            const element = doc.createElement('style');
            element.setAttribute(KEY_ATTR, this.key + DASH + type);
            element.setAttribute(COUNT_ATTR, '0');
            doc.head.appendChild(element);
            return element.sheet as unknown as EffCSSStyleSheet;
        },
        clear:  () => {
            this.stylesheets.forEach((stylesheet) => {
                const owner = stylesheet.ownerNode as HTMLElement | null;
                if (owner?.parentNode) owner.parentNode.removeChild(owner);
            });
            this.reset();
        }
    };
    // virtual env
    ssrEnv = {
        create: (): EffCSSStyleSheet => ({
            ownerNode: null,
            disabled: false,
            [CSS_RULES]: [{ cssText: '' }],
            insertRule(cssText: string, index: number) {
                (this[CSS_RULES] as object[]).splice(index, 0, {
                    cssText
                });
                return index;
            },
            deleteRule(index: number) {
                (this[CSS_RULES] as object[]).splice(index, 1);
            }
        }),
        clear: () => this.reset()
    };
    // js env
    jsEnv = {
        create: (type: number): EffCSSStyleSheet => {
            const adopted = globalThis.document!.adoptedStyleSheets;
            const stylesheet = new globalThis.CSSStyleSheet();
            adopted.push(stylesheet as CSSStyleSheet);
            return stylesheet as unknown as EffCSSStyleSheet;
        },
        clear: () => {
            const adopted = globalThis.document?.adoptedStyleSheets;
            this.stylesheets.forEach((stylesheet) => {
                if (adopted) {
                    const idx = adopted.indexOf(stylesheet as CSSStyleSheet);
                    if (idx !== -1) adopted.splice(idx, 1);
                }
                // lazy-hydrated <style> element, if any
                const owner = stylesheet.ownerNode as HTMLElement | null;
                if (owner?.parentNode) owner.parentNode.removeChild(owner);
            });
            this.reset();
        }
    };
    // provider env
    env: {
        create: (type: number) => EffCSSStyleSheet;
        clear: () => void;
    };

    constructor(config: Settings) {
        const { key = DEFAULT_KEY } = config;
        validateKey(key);
        // key may be claimed by the global provider or by an existing context
        if (
            (globalProvider && globalProvider !== this && globalProvider.key === key) ||
            Object.hasOwn(StyleProvider.ctxRegistry, key)
        )
            throw new Error(`${LIBRARY}: key "${key}" is already in use by another context.`);
        this.key = key;
        this.replacers = makeReplacers(key);
        // adopt preloaded server tags once, in DOM order (creation order)
        const doc = globalThis.document;
        if (doc) {
            const prefix = key + DASH;
            const elements = doc.head.querySelectorAll(`[${KEY_ATTR}^="${prefix}"]`);
            elements.forEach((element) => {
                const value = element.getAttribute(KEY_ATTR) ?? '';
                const suffix = value.slice(prefix.length);
                if (!/^\d+$/.test(suffix)) return;
                const type = Number(suffix);
                const sheet = (element as HTMLStyleElement).sheet;
                if (sheet) {
                    this.stylesheets.set(type, sheet as unknown as EffCSSStyleSheet);
                    this.ssr[type] = Number(element.getAttribute(COUNT_ATTR));
                }
            });
        }
        const hydrated = this.stylesheets.size > 0;
        this.env = !globalThis.CSSStyleSheet
            ? this.ssrEnv
            : hydrated
              ? this.tagEnv
              : this.jsEnv;
    }

    // methods

    /*
     * Reset stylesheets map and counters
     */
    reset = () => {
        this.stylesheets.clear();
        this.counters = { ...DEF_COUNTERS };
        this.ssr = { ...DEF_COUNTERS };
    };

    /**
     * Increment counter
     * @param type - counter type
     */
    inc = (type: number) => {
        return this.counters[type]++;
    };

    /**
     * Create token
     * @param type - token type
     * @param counter - token counter
     */
    token = (type: number, counter: number = this.inc(type)) => `${this.key}_${type}-${toRadix(counter)}`;

    /**
     * Replace all selector tokens with correct prefixes
     */
    replaceSelectors = (cssText: string): string => {
        const regexp = this.replacers;
        return cssText.replace(regexp, (match, type: string) => SELECTOR_PREFIX[type] + match);
    };

    /**
     * Insert rule
     * @param type - counter type
     */
    insert = (type: number, cssText: string) => {
        const stylesheet = this.getStyleSheet(type);
        if (this.counters[type] > this.ssr[type]) {
            stylesheet.insertRule(this.replaceSelectors(cssText), stylesheet[CSS_RULES].length);
        }
        return this.counters[type] - 1;
    };

    /**
     * Clear context
     */
    clear = () => this.env.clear();

    /**
     * Permanently destroy the context
     */
    dispose = () => {
        if (this.disposed) return;
        this.disposed = true;
        this.clear();
    };

    /**
     * Get the stylesheet via a type
     */
    getStyleSheet = (type: number) => {
        let stylesheet = this.stylesheets.get(type);
        if (!stylesheet) {
            if (this.disposed) throw Error(`${LIBRARY}: context was already disposed.`);
            const value = this.key + DASH + type;
            const element = globalThis.document?.head.querySelector(
                `[${KEY_ATTR}="${value}"]`
            ) as null | HTMLStyleElement;
            stylesheet = element?.sheet as unknown as EffCSSStyleSheet;
            if (stylesheet) this.ssr[type] = Number(element?.getAttribute(COUNT_ATTR));
            else stylesheet = this.env.create(type);
            this.stylesheets.set(type, stylesheet);
        }
        return stylesheet;
    };
}

// top-level private functions

/**
 * Apply settings to a provider
 */
const validateKey = (key: string): void => {
    // key must start with a letter (CSS identifier requirement)
    if (!/^[a-zA-Z][a-zA-Z0-9_-]*$/.test(key))
        throw new TypeError(
            `${LIBRARY}: invalid key "${key}". Key must start with a letter and contain only letters, digits, '_' or '-'.`
        );
};

/**
 * Lazy at-rule creator
 */
const atRule = <F>(
    create: () => {
        call: (...args: any[]) => string;
        str?: string;
        set?: (value: any) => void;
        get?: () => string;
    },
    opts: { set?: boolean; get?: boolean } = {}
): F => {
    let state: ReturnType<typeof create> | null = null;
    const getState = () => state ?? (state = create());
    const wrapper = ((...args: any[]) => getState().call(...args)) as F & ((...args: any[]) => string) & ToPrimitive;
    wrapper[Symbol.toPrimitive] = () => (state ? (state.str ?? state.call()) : (getState().str ?? getState().call()));
    if (opts.set)
        (wrapper as any).set = (value: any) => {
            if (state) state.set!(value);
        };
    if (opts.get) (wrapper as any).get = () => (state ? state.get!() : '');
    return wrapper;
};

/**
 * Lazy selector rule creator
 */
const createSelector = (
    getProvider: GetProvider,
    { rule, type }: { type: typeof T_ID | typeof T_CLASS; rule: object }
) => {
    let sideEffectError: TypeError | null = null;
    let cssContent: string | null = null;
    if (typeof rule !== 'function') {
        cssContent = parseStyles(rule);
        sideEffectError = checkForSideEffects(cssContent, 'rule');
    }
    const cssResolver = () => cssContent ?? (cssContent = parseStyles((rule as () => EffCSS.Rule)()));
    // cache tokens per modifier
    const modCache: Record<string, string> = Object.create(null);
    const realize = (...modifiers: string[]) => {
        if (sideEffectError) throw sideEffectError;
        const key = modifiers.join('');
        const cached = modCache[key];
        if (cached) return cached;
        const provider = getProvider();
        const token = provider.token(type);
        // at-rule modifiers wrap the rule at a different nesting level;
        // the rest are appended to the selector
        const atRules = modifiers.filter((m) => m.trimStart().startsWith('@'));
        const selectors = modifiers.filter((m) => !m.trimStart().startsWith('@'));
        let rule = token + selectors.join('') + ` {${cssResolver()}}`;
        for (let i = atRules.length - 1; i >= 0; i--) rule = `${atRules[i]} {${rule}}`;
        provider.insert(type, rule);
        modCache[key] = token;
        return token;
    };

    const ruleResolver = ((...modifiers: string[]) => realize(...modifiers)) as ((...modifiers: string[]) => string) &
        ToPrimitive;
    ruleResolver[Symbol.toPrimitive] = () => realize('');

    return ruleResolver;
};

const createVariable =
    (getProvider: () => StyleProvider): Variable =>
    (config?: VariableConfig) =>
        atRule<VariableResolver>(
            () => {
                const provider = getProvider();
                const name = provider.token(T_VARIABLE);
                const cssName = '--' + name;
                const stylesheet = provider.getStyleSheet(T_VARIABLE);
                let description: VariableDescription;
                if (config && typeof config === 'object') description = config;
                else description = { initialValue: config };
                const { syntax = '*', inherits = true } = description;
                let initialValue = description.initialValue;
                const realize = () =>
                    `@property ${cssName} {syntax:${shortSyntax(syntax)};inherits:${inherits};${prepareInitialValue(
                        initialValue
                    )}}`;
                const ruleIndex = provider.insert(T_VARIABLE, realize());
                return {
                    str: cssName,
                    call: (fallback?: any) => `var(${cssName}${fallback ? ',' + fallback : ''})`,
                    set: (value: any) => {
                        const next = typeof value === 'function' ? value(initialValue) : value;
                        initialValue = next;
                        replaceRule(stylesheet, ruleIndex, realize());
                    },
                    get: () => (initialValue === undefined || initialValue === null ? '' : '' + initialValue)
                };
            },
            { set: true, get: true }
        );

const createAnimation =
    (getProvider: GetProvider): Animation =>
    <T extends Record<string, object>>(config: T | (() => T)): StringResolver => {
        // guard: object form must not contain effcss tokens (module side-effects).
        // Parsing is pure, so the check runs eagerly without creating a provider.
        let cssText: string | null = null;
        let sideEffectError: TypeError | null = null;
        if (typeof config !== 'function') {
            cssText = parseStyles(config);
            sideEffectError = checkForSideEffects(cssText, 'keyframes config');
        }
        const getCssText = () => cssText ?? (cssText = parseStyles((config as () => T)()));
        return atRule<StringResolver>(() => {
            if (sideEffectError) throw sideEffectError;
            const provider = getProvider();
            const name = provider.token(T_ANIMATION);
            provider.insert(T_ANIMATION, `@keyframes ${name} {${getCssText()}}`);
            const call = () => name;
            return { call };
        });
    };

const createLayers =
    (getProvider: () => StyleProvider): Layers =>
    <T extends string>(config: T[]): LayersResolvers<T> => {
        // allocate layer tokens lazily so that creating layers has no side effects
        let names: string[] | null = null;
        const getNames = () => names ?? (names = config.map(() => getProvider().token(T_LAYER)));
        let realized = false;
        const resolvers = config.reduce(
            (acc, key, i) => {
                const resolver = atRule<StringResolver>(() => {
                    const provider = getProvider();
                    if (!realized) {
                        realized = true;
                        provider.insert(T_LAYER, AT_LAYER_ + getNames().join(', ') + SEMICOLON);
                    }
                    const name = getNames()[i];
                    const call = () => AT_LAYER_ + name;
                    return { call };
                });
                acc[key] = resolver;
                return acc;
            },
            {} as Record<NoInfer<T>, StringResolver>
        );
        return resolvers;
    };

const createContainer =
    (getProvider: GetProvider): Container =>
    (containerType) => {
        let name: string | null = null;
        let selector: string | null = null;
        const getName = () => name ?? (name = getProvider().token(T_CONTAINER));
        const getSelector = () => selector ?? (selector = `@container ${getName()}`);
        const type = containerType || 'normal';

        const resolver = (() => `${getName()} / ${type}`) as ContainerResolver;
        resolver[Symbol.toPrimitive] = () => getSelector();

        resolver.up = (value, options) =>
            `${getSelector()} (${upConditions[options?.property ?? WIDTH][options?.syntax ?? RANGE]} ${toLength(value)})`;
        resolver.down = (value, options) =>
            `${getSelector()} (${downConditions[options?.property ?? WIDTH][options?.syntax ?? RANGE]} ${toLength(value)})`;

        return resolver;
    };

const createMedia = <T extends BreakpointsConfig>(
    query: MediaQueries,
    config: T,
    options: MediaUpOptions | MediaDownOptions = {}
): BreakpointsResult<T> => {
    const { syntax = RANGE, property = WIDTH } = options;
    const template = query[property][syntax];
    return Object.entries(config).reduce((acc, [key, val]) => {
        (acc as Record<string, string>)[key] = template(toLength(val));
        return acc;
    }, {} as BreakpointsResult<T>);
};

const createFont =
    (getProvider: () => StyleProvider): Font =>
    (config) =>
        atRule<FontResolver>(() => {
            const provider = getProvider();
            const name = provider.token(T_FONT);
            const {
                src,
                display: fontDisplay,
                stretch: fontStretch,
                style: fontStyle,
                weight: fontWeight,
                variant: fontVariant,
                featureSettings: fontFeatureSettings,
                variationSettings: fontVariationSettings,
                unicodeRange,
                sizeAdjust
            } = config;
            provider.insert(
                T_FONT,
                `@font-face {font-family:${name};${parseStyles({
                    src,
                    fontDisplay,
                    fontStretch,
                    fontStyle,
                    fontWeight,
                    fontVariant,
                    fontFeatureSettings,
                    fontVariationSettings,
                    unicodeRange,
                    sizeAdjust
                })}}`
            );
            const call = (...fallbacks: any[]) => name + (fallbacks?.length ? ', ' + fallbacks.join(', ') : '');
            return { call };
        });

const createStyle =
    (getProvider: GetProvider): Style =>
    (rule) => {
        let realized = false;
        let cssRules: string[] | null = null;
        let sideEffectError: TypeError | null = null;
        if (typeof rule !== 'function') {
            cssRules = parseTopStyle(rule);
            sideEffectError = checkForSideEffects(cssRules.join(''), 'style config');
        }
        // the function form stays lazy: the user resolver runs only on usage
        const getRules = () => cssRules ?? (cssRules = parseTopStyle((rule as () => EffCSS.Styles)()));
        const realize = () => {
            if (sideEffectError) throw sideEffectError;
            if (realized) return;
            realized = true;
            const provider = getProvider();
            provider.inc(T_CUSTOM);
            getRules().forEach((rule) => provider.insert(T_CUSTOM, rule));
        };
        const resolver = (() => {
            realize();
            return '';
        }) as StringResolver;
        resolver[Symbol.toPrimitive] = () => {
            realize();
            return '';
        };
        return resolver;
    };

const createId = (getProvider: GetProvider): Id =>
    ((rule: Rule) => createSelector(getProvider, { type: T_ID, rule })) as unknown as Id;

const createClassName = (getProvider: GetProvider): ClassName =>
    ((rule: Rule) => createSelector(getProvider, { type: T_CLASS, rule })) as unknown as ClassName;

const createSerialize =
    (getProvider: () => StyleProvider): (() => string) =>
    (): string => {
        const provider = getProvider();
        let acc = '';
        provider.stylesheets.forEach((stylesheet, type) => {
            if (stylesheet.disabled) return;
            const css = [...stylesheet[CSS_RULES]].reduce((acc, rule) => acc + rule.cssText, '');
            if (!css) return;
            const key = provider.key + DASH + type;
            acc += `<style ${KEY_ATTR}="${key}" ${COUNT_ATTR}="${provider.counters[type]}">${css}</style>`;
        });
        return acc;
    };

const createTheme =
    (getProvider: () => StyleProvider): Theme =>
    (config) => {
        const variable = createVariable(getProvider);
        const { vars, options, initial } = config;
        let currentTheme: keyof typeof options | undefined = initial;
        // shared closure state per variable: { resolver } is null until materialized
        const store = {} as Record<string, VariableResolver | null>;
        const varsResolvers = Object.entries(vars).reduce(
            (acc, [key, val]) => {
                store[key] = null;
                // lazy wrapper: creates the underlying variable() with the initialValue
                // taken from the *current* theme at the moment of materialization
                const getResolver = (): VariableResolver => {
                    if (!store[key]) {
                        const themeVal = currentTheme ? options[currentTheme][key] : undefined;
                        const base = val && typeof val === 'object' ? val : { initialValue: val };
                        store[key] = variable(
                            themeVal !== undefined ? { ...base, initialValue: themeVal } : (val as any)
                        );
                    }
                    return store[key];
                };
                const wrapper = ((...args: any[]) => getResolver()(...args)) as VariableResolver;
                wrapper[Symbol.toPrimitive] = () => '' + getResolver();
                wrapper.set = (value: any) => getResolver().set(value);
                wrapper.get = () => (store[key] ? store[key].get() : '');
                acc[key] = wrapper;
                return acc;
            },
            {} as Record<string, VariableResolver>
        ) as any;
        const list = Object.keys(options) as (keyof typeof options)[];
        const get = () => currentTheme;
        const set = (name: keyof typeof options) => {
            // switch theme by name (apply all theme variables)
            const themeValues = options[name];
            if (!themeValues) return false;
            currentTheme = name;
            // apply to already-existing variables
            Object.entries(themeValues).forEach(([key, value]) => {
                if (store[key]) store[key].set(value);
            });
            return true;
        };
        return {
            vars: varsResolvers,
            list,
            get,
            set
        };
    };

// global lazy context

let globalConfig: Settings = { key: DEFAULT_KEY };
let globalProvider: StyleProvider | undefined;
const getGlobalProvider = () => {
    if (!globalProvider) {
        globalProvider = new StyleProvider(globalConfig);
    }
    return globalProvider;
};

// public utils

// selectors

/**
 * Create id
 * @param rule - rule content
 * @returns Unique id token
 * @example
 * const badge = id({ backgroundColor: 'red' });
 * badge(); // f_5-0
 * '' + badge; // f_5-0
 * badge(':hover) // f_5-1 - new token with modifier state
 */
export const id: Id = (config) => /*#__PURE__*/ createId(getGlobalProvider)(config);
/**
 * Create classname
 * @param rule - rule content
 * @returns Unique classname token
 * @example
 * const btn = className({ color: 'white' });
 * btn(); // f_6-0
 * '' + btn; // f_6-0
 * btn(':hover) // f_6-1 - new token with modifier state
 */
export const className: ClassName = (config) => /*#__PURE__*/ createClassName(getGlobalProvider)(config);

// at-rules

/**
 * Create variable (custom property)
 * @param config - variable config or value
 * @returns Unique variable token resolver
 * @example
 * const accent = variable('#eff');
 * '' + accent; // --f_2-0
 * accent(); // var(--f_2-0)
 * accent('green'); // var(--f_2-0, green)
 */
export const variable: Variable = (config) => /*#__PURE__*/ createVariable(getGlobalProvider)(config);
/**
 * Create animation (@keyframes)
 * @param config - keyframes config
 * @returns Unique keyframes token resolver
 * @example
 * const spin = animation({ from: { transform: 'rotate(0)' }, to: { transform: 'rotate(360deg)' } });
 * spin(); // f_3-0
 * '' + spin; // f_3-0
 */
export const animation: Animation = (config) => /*#__PURE__*/ createAnimation(getGlobalProvider)(config);
/**
 * Create container (@container)
 * @param type - container type
 * @returns Unique container token resolver with query helpers
 * @example
 * const card = container('inline-size');
 * '' + card; // '@container f_4-0'
 * card(); // 'f_4-0 / inline-size'
 * card.up(100); // '@container f_4-0 (width > 100px)'
 * card.up(100, { syntax: 'min' }); // '@container f_4-0 (min-width: 100px)'
 * card.down(100); // '@container f_4-0 (width < 100px)'
 * card.down(100, { syntax: 'max' }); // '@container f_4-0 (max-width: 100px)'
 */
export const container: Container = (config) => /*#__PURE__*/ createContainer(getGlobalProvider)(config);
/**
 * Create desktop-first media queries (@media)
 * @param config - breakpoints
 * @param options - media query options
 * @returns Media queries dictionary
 * @example
 * const queries = mediaDown({ s: 200, m: 400 });
 * queries.s; // '@media (width < 200px)'
 * mediaDown({ s: 200 }, { syntax: 'max' }).s; // '@media (max-width: 200px)'
 */
export const mediaDown: MediaDown = <T extends BreakpointsConfig>(config: T, options?: MediaDownOptions) =>
    /*#__PURE__*/ createMedia(mediaDownQuery, config, options);
/**
 * Create mobile-first media queries (@media)
 * @param config - breakpoints
 * @param options - media query options
 * @returns Media queries dictionary
 * @example
 * const queries = mediaUp({ s: 200, m: 400 });
 * queries.m; // '@media (width > 400px)'
 * mediaUp({ s: 200 }, { syntax: 'min' }).s; // '@media (min-width: 200px)'
 */
export const mediaUp: MediaUp = <T extends BreakpointsConfig>(config: T, options?: MediaUpOptions) =>
    /*#__PURE__*/ createMedia(mediaUpQuery, config, options);
/**
 * Create font (@font-face)
 * @param config - font config
 * @returns Unique font-family resolver
 * @example
 * const Inter = font({ src: "url('/inter.woff2')" });
 * Inter(); // f_1-0
 * '' + Inter; // f_1-0
 */
export const font: Font = (config) => /*#__PURE__*/ createFont(getGlobalProvider)(config);
/**
 * Create layers (@layer)
 * @param config - layer names in order of priority
 * @returns Object of layer token resolvers
 * @example
 * const myLayers = layers(['reset', 'base']);
 * myLayers.reset(); // '@layer f_0-0'
 * '' + myLayers.reset; // '@layer f_0-0'
 */
export const layers: Layers = (config) => /*#__PURE__*/ createLayers(getGlobalProvider)(config);

// complex styles

/**
 * Create arbitrary styles
 * @param content - styles object
 * @returns Styles activation function
 * @example
 * const custom = style({ body: { margin: 0 } });
 * custom(); // '' (styles are injected)
 */
export const style: Style = (config) => /*#__PURE__*/ createStyle(getGlobalProvider)(config);
/**
 * Create theme
 * @param config - theme variables and presets
 * @returns Theme controller with `vars`, `list`, `get` and `set`
 * @example
 * const t = theme({ vars: { bg: '#fff' }, options: { dark: { bg: '#111' } }, initial: 'light' });
 * t.get(); // light
 * t.set('dark'); // true
 */
export const theme: Theme = (config) => /*#__PURE__*/ createTheme(getGlobalProvider)(config);

// advanced utils

/**
 * Serialize all generated styles into `<style>` tags
 * @returns string with style tags
 * @example
 * serialize(); // <style data-effcss-key="f-6" data-effcss-count="1">...</style>
 */
export const serialize = () => (globalProvider ? createSerialize(() => globalProvider!)() : '');
/**
 * Remove all generated styles and reset counters
 * @example
 * clear();
 */
export const clear = () => globalProvider?.clear();
/**
 * Set the global context config before the first usage
 * @param config - context settings
 * @returns true if applied, false if the provider already used
 * @example
 * setConfig({ key: 'app' });
 */
export const setConfig = (config: Settings) => {
    if (globalProvider) return false;
    validateKey(config.key);
    globalConfig = config;
    return true;
};
/**
 * Get the actual global provider's config
 * @returns the global provider's config
 * @example
 * getConfig(); // { key: 'app' }
 */
export const getConfig = (): Settings => (globalProvider ? { key: globalProvider.key } : globalConfig);
/**
 * Create a new isolated style generation context.
 * The key allows to prevent conflicts within the same HTML document
 * @param config - context settings
 * @returns an isolated {@link Context}
 * @example
 * const ctx = context({ key: 'app' });
 * ctx.className({ color: 'red' }); // f_6-0
 */
export const context = (config: Settings): Context => {
    const provider = new StyleProvider(config);
    // dispose removes the reference from the registry
    const dispose = () => {
        delete StyleProvider.ctxRegistry[provider.key];
        provider.dispose();
    };
    const getProvider = () => provider;
    const serialize = createSerialize(getProvider);
    const ctx: Context = {
        // at-rules
        variable: createVariable(getProvider),
        animation: createAnimation(getProvider),
        container: createContainer(getProvider),
        font: createFont(getProvider),
        layers: createLayers(getProvider),
        // selectors
        id: createId(getProvider),
        className: createClassName(getProvider),
        // complex styles
        style: createStyle(getProvider),
        theme: createTheme(getProvider),
        // advanced utils
        serialize,
        getConfig: () => ({ key: provider.key }),
        clear: provider.clear,
        dispose,
        [Symbol.dispose]: dispose,
        [Symbol.toPrimitive]: serialize
    };
    StyleProvider.ctxRegistry[provider.key] = new WeakRef(ctx);
    return ctx;
};

/**
 * Get all active local contexts (created via `context()`)
 * @returns object of live {@link Context} objects keyed by context key
 * @example
 * const ctx = context({ key: 'app' });
 * getContexts(); // { app: ctx }
 */
export const getContexts = (): Record<string, Context> =>
    Object.entries(StyleProvider.ctxRegistry).reduce(
        (acc, [key, ref]) => {
            const ctx = ref.deref();
            if (ctx) acc[key] = ctx;
            return acc;
        },
        {} as Record<string, Context>
    );
