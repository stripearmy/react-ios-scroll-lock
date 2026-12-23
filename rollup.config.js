import fs from 'fs';
import commonjs from '@rollup/plugin-commonjs';
import resolve from '@rollup/plugin-node-resolve';
import typescript from '@rollup/plugin-typescript';
import terser from '@rollup/plugin-terser';
import { transform } from 'lightningcss';

const css = () => ({
    name: 'css',
    load(id) {
        if (id.endsWith('.css')) return '';
    },
    writeBundle() {
        const { code } = transform({
            filename: 'styles.css',
            code: fs.readFileSync('src/css/styles.css'),
            minify: true
        });
        fs.mkdirSync('dist/css', { recursive: true });
        fs.writeFileSync('dist/css/styles.css', code);
        fs.copyFileSync('src/css/index.js', 'dist/css/index.js');
    }
});

const fixTypes = () => ({
    name: 'fix-types',
    writeBundle() {
        for (const name of ['index', 'IosScrollLock']) {
            const file = `dist/types/${name}.d.ts`;
            const code = fs.readFileSync(file, 'utf8').replace(/^import '.*\.css';\n/m, '');
            fs.writeFileSync(file, code);
            fs.writeFileSync(`dist/types/${name}.d.cts`, code.replace(/\.js'/g, ".cjs'"));
        }
    }
});

const banner = "'use client';";

export default {
    input: 'src/index.ts',
    output: [
        {
            file: 'dist/react-ios-scroll-lock.cjs',
            format: 'cjs',
            exports: 'named',
            sourcemap: false,
            banner
        },
        {
            file: 'dist/react-ios-scroll-lock.esm.js',
            format: 'esm',
            exports: 'named',
            sourcemap: false,
            banner
        }
    ],
    plugins: [
        css(),
        resolve(),
        commonjs(),
        typescript({
            tsconfig: './tsconfig.json',
            jsx: 'react',
            declaration: true,
            declarationDir: 'dist/types'
        }),
        terser({ compress: { directives: false } }),
        fixTypes()
    ],
    external: ['react', 'react-dom', 'react/jsx-runtime']
};
