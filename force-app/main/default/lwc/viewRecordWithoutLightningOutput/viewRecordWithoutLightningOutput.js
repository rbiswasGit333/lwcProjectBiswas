import { LightningElement,api,wire } from 'lwc';
import {getRecord, getFieldValue} from 'lightning/uiRecordApi';
import CASE_STATUS from '@salesforce/schema/Case.Status';
import CASE_ORIGIN from '@salesforce/schema/case.Origin';


export default class viewRecordWithoutOutput extends LightningElement {
 @api recordId;
 FIELDS = [CASE_STATUS, CASE_ORIGIN];

@wire(getRecord,{recordId:'$recordId',fields: '$FIELDS'})var1 ;

get sta(){
    return getFieldValue(this.var1.data , CASE_STATUS);
}

get ori(){
    return getFieldValue(this.var1.data, CASE_ORIGIN);
}

}