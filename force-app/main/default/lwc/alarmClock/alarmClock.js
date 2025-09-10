import { LightningElement } from 'lwc';
import alarmClock from '@salesforce/resourceUrl/alarmClock'


export default class AlarmClock extends LightningElement {
    alarmimg = alarmClock + '/AlarmClockAssets/clock.png';
    ringtone = new  Audio(alarmClock + '/AlarmClockAssets/Clocksound.mp3');
    hours = [];
    minuts = [];
    meridiem = ['AM', 'PM'];
    ampm = 'AM'
    isshake=false;
    isset=''
    currentHour = '';
    currentMin = '';
    currentAmpm = '';
    currentdate = '';
    currentSetValues = '';
    timeToCompare = '';

    connectedCallback() {
        this.hoursOptions();
        this.minutsOptions();
        this.getDateTime();
    }

     
    get shakeIt(){
        return this.isshake ? 'shakeTheImg':'';
    }


    getDateTime() {
        setInterval(() => {

            let DateTime = new Date();
            let HOURS = DateTime.getHours();
            let MINUTES = DateTime.getMinutes();
            let SECONDS = DateTime.getSeconds();
            if (HOURS == 0) {
                HOURS = 12;
            } else if (HOURS >= 12) {
                HOURS = HOURS - 12;
                this.ampm = 'PM';
            } else if (HOURS === 12) {
                this.ampm = 'PM';
            }
            HOURS = HOURS < 10 ? '0' + HOURS : HOURS;
            MINUTES = MINUTES < 10 ? '0' + MINUTES : MINUTES;
            SECONDS = SECONDS < 10 ? '0' + SECONDS : SECONDS;
            this.currentdate = `${HOURS}:${MINUTES}:${SECONDS} ${this.ampm}`;
            this.timeToCompare = `${HOURS}:${MINUTES} ${this.ampm}`;
            if(this.currentSetValues == this.timeToCompare){
            this.isshake=true;
            this.ringtone.play();
            this.ringtone.loop=true;
            }
           

        }, 1000)
    }


    hoursOptions() {
        for (let i = 1; i <= 12; i++) {
            let hour = i < 10 ? '0' + i : i;

            this.hours.push(hour);
        }
    }
    minutsOptions() {
        for (let i = 0; i <= 59; i++) {
            let minut = i < 10 ? '0' + i : i;
            this.minuts.push(minut);
        }

    }

    getAlarmValues(event) {
        const { label, info } = event.detail;
        if (label == 'Hour(s)') {
            this.currentHour = info;
        }
        else if (label == 'Minut(s)') {
            this.currentMin = info;
        }
        else if (label == 'AM/PM') {
            this.currentAmpm = info;
        }
    }

    get enabledButton() {
        return !(this.currentHour && this.currentMin && this.currentAmpm);
    }

    setAlarm() {
        this.currentSetValues = `${this.currentHour}:${this.currentMin} ${this.currentAmpm}`;
        this.isset=true;
    }
    clearAlarm(){   
        this.currentSetValues ='';
        this.isset=false;
       const elements= this.template.querySelectorAll('c-alarm-clock-drop-down')
        Array.from(elements).forEach(element => {
            element.resetvalues('')
        });
        this.ringtone.pause();
        this.isshake=false;
    }

}
