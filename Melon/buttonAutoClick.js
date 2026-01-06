const date = 0
const time = 0

require(["js/app/performance/service/reservationService"], function(reservationService) {
    let isDateReady = false

    async function dateTimer() { // 날짜 선택 대기
        if(document.querySelectorAll('li.item_date')[date] != null ) {
            await setting()
            document.querySelectorAll('li.item_date')[date].click() // 날짜 선택됨
            isDateReady = true
            clearInterval(dateInterval)
        }
    }
    
    function timeTimer() { // 시간 선택 대기
        if(document.querySelectorAll('li.item_time')[time] != null && isDateReady) {
            document.querySelectorAll('li.item_time')[time].click() // 시간 선택됨
            document.querySelector('.button.btColorGreen').click() // 예매 진입
            clearInterval(timeInterval)
        }
    }

    async function setting() {
        return new Promise((resolve, reject) => {
            $(document).off("click", "#ticketReservation_Btn").on("click", "#ticketReservation_Btn", function(ev) {
                const $this = $(this)
                const paramsObj = {}
                paramsObj.prodId = $this.attr("data-prodid")
                paramsObj.prodTypeCode = $this.attr("data-prodtypecode")
                paramsObj.pocCode = commonCode.POC_CODE_PC
                paramsObj.btnType = "B"
                paramsObj.autheTypeCode = $this.attr("data-autheTypeCode") != "" ? $this.attr("data-autheTypeCode") : $("#tciketProcessBox_preSaleAutheTypeCode").val()
                paramsObj.authYn = $this.attr("data-authyn")
                paramsObj.processType = commonCode.RESERVATION_CLASS_TYPE_DEFAULT
                reservationService.service.reservationInit(paramsObj)
            })
            resolve()
        })
    }
    
const dateInterval = setInterval(dateTimer, 5);
const timeInterval = setInterval(timeTimer, 100);
})
