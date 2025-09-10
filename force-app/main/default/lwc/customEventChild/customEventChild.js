import { LightningElement, api } from 'lwc';

export default class CustomEventChild extends LightningElement {
  
    fun1() {
   
const event = new CustomEvent('testevent', { detail: `This is child's content ready to go in parent`});
        this.dispatchEvent(event);
    
        
    }

}