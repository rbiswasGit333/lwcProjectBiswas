import { LightningElement,wire } from 'lwc';
import createNote from '@salesforce/apex/noteTakingApex.createNote';
import getNotes from '@salesforce/apex/noteTakingApex.getNotes';
import editNote from '@salesforce/apex/noteTakingApex.editNote';
import deleteNote from '@salesforce/apex/noteTakingApex.deleteNote';
import {refreshApex} from '@salesforce/apex';
import lightningConfirm from 'lightning/confirm';
const DEFAULT_NOTE_FORM={
    Name:'',
    Description__c:''
}
export default class NoteTakingApp extends LightningElement {
    showmodal=false;
    noteRecord=DEFAULT_NOTE_FORM;
    currentRecordId;
    notelist=[];
    wiredResult;
        formats = [
        'font',
        'size',
        'bold',
        'italic',
        'underline',
        'strike',
        'list',
        'indent',
        'align',
        'link',
        'clean',
        'table',
        'header',
        'color',
    ];



    get modalName(){
        return this.currentRecordId?'Edit Note':'Add Note';
     }
    get isInvalid(){
       return !(this.noteRecord && this.noteRecord.Name &&this.noteRecord.Description__c);
    }
    handleModal(){
        this.showmodal=true;
    }
    onCanclemodal(){
        this.showmodal=false;
        this.noteRecord=DEFAULT_NOTE_FORM;
        this.currentRecordId=null;
    }
    handleOnChange(event){
        const {name,value}=event.target;
        this.noteRecord={...this.noteRecord,[name]:value};
    }

    onSubmit(event) {
        event.preventDefault();
        this.showmodal=false;
        if(this.currentRecordId){
            this.editNoteRecord(this.currentRecordId);
        }else{
            this.createNoteRecord();
        }        
     }

    createNoteRecord(){
        createNote({title:this.noteRecord.Name,description:this.noteRecord.Description__c})
        .then(()=>{
            this.showmodal=false;
            this.showToastMessage('Note created successfully','success');
            this.currentRecordId=null;
            this.refresh();
        }).catch(error=>{
            console.log('error',error.message.body);
            this.showToastMessage(error.message.body,'error');
        })
    }

    showToastMessage(message,varient){
        const element =this.template.querySelector('c-note-notification')
        if(element){element.sotoast(message,varient)
        }
    }
    @wire(getNotes)
    notelistinfo(result){
        this.wiredResult=result;
        const {data,error}=result;
        if(data){
            this.notelist=data.map(note=>{
                let readableDate= new Date(note.LastModifiedDate).toDateString();
                return {...note,readableDate}
            })
        }if(error){
            console.log('error',error.message.body);
            this.showToastMessage(error.message.body,'error');
        }   
    }
    handleOnEdit(event){
        this.showmodal=true;
        const {recordid}=event.target.dataset;
        const noteRecord1=this.notelist.find(item=>item.Id===recordid)
        this.noteRecord={Name:noteRecord1.Name,Description__c:noteRecord1.Description__c};
        this.currentRecordId=recordid;
    }    
    editNoteRecord(noteid){
        const {Name,Description__c}=this.noteRecord;        
        editNote({noteId:noteid,title:Name,description:Description__c})
        .then(()=>{
            this.showmodal=false;
            this.showToastMessage('Note updated successfully','success');
            this.currentRecordId=null;
            this.refresh();
        }).catch(error=>{
            console.log('error',error.message.body);
            this.showToastMessage(error.message.body,'error');
        })
    }

    refresh(){
        refreshApex(this.wiredResult) ;
    }

    handleOnDelete(event){
        this.currentRecordId=event.target.dataset.recordid;
        this.confirmDelete();
        console.log('recordid',this.currentRecordId);
        }

       async confirmDelete(){
          const result= await lightningConfirm.open({
                message:'Are you sure you want to delete this note?',
                variant:'headerless',
                label:'Delete Confimation'
            });
            console.log('result',result);
            if(result){
              this.deleteNoteRecord();
            }else{
                this.currentRecordId=null;
            }
        }
    deleteNoteRecord(){
        deleteNote({noteId:this.currentRecordId})
        .then(()=>{
            this.showToastMessage('Note deleted successfully','success');
            this.currentRecordId=null;
            this.refresh();
        })
        .catch(error=>{
            console.log('error',error.message.body);
            this.showToastMessage(error.message.body,'error');
        })
    }
}
