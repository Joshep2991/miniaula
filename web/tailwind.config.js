export default {
    content: [
        './index.html',
        './src/**/*.{js,jsx}'
    ],
    theme: {
        extend: {
            colors: {
                blue: {
                    50: '#f6f1f8',
                    100: '#eee4f2',
                    200: '#ddd1e7',
                    300: '#c5b0d5',
                    400: '#a88dbb',
                    500: '#89649e',
                    600: '#654478',
                    700: '#51365f',
                    800: '#352748',
                    900: '#2b203a',
                    950: '#1b1426'
                },
                slate: {
                    50: '#fcfaf8',
                    100: '#f7f3ef'
                },
                marca: {
                    petroleo: '#352748',
                    verde: '#654478',
                    crema: '#f7f3ef',
                    ocre: '#e1ad87',
                    tinta: '#292431',
                    borde: '#ded5df',
                    secundario: '#6d6372'
                }
            },
            fontFamily: {
                editorial: ['Georgia', 'Cambria', 'serif']
            },
            boxShadow: {
                papel: '0 3px 12px rgba(53, 39, 72, 0.06)'
            }
        }
    },
    plugins: []
};