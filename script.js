document.addEventListener('DOMContentLoaded', () => {
    const input = document.querySelector('#input');
        const translateBtn = document.querySelector('#translateBtn');
        const output = document.querySelector('#output');

    async function translateText() { 
        const text = input.value.trim();

        if (text == '') {
            output.innetHTML = 'Будь ласка введіть текст'
            return
        }

        const safeText = encodeURIComponent(text);
        const email = 'vovkjulia2009@gmail.com';
        const url = `https://api.mymemory.translated.net/get?q=${safeText}&langpair=uk|en&de=${email}`;
        const response = await fetch(url);
        const data = await response.json();

        console.log(data)
        output.innerHTML = data.responseData.translatedText
    }

    translateBtn.addEventListener('click', translateText)

    
});