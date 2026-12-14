import postcssImport from 'postcss-import';
import postcssCustomMedia from 'postcss-custom-media';
import cssnano from 'cssnano';

export const getCssPlugins = () => {
    const cssnanoPlugin = process.env.NODE_ENV === 'production'
        ? cssnano({
            browserslist: {
                query: 'baseline widely available on 2026-11-30 with downstream',
            },
        })
        : null;

    return [
        postcssImport,
        postcssCustomMedia,
        ...(cssnanoPlugin ? [cssnanoPlugin] : []),
    ];
};

export default {
    plugins: getCssPlugins(),
};