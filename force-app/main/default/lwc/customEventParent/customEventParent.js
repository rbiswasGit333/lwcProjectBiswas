import { LightningElement } from 'lwc';

export default class CustomEventParent extends LightningElement {
    var1;
   
    fun2(event) {
        this.var1 = event.detail;
       
    }
   
}