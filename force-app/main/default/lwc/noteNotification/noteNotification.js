import { LightningElement ,api} from 'lwc';

export default class NoteNotification extends LightningElement {
 showNotification = false
 message;
variant;

get notifyclass(){
    let variantClass =this.variant==='success'?'slds-theme_success':
    this.variant==='error'?'slds-theme_error':
    this.variant==='warning'?'slds-theme_warning':'slds-theme_info'
    return `slds-notify slds-notify_toast ${variantClass}`
}


  @api sotoast(message,variant){
    this.showNotification = true;
    setTimeout(()=>{
        this.showNotification = false},
    5000)
    this.message = message;
    this.variant = variant;
  }
}