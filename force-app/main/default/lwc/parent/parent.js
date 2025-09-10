import { LightningElement } from 'lwc';

export default class Parent extends LightningElement {
    val1={};
    renderedCallback(){
 const vari1 =  this.template.querySelector('c-child');
 if(vari1){
 this.val1=vari1.studentList;
 }

    }
 
}