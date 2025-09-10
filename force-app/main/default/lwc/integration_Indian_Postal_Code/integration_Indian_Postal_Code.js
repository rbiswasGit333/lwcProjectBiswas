import { LightningElement } from 'lwc';
import getPostalDetails from '@salesforce/apex/integration_Indian_Postal_Code.getPostalDetails';
const COLUMNS = [
    { label: 'Name1', fieldName: 'Name', type: 'text' },
    { label: 'Description', fieldName: 'Description', type: 'text' },
    { label: 'Branch Type', fieldName: 'BranchType', type: 'text' },
    { label: 'Delivery Status', fieldName: 'DeliveryStatus', type: 'text' },
    { label: 'Circle', fieldName: 'Circle', type: 'text' },
    { label: 'District', fieldName: 'District', type: 'text' },
    { label: 'Division', fieldName: 'Division', type: 'text' },
    { label: 'Region', fieldName: 'Region', type: 'text' },
    { label: 'State', fieldName: 'State', type: 'text' },
    { label: 'Country', fieldName: 'Country', type: 'text' }
];

export default class Integration_Indian_Postal_Code extends LightningElement {
    code ;
    postalList=[];
columns = COLUMNS;

    getCode(event){
        this.code=event.target.value;
    }
    handleonclick(){
        getPostalDetails({postalCode:this.code}).then(result=>{
            this.postalList=result;
            console.log('helloooo----'+JSON.stringify(result));
        })
    }
   
}