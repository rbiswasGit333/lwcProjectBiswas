import { LightningElement,wire } from 'lwc';
import xml_Utility1 from '@salesforce/apex/xml_Utility.recordList';
import xml_Utility from '@salesforce/apex/xml_Utility.getData';



export default class Xml_In_Lwc extends LightningElement {
    xmlData;
    @wire(xml_Utility1)
    wiredRecordList({data,error}){
        
    }

@wire(xml_Utility)
xml({data,error}){
   if(data){
        this.xmlData=data;
    }}
}