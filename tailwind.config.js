/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./public/**/*.{html,js}"],
  theme: {
    fontFamily: {
      'Lato':'var(--Lato)',
      'Dancing' : 'var(--Dancing)',
      'Poppins' : 'var(--Poppins)'
    },
    colors :{
      'black' : 'var(--black)',
      'white' : 'var(--white)',
      'orange' : 'var(--orange)',
      'gray' : 'var(--gray)',
      'blue' : 'var(--blue)',
      'red' : 'var(--red)'
    },
    extend: {
      height : {
        'custom-height' : 'calc(100vh - 60px)',
      },
      width : {
        '4/5' : '80%',
      }
    },
  },
  plugins: [],
}

