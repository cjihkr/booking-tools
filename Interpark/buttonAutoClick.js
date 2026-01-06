const date = 1 // 관람일을 입력해요. 1부터 시작해요.
const time = 1 // 관람 회차를 입력해요. 1부터 시작해요.

const interval = setInterval(() => {
    console.log('Working...')
    const bookingButton = document.querySelector('a.sideBtn.is-primary[data-check="false"]')
    if (bookingButton) {
        const calendar = document.querySelector('ul[data-view="days"]').querySelectorAll('li:not(.disabled):not(.muted)')
        const timeTable = document.querySelector('ul[class="timeTableList"]').querySelectorAll('li[class="timeTableItem"]')
            calendar[date - 1].click()
            timeTable[time - 1].querySelector('a').click()
            bookingButton.click()
            console.log('Done! Break a leg :)')
            clearInterval(interval)
    }
}, 5)