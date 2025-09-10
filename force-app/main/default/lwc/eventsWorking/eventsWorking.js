import { LightningElement } from 'lwc';

export default class EventsWorking extends LightningElement {
    objectApiName='Case';
    handleSubmit( event){
        console.log('submit event heppan');
    }
    handleSuccess(){
        alert('Case haave benn submitted successfully');
    }
    handleError(){
        console.log('error happenning');
    }
    handleLoad(){
        console.log('load event happend');
    }
}

