import { LightningElement, api} from 'lwc';

export default class ViewRecordStandard extends LightningElement {
    fields=['CaseNumber','Status','Type','Priority','reason','Description','Subject',]
    @api recordId;
    objectApiName='Case';
    


}