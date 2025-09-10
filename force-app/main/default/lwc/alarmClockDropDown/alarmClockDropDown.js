import { LightningElement ,api} from 'lwc';

export default class AlarmClockDropDown extends LightningElement {
@api options=[];
@api label='';
@api uniqueid='';


handleAlarmValues(event){
const event1=event.target.value;
this.storevalues(event1);
}
storevalues(value){ 
    const event = new CustomEvent('handlealarmvalues', {
        detail: {label:this.label,info:value}
    });
  this.dispatchEvent(event);    
}

@api resetvalues(value){
    this.template.querySelector('select').value=value;
    this.storevalues(value);
}

}